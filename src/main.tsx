import React from 'react'
import ReactDOM from 'react-dom/client'
import App, { type LinkItem } from './App.tsx'
import './index.css'

export const links: LinkItem[] = [
  { title: 'LOKER LAMPUNG', url: 'https://infolokerlampung.com/' },
  { title: 'LOKER NASIONAL', url: 'https://kerjageh.com/' },
  { title: 'GRUP WA LAMPUNG', url: 'https://whatsapp.com/channel/0029Vb8644U6xCSJbQO1Kq1B' },
  { title: 'GRUP WA NASIONAL', url: 'https://whatsapp.com/channel/0029VbDtN7cFsn0iH1ZSZc10' },
  { title: 'PDF CONVERTER', url: 'https://hakatools.net/' },
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
