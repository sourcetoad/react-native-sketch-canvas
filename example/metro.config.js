const path = require('path');
const { getDefaultConfig } = require('@react-native/metro-config');
const { withMetroConfig } = require('react-native-monorepo-config');

const root = path.resolve(__dirname, '..');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const config = withMetroConfig(defaultConfig, {
  root,
  dirname: __dirname,
  workspaces: ['example'],
});

module.exports = {
  ...config,
  resolver: {
    ...config.resolver,
    blockList: [defaultConfig.resolver.blockList, config.resolver.blockList],
  },
};
