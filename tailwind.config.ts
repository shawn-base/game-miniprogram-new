/** @type {import('tailwindcss').Config} */
module.exports = {
  // 配置需要应用 Tailwind 的文件
  content: [
    './public/index.html', 
    "./src/**/*.{js,jsx,ts,tsx}", // 匹配 src 目录下所有 JS/TS/JSX/TSX 文件
    // 若有其他目录需要添加，可在此处补充
    // 例如："./pages/**/*.{js,jsx,ts,tsx}"
  ],
  // 主题配置（可自定义颜色、字体、间距等）
  theme: {
    extend: {
      // 扩展默认主题（此处为空，可根据需求添加）
      // 示例：
      // colors: {
      //   primary: '#165DFF',
      // },
      // fontFamily: {
      //   inter: ['Inter', 'sans-serif'],
      // },
    },
  },
  // 插件配置（可添加 Tailwind 插件）
  plugins: [
    // 示例：添加官方插件
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
  ],
  corePlugins: {
    // 小程序不需要 preflight，因为这主要是给 h5 的，如果你要同时开发多端，你应该使用 process.env.TARO_ENV 环境变量来控制它
    preflight: false,
  },
}
