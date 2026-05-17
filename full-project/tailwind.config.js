module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1e3a5f',
        navyDark: '#0f172a',
        accent: '#3b82f6',
        accentDark: '#2563eb',
      },
    },
  },
  plugins: [],
}