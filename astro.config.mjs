import { defineConfig } from 'astro/config';
import fs from 'node:fs';

// 주소는 자동으로 정해져요.
// - public/CNAME 파일이 있으면 그 도메인(예: bangjiyeon.com)으로 배포
// - 없으면 GitHub 기본 주소(https://<계정>.github.io/<저장소>/)로 배포
const cnameFile = new URL('./public/CNAME', import.meta.url);
const cname = fs.existsSync(cnameFile) ? fs.readFileSync(cnameFile, 'utf8').trim() : '';
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const isUserSite = repo ? repo.toLowerCase().endsWith('.github.io') : false;

const site = cname
  ? `https://${cname}`
  : owner
    ? `https://${owner}.github.io`
    : 'https://bangjiyeon.com';
const base = !repo || cname || isUserSite ? '/' : `/${repo}`;


 // Production-only, cookieless analytics.
 const clarityIntegration = {
   name: 'blog-clarity',
   hooks: {
     'astro:config:setup': ({ injectScript, command }) => {
       if (command !== 'build') return;
       injectScript('page', `
         if (['bangjiyeon.com', 'www.bangjiyeon.com'].includes(location.hostname)) {
           window.clarity = window.clarity || function () {
             (window.clarity.q = window.clarity.q || []).push(arguments);
           };
           window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
           const tag = document.createElement('script');
           tag.async = true;
           tag.src = 'https://www.clarity.ms/tag/zw3f0nsp49';
           document.head.appendChild(tag);
         }
       `);
     },
   },
 };

export default defineConfig({
  integrations: [clarityIntegration],
  site,
  base,
});
