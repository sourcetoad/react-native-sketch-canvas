const typescriptPreset = [
  '@babel/preset-typescript',
  { allowNamespaces: true, allowDeclareFields: true },
];

module.exports = (api) => {
  const isTest = api.env('test');

  return {
    plugins: [['@babel/plugin-syntax-decorators', { version: '2023-11' }]],
    presets: [
      isTest
        ? '@react-native/babel-preset'
        : 'module:react-native-builder-bob/babel-preset',
      typescriptPreset,
    ],
  };
};
