// Only electron-updater's packaged GitHub feed supplies downloads. Renderer IPC
// accepts commands, never URLs, paths, versions or executable arguments.
function createUpdates({ updater, version, supported, publish = () => {} }) {
  let state = { phase: supported ? "idle" : "unsupported", current: version };
  const set = (patch) => {
    state = { ...state, ...patch };
    publish({ ...state });
  };
  const fail = (error) =>
    set({ phase: "error", error: error.message || String(error) });
  updater.autoDownload = false;
  updater.autoInstallOnAppQuit = false;
  updater.allowPrerelease = false;
  updater.allowDowngrade = false;
  updater.on("error", fail);
  updater.on("update-available", (info) =>
    set({ phase: "available", next: info.version, error: null }),
  );
  updater.on("update-not-available", () =>
    set({ phase: "current", next: null }),
  );
  updater.on("download-progress", (info) =>
    set({
      phase: "downloading",
      percent: Math.max(0, Math.min(100, info.percent)),
    }),
  );
  updater.on("update-downloaded", (info) =>
    set({ phase: "downloaded", next: info.version, percent: 100, error: null }),
  );
  let checking = null;
  return {
    status: () => ({ ...state }),
    check() {
      if (checking) return checking;
      if (
        !supported ||
        ["downloaded", "saving", "installing"].includes(state.phase)
      )
        return;
      checking = Promise.resolve().then(async () => {
        set({ phase: "checking", error: null, percent: 0 });
        try {
          await updater.checkForUpdates();
          if (state.phase === "available") {
            set({ phase: "downloading" });
            await updater.downloadUpdate();
          }
          if (state.phase === "checking")
            fail(
              new Error("The release feed did not finish checking. Try again."),
            );
        } catch (error) {
          fail(error);
        } finally {
          checking = null;
        }
      });
      return checking;
    },
    prepareInstall() {
      if (state.phase !== "downloaded")
        throw new Error("Download an update before installing it.");
      set({ phase: "saving", error: null });
    },
    cancelInstall(message) {
      if (state.phase === "saving")
        set({ phase: "downloaded", error: message });
    },
    installAfterSave(restart = true) {
      if (state.phase !== "saving")
        throw new Error("The game must save before installing an update.");
      set({ phase: "installing" });
      try {
        updater.autoRunAppAfterInstall = restart;
        updater.quitAndInstall(!restart, restart);
      } catch (error) {
        fail(error);
      }
      return state.phase === "installing";
    },
  };
}
module.exports = { createUpdates };
