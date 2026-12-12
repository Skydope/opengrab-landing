import type es from './es';

const en: typeof es = {
  meta: {
    title: 'OpenGrab — Download video and audio from 1800+ sites',
    description:
      'Open source, self-hosted video and audio downloader. Paste a URL, pick a quality and get an MP4 or MP3. Desktop app for Windows, macOS and Linux, or run it with Docker.',
  },
  nav: { features: 'Features', how: 'How it works', download: 'Download', selfhost: 'Docker', faq: 'FAQ', skip: 'Skip to content' },
  hero: {
    eyebrow: 'Open source · MIT license',
    title: ['Paste a URL.', 'Keep the video.'],
    lead: 'OpenGrab is a video and audio downloader that runs on your computer or your own server. It works with YouTube, Vimeo, TikTok, Instagram, SoundCloud and 1800+ more sites. No sketchy extensions, no ad-ridden websites.',
    cta: 'Download for free',
    ctaFor: 'Download for',
    secondary: 'View on GitHub',
    meta: 'ffmpeg and yt-dlp included. Nothing else to install.',
    other: 'Other platforms',
    mockUrl: 'https://www.youtube.com/watch?v=…',
    mockGo: 'Download',
    mockDone: 'Done · 1080p · 248 MB',
  },
  sites: 'Works with',
  sitesMore: '1800+ sites',
  features: {
    title: 'Everything you need to keep what you watch',
    lead: 'Every feature is built to be simple to use and to depend on no one.',
    items: [
      { icon: 'globe', title: '1800+ sites', text: 'If yt-dlp supports it, so does OpenGrab: YouTube, Vimeo, TikTok, X, Bandcamp and many more.' },
      { icon: 'quality', title: 'Your quality, your call', text: 'Best, 1080p, 720p or 480p as MP4, or audio only as MP3.' },
      { icon: 'list', title: 'Playlists and Watch mode', text: 'Grab whole playlists or follow channels: new uploads download on their own, never twice.' },
      { icon: 'scissors', title: 'Clips', text: 'Pick a start and end on the timeline and download just that part, as video or MP3.' },
      { icon: 'pulse', title: 'Live progress', text: 'Speed, percentage and time left in real time, with one-click retry.' },
      { icon: 'incognito', title: 'Incognito mode', text: 'Download without a trace: no history, and temp files are overwritten when deleted.' },
      { icon: 'shield', title: 'Secure by design', text: 'Two-layer SSRF protection, token auth and a production-ready nginx + TLS setup.' },
      { icon: 'refresh', title: 'Always up to date', text: 'Update yt-dlp from inside the app when a site changes, no reinstall needed.' },
    ],
  },
  how: {
    title: 'Three steps. Not one more.',
    steps: [
      { title: 'Paste the link', text: 'Copy the URL of the video, playlist or channel and paste it into OpenGrab.' },
      { title: 'Pick a format', text: 'MP4 in the quality you want, or MP3. Trim a clip if you like.' },
      { title: 'Done', text: 'The file lands in your folder. No ads, no accounts.' },
    ],
  },
  showcase: {
    title: 'A clean interface, in light or dark mode',
    lead: 'The same app on your desktop, or in the browser from your own server.',
    altDark: 'OpenGrab in dark mode downloading a video',
    altLight: 'OpenGrab in light mode',
  },
  download: {
    title: 'Download OpenGrab',
    lead: 'Every build ships with ffmpeg and yt-dlp. Free, no sign-up.',
    version: 'Version',
    recommended: 'Your system',
    platforms: {
      windows: { name: 'Windows', format: '.exe installer', note: 'English or Spanish setup wizard. Installs WebView2 if it is missing.' },
      mac: { name: 'macOS', format: '.zip app', note: 'Unzip and open OpenGrab.app. First time: right-click → Open.' },
      linux: { name: 'Linux', format: 'AppImage', note: 'chmod +x and run. Needs a desktop with a system tray (GNOME, KDE, XFCE…).' },
    },
    button: 'Download',
    portable: 'Rather not install? Get the portable Windows build',
    all: 'See all releases',
  },
  selfhost: {
    title: 'Got a server? Run it with Docker',
    lead: 'One image with a built-in healthcheck. Great for your homelab or LAN: use it from any device with a browser.',
    open: 'Then open',
    copy: 'Copy',
    copied: 'Copied',
    docs: 'Install guide',
    deploy: 'Deploy with nginx and TLS',
  },
  faq: {
    title: 'FAQ',
    items: [
      { q: 'Is it free?', a: 'Yes. OpenGrab is open source under the MIT license. No paid plans, no ads, no accounts.' },
      { q: 'Do my downloads go through a third-party server?', a: 'No. OpenGrab runs on your computer or server and downloads straight from the source site. Nobody sits in between.' },
      { q: 'What if a site stops working?', a: 'Sites change often. Update yt-dlp from the app settings and you are set, no reinstall.' },
      { q: 'Can I use it from my phone?', a: 'Yes, if you run it with Docker on a server or your LAN: the web UI works in any browser.' },
      { q: 'Is it legal?', a: 'OpenGrab is a tool for personal use. You are responsible for complying with each platform’s Terms of Service and applicable copyright laws. Use it with content you own, that is licensed for reuse, or under fair use.' },
    ],
  },
  footer: {
    tagline: 'Self-hosted video and audio downloader.',
    project: 'Project',
    docs: 'Documentation',
    changelog: 'Changelog',
    license: 'MIT license',
    disclaimer: 'OpenGrab is for personal use. The authors are not responsible for how you use it.',
    lang: 'Español',
  },
};

export default en;
