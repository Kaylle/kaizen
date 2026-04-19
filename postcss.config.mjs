import postcssPresetMantine from 'postcss-preset-mantine';

const config = {
  plugins: {
    'postcss-preset-mantine': postcssPresetMantine(),
    "@tailwindcss/postcss": {},
  },
};

export default config;
