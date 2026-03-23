module.exports = {
  packagerConfig: {
    asar: true,
  },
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
      name: '@linked-helper/electron-forge-plugin-auto-unpack-natives',
      config: {},
    },
    {
      name: '@linked-helper/electron-forge-plugin-webpack',
      config: {
        mainConfig: './webpack.main.config.js',
        renderer: {
          config: './webpack.renderer.config.js',
          entryPoints: [
            {
              html: './src/index.html',
              js: './src/renderer.js',
              name: 'main_window',
              preload: {
                js: './src/preload.js',
              },
            },
          ],
        },
      },
    },
  ],
};
