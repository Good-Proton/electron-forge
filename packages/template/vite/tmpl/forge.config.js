module.exports = {
  packagerConfig: {},
  rebuildConfig: {},
  makers: [
    {
      name: '@linked-helper/electron-forge-maker-squirrel',
      config: {},
    },
    {
      name: '@linked-helper/electron-forge-maker-zip',
      platforms: ['darwin'],
    },
    {
      name: '@linked-helper/electron-forge-maker-deb',
      config: {},
    },
    {
      name: '@linked-helper/electron-forge-maker-rpm',
      config: {},
    },
  ],
  plugins: [
    {
      name: '@linked-helper/electron-forge-plugin-vite',
      config: {
        // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
        // If you are familiar with Vite configuration, it will look really familiar.
        build: [
          {
            // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
            entry: 'src/main.js',
            config: 'vite.main.config.mjs',
          },
          {
            entry: 'src/preload.js',
            config: 'vite.preload.config.mjs',
          },
        ],
        renderer: [
          {
            name: 'main_window',
            config: 'vite.renderer.config.mjs',
          },
        ],
      },
    },
  ],
};
