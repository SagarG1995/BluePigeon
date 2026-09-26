module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'babel-plugin-inline-import',
      {
        extensions: ['.svg'],
      },
    ],
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.ts', '.jsx', '.js', '.json'],
        alias: {
          '@components': './src/components',
          '@assets': './src/assets',
          '@constants': './src/constant',
          '@hooks': './src/hooks',
          '@context': './src/context',
          '@screen': './src/screens',
          '@config': './src/config',
          '@utils': './src/utils'
        },
      },
    ]
  ]
};