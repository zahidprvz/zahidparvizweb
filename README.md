# zahidparvizweb

Source for my portfolio site: **https://zahidparvizweb-one.vercel.app**

I am a Senior Software Engineer at Devsinc, a Microsoft Partner, working on Dynamics 365 CE, Power Platform and Azure integration for US and UK organisations.

## Stack

React 18, Vite, Tailwind CSS, Framer Motion, React Router. Deployed on Vercel; `vercel.json` rewrites every route to `index.html` so links such as `/case-study/...` open directly.

## Editing content

All copy lives in `src/data/content.js`: profile, certifications, metrics, case studies, code samples and stack. Case studies describe clients by sector only.

To bring back a resume download, import the PDF in `content.js` and set `profile.resume`; the header, home and footer buttons switch from LinkedIn to Resume automatically.

## Run locally

```bash
npm install
npm run dev
```
