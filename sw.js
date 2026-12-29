<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#1D4ED8">
<title>Madi School</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#F7F7F5;--card:#FFF;--text:#17181C;--muted:#6B6E76;--line:#E7E7E3;--accent:#1D4ED8;--ok:#059669;--danger:#C62828}
body.nuit{--bg:#111215;--card:#1A1C21;--text:#ECEDEF;--muted:#9A9DA6;--line:#2C2F36;--accent:#7AA2FF;--ok:#34D399;--danger:#F87171;color-scheme:dark}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--text);min-height:100vh;-webkit-font-smoothing:antialiased}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;border:none;background:none}
.app{max-width:720px;margin:0 auto;min-height:100vh}
.barre-haut{display:none;position:sticky;top:0;z-index:5;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;background:var(--bg);border-bottom:1px solid var(--line);font-weight:600}
.connecte .barre-haut{display:flex}
.ico{display:grid;place-items:center;width:38px;height:38px;border-radius:10px}
.ecran{display:none;padding:28px 20px 120px}
.ecran.actif{display:block}
h1{font-size:28px;font-weight:700;letter-spacing:-.025em;line-height:1.2;margin-bottom:20px}
h2{font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin:28px 4px 10px}
.surtitre{font-size:13px;font-weight:600;color:var(--accent);margin-bottom:8px}
.drapeau{height:3px;width:72px;margin:8px 0 28px;background:linear-gradient(90deg,#1D4ED8 33%,#FACC15 33% 66%,#DC2626 66%)}
.champ{display:block;margin-bottom:14px;font-size:13px;font-weight:600;color:var(--muted)}
.champ input,.champ select,.recherche{display:block;width:100%;margin-top:6px;padding:13px 14px;font-size:16px;font-weight:400;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:12px}
.btn{width:100%;padding:15px;margin-top:10px;border-radius:12px;font-weight:600;background:var(--accent);color:#fff}
body.nuit .btn{color:#0B1020}
.btn.secondaire,body.nuit .btn.secondaire{background:var(--card);border:1px solid var(--line);color:var(--danger)}
.btn:disabled{background:var(--line);color:var(--muted)}
.lien{display:block;width:100%;margin-top:18px;color:var(--accent);font-weight:600}
.erreur{color:var(--danger);text-align:center;margin-top:10px;font-size:14px}
.retour{color:var(--accent);font-weight:600;margin-bottom:18px}
.groupe{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.rang{display:flex;align-items:center;gap:14px;width:100%;padding:16px;text-align:left;border-bottom:1px solid var(--line)}
.rang:last-child{border-bottom:none}
.rang .corps{flex:1;min-width:0}
.rang .nom{font-weight:600;line-height:1.35}
.meta{font-size:13px;color:var(--muted);margin-top:3px}
.meta:empty{display:none}
.num{width:28px;height:28px;border-radius:8px;background:var(--bg);display:grid;place-items:center;font-size:13px;font-weight:600;flex-shrink:0}
.fleche{width:20px;height:20px;flex-shrink:0;color:var(--muted);opacity:.6}
.fleche.lue{color:var(--ok);opacity:1}
.jauge{height:6px;background:var(--line);border-radius:6px;margin-top:10px;overflow:hidden}
.jauge span{display:block;height:100%;background:var(--ok)}
.bloc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;color:var(--muted);line-height:1.6}
.puces{display:flex;gap:8px;overflow-x:auto}
.puce{padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-weight:600;white-space:nowrap}
.puce.actif{background:var(--text);color:var(--bg);border-color:var(--text)}
.contenu{font-family:"Source Serif 4",Georgia,serif;font-size:19px;line-height:1.75}
.contenu p{margin-bottom:16px}
#imageLecon{width:100%;border-radius:14px;margin-bottom:20px}
.avatar{position:relative;width:84px;height:84px;margin-bottom:20px}
.avatar .photo{width:100%;height:100%;border-radius:50%;overflow:hidden;background:var(--line);display:grid;place-items:center;font-size:28px;font-weight:600}
.avatar img{width:100%;height:100%;object-fit:cover}
.avatar label{position:absolute;right:-4px;bottom:-4px;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;cursor:pointer}
.info{display:flex;justify-content:space-between;gap:12px;padding:15px 16px;border-bottom:1px solid var(--line)}
.info:last-child{border:none}
.info span:first-child{color:var(--muted)}
.info span:last-child{font-weight:500;text-align:right;word-break:break-all}
.nav{display:none;position:fixed;bottom:0;left:0;right:0;max-width:720px;margin:0 auto;background:var(--card);border-top:1px solid var(--line);padding:8px 0 calc(env(safe-area-inset-bottom,0px) + 10px)}
.connecte .nav{display:flex}
.nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;font-weight:500;color:var(--muted)}
.nav button.actif{color:var(--accent);font-weight:600}
svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.voile{position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:.25s}
.tiroir{position:fixed;top:0;bottom:0;left:0;z-index:21;width:min(84%,320px);display:flex;flex-direction:column;background:var(--card);padding:calc(env(safe-area-inset-top,0px) + 20px) 16px 24px;transform:translateX(-100%);visibility:hidden;transition:.25s;overflow-y:auto}
.menu-ouvert .voile{opacity:1;pointer-events:auto}
.menu-ouvert .tiroir{transform:none;visibility:visible}
.entree-menu{display:flex;align-items:center;gap:12px;width:100%;padding:13px 10px;border-radius:10px;font-weight:600;background:var(--bg);margin-top:18px}
.taille{display:flex;align-items:center;gap:12px;padding:0 4px}
.taille input{flex:1;accent-color:var(--accent)}
.segments{display:flex;gap:4px;padding:4px;background:var(--bg);border-radius:12px}
.segments button{flex:1;padding:9px;border-radius:9px;font-weight:600;color:var(--muted)}
.segments button.actif{background:var(--card);color:var(--text);box-shadow:0 1px 4px rgba(0,0,0,.15)}
@media(min-width:1000px){.app,.nav{max-width:860px}}
#puces{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#puces::before{content:"Choisis ta classe";grid-column:1/-1;font-size:13px;font-weight:600;color:var(--muted)}
#puces .puce{padding:12px 4px;text-align:center}
@keyframes entree{from{opacity:0;transform:translateY(10px)}}
.ecran.actif,.rang{animation:entree .3s ease-out}
.ouverture{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;background:#fff;color:#17181C;animation:fin .5s ease 3s forwards}
.ouverture img{width:72px;height:72px;border-radius:18px;animation:pop .8s ease-out both}
.ouverture p{font-weight:600;line-height:1.6;max-width:260px;animation:monte .7s ease-out .5s both}
.ouverture i{width:72px;height:3px;background:linear-gradient(90deg,#1D4ED8 33%,#FACC15 33% 66%,#DC2626 66%);transform-origin:left;animation:ligne 2.2s ease-in-out .5s both}
@keyframes pop{from{opacity:0;transform:scale(.6)}60%{transform:scale(1.08)}}
@keyframes monte{from{opacity:0;transform:translateY(12px)}}
@keyframes ligne{from{transform:scaleX(0)}}
@keyframes fin{to{opacity:0;visibility:hidden}}
body.nuit{--bg:#0B1F3A;--card:#132C4F;--line:#2B4A75;--text:#F4F7FB;--muted:#B7C8E0;--accent:#8AB4FF;--gris:#7F95B5}
.nav svg,.ico svg,.puce svg,.entree-menu svg,.rond svg{color:#111}
body.nuit .nav svg,body.nuit .ico svg,body.nuit .puce svg,body.nuit .entree-menu svg,body.nuit .rond svg{color:#fff}
.puce svg{width:14px;height:14px;vertical-align:-2px;margin-left:5px}
.rond{width:36px;height:36px;border-radius:50%;overflow:hidden;background:var(--card);border:1px solid var(--line);display:grid;place-items:center;flex-shrink:0}
.rond img{width:100%;height:100%;object-fit:cover}
.choix{display:block;width:100%;text-align:left;padding:15px;margin-top:10px;border-radius:12px;background:var(--card);border:2px solid var(--line);font-weight:500}
.choix.bon{border-color:var(--ok)}.choix.faux{border-color:var(--danger)}
/* Style vif et arrondi */
:root{--bg:#FFFFFF;--ok:#58CC02}
body{font-family:Nunito,Inter,system-ui,sans-serif}
h1{font-weight:800}
.btn{background:#58CC02;color:#fff;border-radius:16px;box-shadow:0 4px 0 #46A302;font-weight:800}
body.nuit .btn{color:#fff}
.btn:active,.livre:active{transform:translateY(3px);box-shadow:none}
.btn:disabled{box-shadow:none}
.groupe,.bloc{border-width:2px}
.num{width:40px;height:40px;border-radius:50%;background:#58CC02;color:#fff;box-shadow:0 4px 0 #46A302;font-size:16px}
.tiroir{background:var(--bg);width:min(88%,340px)}
.tiroir .groupe{background:var(--card);flex-shrink:0}
.tiroir .rang{font-weight:700}
.compte{display:flex;align-items:center;gap:12px;text-align:left}
.compte b{display:block;font-size:17px}.compte small{color:var(--muted)}
.compte .rond{width:52px;height:52px}
.livres{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px}
.livre{position:relative;aspect-ratio:3/4;border-radius:6px 14px 14px 6px;padding:14px 12px 14px 22px;color:#fff;text-align:left;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 5px 0 rgba(0,0,0,.25);overflow:hidden}
.livre::before{content:"";position:absolute;left:9px;top:0;bottom:0;width:3px;background:rgba(255,255,255,.45)}
.livre b{font-size:15px;line-height:1.25;overflow-wrap:anywhere}.livre small{font-weight:700;opacity:.9}
.lecon{border-bottom:2px solid var(--line)}.lecon:last-child{border:none}
.lecon summary{display:flex;gap:12px;align-items:center;padding:16px;font-weight:700;list-style:none;cursor:pointer}
.lecon summary::after{content:"▾";margin-left:auto;transition:transform .2s}
.lecon[open] summary::after{transform:rotate(180deg)}
.lecon .contenu{padding:0 16px 16px;font-size:17px}
.question{margin-bottom:22px}.question .choix.pris{border-color:#1CB0F6}
.fleche,.lecon summary::after{display:none}
.lecon summary .etat{margin-left:auto;font-size:13px;color:var(--muted);white-space:nowrap}
.lecon summary .etat.fini{color:#46A302}
.lecon .jauge{margin:0 16px 12px}
</style>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
<div class="ouverture"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAP7ElEQVR42u2d25NV1Z3HP2tfzrWvdMvQoM6IXIyGhBRTlWS8hMRGyokjqFTN5EWrJjNVTsVK+TLmKTNVefAvmLxgY83UDAh2Swti1CgKRsaI7RCRSBDBMVFo2u6mb6cv5+y91zycCyCoTU+f0+d0fz9V54Wmzllrn/3Z6/tbe529zNLWRyxCLFAcHQIhAYSQAEJIACEkgBASQAgJIIQEEEICCCEBhJAAQkgAISSAEBJACAkghAQQQgIIIQGEkABCSAAhJIAQEkAICSCEBBBCAgghAYSQAEJIACEkgBASQAgJIIQEEEICCCEBhJAAQkgAISSAEBJACAkghAQQQgIIIQGEkABCSAAhJIAQEkAICSCEBBBCAgghAYSQAEJIACEBhJAAQkgAIRYaXm022xZe1YwpvOZb32baLwkwe8OWSYAxVe2nJcDa3FWeLBZjPAx+dZ5jFiwR1mYlwNxdfSyZyfewZKr6SuS7S4n5bVgbTLOd+ZM/FwySDf63SkcBi2OaScRuqIEReN4JYHFMnOHMG4yOv1X9qhqXa5r+Ft9bPI2RwAIuYTjOwPBuwihT1X1rbdpC3L+uMBIYCVC5s8oyOfUJ8bjH1q3/zqJFTUSRrZo0FEURnudz+PDb/OIX/8pk9iQxbymW7FcK4BifqegEYZThx3//j9x3/33kcjlc16mSfnm8//5xHnvsn4EAg5kXY4BZ2vpIjfTD4jhxegeeJp44x7lzQ6TTqaps6cTEJNde28bQ+Yi21oew1n5130yc/uE9ZIPTHHvvfb52801V16933z3K2rXfpLXpPhL+DUR2SiPAnKhgYWhoiEQijrUWU0UFcRiGJJMJNmzYyK5duwhtP65Z8iVxIR9/IsaYzH7EmjU3s3LVCoIgKEQpUxV9cl2XkZER5hterTbcdV1c1606Aay1WGt54IEt7Nq1i4nJ09Qnl2GxXyiAY3yywUdAxD33bMbzPIIgwPO8qjve8w3dCCvDiWKM4c4776R5USOjmeNYpr7kUBswMDbxAQD33ntv1Vz5FwISYNZnfwxhGLJoUTMb2jcS2RFC248xPleeOnSwNsP45ClWrryRdeu+VRJJSICa5OIYBDAxdRqDewUBIozxyYXngIAf/vBefN8v5X8hAWo6BrW3t9Pc3Mjo2PHCVKhzhQBkGJ84CcCmTZsUfyTAQopBLpYJxiZOcv311/Kd73w7/6U4+lokwHyLQZOnPheDLMb4BFEfmCnuvvseEokEYRhqBJAA8ygGbbgzH4Myn49BFoPD+MQpsLBp02YdNAkwH2PQItrb77pCDHKwTDI2foIlS67htttuVfyRAPM7Bk1O5meDbGH2J4z6sYxz1113U19fp/gjAaZPEASXvMIwrN4Y1N5OU1MDI5n3sWQxGAwOE1OnAdi8+T6sZRprhnSMJUAhXrS2tuJ5Hr7v43leVd44KsaglpZFbNhQmA2K+jEmhiXLaOYPLFrUxPr16zGm+m5+eZ6H53nE43E8z6O5uXneCVBba4GswTGQzQb8/Of/Qn19Gsgv1lq+fDkPPfRQVa8N6uzsZGLqFA2p68mFHxPZEX7wgy00NzeVFpxVC7lcwC9/+W8MDQ0BBtd1+PjjPxb6FM2fWq2WlkMbE2d88hjnR1/m83dV161bR09PD1EUVVUhWRRyYGCQFStuYGTYsmzxw4yO/zdDo4fYvn0HP/rR3xGGYVUsfiu2d3x8nLa2tstWgDomRmvTlmn+0EcjwGy6irVZUomv4XutGCeHwcU4AZ+df5bGxoaqng1qacnPBnV1dRFG5xjNfEh9fYr29jsxxlRd/HEch5aWJsbHDYub/5ooCvNXfpvGc5vmxclfkzWAtQG+txjPuRbXWYbrtFV9gfb52aCxybcIoz7uuGM9ixcvJoqiGcW2KIqIovLFkSDIEQSmcJyX4bnX4XlNWALmy5MharAINlibw9ps6VXtFGeDNmxop7m5mdGxE4AtzP7Yqz6Ji/+/p6enFFHKN4NkLznW0/+RvwQoqwSXvqp/1iofg1pob2/HWkNdXR0bN27EGHPVNYsxBmst+/btw/f90r/N/jGuzeO9AASoPYoxaMuWLYDl1ltv5brrrrvqor0Yl06dOsXhw4dJp9Nlu/IvBCTAV5y0sx+DNuD7Phs3brwkzlyNANZaXnrpJfr7+2f0Hlc/AkiABclsxgpjDFEU0dzczP3338/tt99emm252tkZYwxdXV0kk8ly6i8Baux6PavvlsvlGBsbK0WX2ZLAWsvjjz/OLbfcctUCWGtxHIfBwUEOHTpEa2trmQtgCVBjhfHskclkeOqpp2Z9FDDGsHz58hldvcMwxFrLyy+/TC6XK/PSBEWgBU06nWbnzp309vaWrtxzXVsUBeru7gYoSVSeEUARaEHj+z4ffPABzzzzTOnqO5e1hbUW13UZGBhg//79ACQSCY0AEqB8eJ7HE088MaNidbYpxp9XXnmlNPtTXgFUAyx4GhoaePfddzly5AiO48zpcoti/Nm9e3fp6pxKpfQlSYDyUZy737Zt25y2oxh/BgcH2b9/P8ZYCSABKhc7Ojs7GRwcLD2LdK7a8eqrrzIwMEAy0XJJESwkQNmuvAB9fX2F6MGcxKAL8SdfkCdif64RQAJUxACKC8A6Op4o3Yiai/gzNDTMr19+EddpwZimwgiQKgkiJMCsExEASVLJ5Rw+fJi33+6peDFcjD+vvXaAgf4hGtI3Y61ziQBCApQzgNCQ/gbWQkdHx5zFn+7ufPxJJpYTRVOqASRAJU59A2Tx3WtxnHq6unYxMFC5YrgYf0ZGRnnppRcwJoXrXEMYjhcE0H0ACVCBIGSI01i3lvPnh+nq6qpYMZxf+gwHD75OX18/9ambMMRLI0DxRphqAAlQ1nHA2hzJ2MpCMby1dGWuTASiNPuTTNyIJSSyOQDicY0AEqACAkQEOE4zyfhyenre4a3fHi79zLHc8WdsbIwXX3weQwrPyT+KJIoCXA8Sibi+HglQIayloe6bAHR0PFGR+APw+utv0NvbR106H38gJLIBvu8Sj0sACVChYjiyOTxnKa7TwDO7O/nss/6KFMPF+JNO3IglL0UU5ojF4sRiMdUAEqCyxXBD3VqGhkbo7OwsWzFcjD+ZTIYXXtiHIYnrLC48kgQimyN+kQBCAlSwGF4BOHR0bCWKorIUw8X488Ybhzhzppe61GoMCSACLJYcfiwmARauAPZzr0p8HlhyOKaJVOJGjhz5HW+++duyFsPd3fn1R6nkCixhaSSCHPF4vPRMoHL2eW6OtwT40i/GGA9jYoWXX/ZPvPBZMcChPv0NgNKPZcoRfyYmJvjVr54D4vju0nwlYuIY4wEBiUQSzyvnVKy5UAFd1P8rb/cqASoXRIxPEA4RRmeJbC+R/axs+wO4rofnuYT2HJHtJYzOkQsH8N3rcZ1Guruf4dy5vlkthovx59ChN/nTn85Qn/46YThJGJ0hsucIbS+eZ0mn6krFb3mKYIvn+XieJbS9+c+OzhJGmYKE80OCGno6tMWYGBNTJxgc+TVw6WbSw8Mjs/6J588PEwSTnOnbceGKYWK0ND1AU/1fMjC8n127nuanP31k1h9v3t2dv+PsOBG9g/+BtVOX/H1qKlsaMcohQBRFDAwMEQQjnOn7rwv9d1K0Nt6P77XMi+eE1tQGGQaHsfH38LyQhx78B1LpZCmDr1q1atavhg8//DCffvppaQn04OAQ27f/J5mJoyxqWA+8xrYnt/KTn/zTrIxAxfgzOTnF888/hyHN5ORnuG6WBx/8Mel0qtTf1atXl/VY+77Po48+yuDgYOmYnj3bS1dXJ2E0gs/iyy5CNTm1UUsbZDhOnN6Bp4kn+ujvH6n4ndAzZ86ybNlSkvHVXNP0AP3DnYxPnuTgwde5447bCMP/36xQcZeYAwcO8v3vr6chvY7JqWH8xB/pOzdEKjW3qz+PHfs9a9asobXpPhL+XxDZqZofAWpyFshaS39/P0EQkMvlyrY/QBiGBEFANpslCAIGBwcvEbI+VSyGt87KiVCsI4qzP+nkSvKPJ7/Q32JbKrEYr7g53tTUFEEQcP78+Xk3E+TVbMMLG7iVc0+w4tW8+ATnC1d3Q2SzeG4brtvEnj3dnD3bS1vbkhlv0WStxfM8pqay7Nu3B/Dx3CVYm8NgSv2t5BZQxZqmuINNNW5EuCBHgGqJZBCjse5bjI5m2Llz5yWzODOd/XnrrcOcPv0x6eRKDMmL5v+FBKiyktzaHInYjYDLk092EAYz3+mxGH+efTb/2MO65KqCZFrnIwGqthYJcGgknVzJsWO/5/Xf/KZUO8wk/mSzOZ577tlS/InmyUZ0EmBeB6GI+tSaUjE8083uAHre7uHDD0+TSqzEkCK/AE9IgGoNQSYfg1ynDc9dxN69ezhz5iyu615VLVCa/SnGn9QqLHrmvwSogTogf5X2aaxbSyYzzo4dO666GPY8j1wuKMQfD78w+6P4IwFqQoL8+vwLxXAQBNMuhov1wjvv/A8nTpwklViBIa3ZHwlQS6NAgEMD6eRqjh//AwcOHJx2MVyMP3v2PFuKPyj+SIBak2CmxbDrugRByN69uwvxZymRDQrPJBLlpmbvBIdhWHpsYLl/E1vcmvSLc73B2iyuswTPbWHfvr188skntLW1EQTBF7aveFf3yJHfcfz4CZLxVYX4M3FZ/i/2t9iWSh/rq61rJEBZZ1/ym1dU6tZ88XPq6+u+LMxg8GisX8vA0H62b9/Bz3722LTed+/ePVgL9enVX9nfuViOUPzMuro6CVANYSMM4bXXDtDS0oK1UdlnS6zNr/L86KOPKc78fGEx7C3HmINs29bBd7/7VziOuahWuFwaLHR1PQ24eO7SK9z8sgQhHDhwkNbWVqIoxJjKJtcoCvE8n6NHjxbapsVwc4M1JOJtjI5/yqZNfzNnzYh5f1Y4By5eqlAohk0DqfjNnDx5lO997/Zpv2c68fVC/JkslGa20N8ljI5/wubN91bR9+DOm/sUNSRAfgVmferbuE4dkR2n8vPkFsepJxW/ubAW3rlsTiGyWRrSt+L7LURRZhpttDhOmmT8psLcv1NF/b28ra7TTMxvmzf3KWroBzEXRHBMLB+M5+QcsIWTfxbbaC2RzX5BtJjj/l7W1qjQVkWgObsKRXZijmOoU4Y2OlXc30uFnE93qGt0GtRZYG3U7ZqFfCYJIQGEkABCSAAhJIAQEkAICSCEBBBCAgghAYSQAEJIACEkgBASQAgJIIQEEEICCCEBhJAAQgLoEAgJIIQEEEICCCEBhJAAQkgAISSAEBJACAkghAQQQgIIIQGEkABCSAAhJIAQEkAICSCEBBBCAgghAYSQAEJIACEkgBASQAgJIIQEEEICCCEBhJAAQkgAISSAEBJACAkghAQQQgIIIQGEkABCSAAhJIAQEkAICSCEBBBCAggxLf4PtXrf46toJlIAAAAASUVORK5CYII=" alt="Madi School"><p>Accompagnement scolaire, pour une meilleure formation</p><i></i></div>

<div class="app" id="app">
  <header class="barre-haut">
    <button class="ico" id="btnMenu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
    Madi School
    <button class="rond" data-profil aria-label="Profil" style="margin-left:auto"></button>
  </header>

  <section class="ecran actif" id="ecranConnexion">
    <img src="data:image/png;base64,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" alt="" style="width:64px;height:64px;border-radius:16px;margin-bottom:16px"><h1>Madi School</h1><div class="drapeau"></div>
    <form id="formConnexion">
      <label class="champ">Email<input id="connexionEmail" type="email" required></label>
      <label class="champ">Mot de passe<input id="connexionMdp" type="password" required></label>
      <button class="btn">Se connecter</button>
    </form>
    <p class="erreur" id="erreurConnexion"></p>
    <button class="lien" data-aller="ecranInscription">Créer un compte</button>
  </section>

  <section class="ecran" id="ecranInscription">
    <h1>Créer un compte</h1><div class="drapeau"></div>
    <form id="formInscription">
      <label class="champ">Nom<input id="insNom" required></label>
      <label class="champ">Postnom<input id="insPostnom" required></label>
      <label class="champ">Classe<select id="insClasse"></select></label>
      <label class="champ">Option<select id="insOption"></select></label>
      <label class="champ">Gmail<input id="insEmail" type="email" required></label>
      <label class="champ">Mot de passe (6 caractères minimum)<input id="insMdp" type="password" minlength="6" required></label>
      <button class="btn">Créer mon compte</button>
    </form>
    <p class="erreur" id="erreurInscription"></p>
    <button class="lien" data-aller="ecranConnexion">J'ai déjà un compte</button>
  </section>

  <section class="ecran" id="ecranAccueil">
    <h1 id="salut"></h1>
    <p class="meta" id="salutInfo"></p>
    <h2>Ta progression</h2>
    <div id="listeProgression"></div>
  </section>

  <section class="ecran" id="ecranCours">
    <h1>Cours</h1>
    <input class="recherche" id="chercheCours" type="search" placeholder="Chercher un cours ou une leçon" style="margin:0 0 16px">
    <div class="puces" id="puces"></div>
    <div id="listeCours"></div>
  </section>

  <section class="ecran" id="ecranMatiere">
    <button class="retour" data-retour>← Retour</button>
    <h1 id="titreMatiere"></h1>
    <div id="listeChapitres"></div>
  </section>

  <section class="ecran" id="ecranChapitre">
    <button class="retour" data-retour>← Retour</button>
    <p class="surtitre" id="numChapitre"></p>
    <h1 id="titreChapitre"></h1>
    <div id="listeLecons"></div>
  </section>

  <section class="ecran" id="ecranLecon">
    <button class="retour" data-retour>← Retour</button>
    <p class="surtitre" id="surtitreLecon"></p>
    <h1 id="titreLecon"></h1>
    <img id="imageLecon" alt="">
    <div class="contenu" id="contenuLecon"></div>
    <button class="btn" id="btnLue"></button>
  </section>

  <section class="ecran" id="ecranDictionnaire">
    <button class="retour" data-retour>← Retour</button>
    <h1>Dictionnaire</h1>
    <p class="surtitre" id="optionDico"></p>
    <input class="recherche" id="recherche" type="search" placeholder="Rechercher un mot">
    <div id="listeDico" style="margin-top:16px"></div>
  </section>

  <section class="ecran" id="ecranQuiz">
    <h1>Quiz</h1>
    <div id="listeQuiz"></div>
  </section>

  <section class="ecran" id="ecranJeu">
    <button class="retour" data-retour>← Retour</button>
    <div id="jeu"></div>
  </section>

  <section class="ecran" id="ecranProfil">
    <button class="retour" data-retour>← Retour</button>
    <h1>Profil</h1>
    <div class="avatar">
      <div class="photo" id="photo"></div>
      <label for="photoInput" aria-label="Changer la photo">+</label>
      <input type="file" id="photoInput" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0">
    </div>
    <div class="groupe" id="infos"></div>
    <button class="btn secondaire" data-quitter>Se déconnecter</button>
  </section>
</div>

<nav class="nav">
  <button data-onglet="ecranAccueil"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5"/></svg>Accueil</button>
  <button data-onglet="ecranCours"><svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>Cours</button>
  <button data-onglet="ecranQuiz"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01"/></svg>Quiz</button>
</nav>

<div class="voile" id="voile"></div>
<aside class="tiroir">
  <button class="compte" data-profil><span class="rond"></span><span><b id="menuNom"></b><small id="menuInfo"></small></span></button>
  <h2>Application</h2><div class="groupe">
    <button class="rang" data-profil><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>Mon profil</button>
    <button class="rang" id="btnDico"><svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>Dictionnaire</button>
  </div>
  <h2>Apparence</h2><div class="groupe" style="padding:14px">
    <div class="segments"><button data-theme-choix="clair">Clair</button><button data-theme-choix="sombre">Sombre</button></div>
    <div class="taille" style="margin-top:14px"><small>A</small><input type="range" id="taille" min="90" max="130" step="5"><span style="font-size:22px">A</span></div>
  </div>
  <h2>Compte</h2><div class="groupe"><button class="rang" data-quitter style="color:var(--danger)"><svg viewBox="0 0 24 24"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>Se déconnecter</button></div>
  <small style="color:var(--muted);text-align:center;margin-top:auto;padding-top:16px">Version 12</small>
</aside>

<script src="cours.js"></script>
<script src="quiz.js"></script>
<script>
const $ = (id) => document.getElementById(id);
const tous = (s) => document.querySelectorAll(s);
const lire = (cle, defaut) => JSON.parse(localStorage.getItem(cle)) ?? defaut;
const ecrire = (cle, v) => localStorage.setItem(cle, JSON.stringify(v));

const comptes = () => lire("madi_comptes", []);
const session = () => localStorage.getItem("madi_session");
const moi = () => comptes().find((c) => c.email === session());
const lues = () => lire("madi_lues_" + session(), []);

let historique = [], classeVue = null, matiere = null, chapitre = 0, lecon = 0;
const reglages = lire("madi_reglages", {});
if (typeof reglages.taille !== "number") reglages.taille = 100;

// ----- Cours et progression -----
function coursDe(option, classe) {
  const techniques = PROGRAMME[option]?.[classe] || [];
  const noms = new Set(techniques.map((m) => m.nom));
  return { techniques, generaux: GENERAUX.filter((m) => !noms.has(m.nom)) };
}
const idLecon = (c, l) => [moi().option, classeVue, matiere.nom, c, l].join("|");
function bilan(classe, m, seulChapitre) {
  const faites = lues();
  let total = 0, lu = 0;
  m.chapitres.forEach((ch, c) => {
    if (seulChapitre !== undefined && c !== seulChapitre) return;
    ch.lecons.forEach((_, l) => {
      total++;
      if (faites.includes([moi().option, classe, m.nom, c, l].join("|"))) lu++;
    });
  });
  return { total, lu, pct: total ? Math.round((lu / total) * 100) : 0, fini: total > 0 && lu === total };
}
const resume = (b) => (b.total ? `${b.lu} / ${b.total} leçons lues` : "");

// ----- Affichage -----
function element(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}
function rang({ titre, meta = "", num, pct, lue, action }) {
  const r = element("button", "rang");
  if (num) r.append(element("span", "num", num));
  const corps = element("div", "corps");
  corps.append(element("div", "nom", titre), element("div", "meta", meta));
  if (pct !== undefined) {
    const jauge = element("div", "jauge"), barre = element("span");
    barre.style.width = pct + "%";
    jauge.append(barre);
    corps.append(jauge);
  }
  r.append(corps);
  r.insertAdjacentHTML("beforeend", `<svg class="fleche ${lue ? "lue" : ""}" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`);
  r.onclick = action;
  return r;
}
function groupe(lignes) {
  const g = element("div", "groupe");
  g.append(...lignes);
  return g;
}

const rendus = {
  // Seuls les cours déjà commencés apparaissent
  ecranAccueil() {
    const compte = moi(), commences = [];
    $("salut").textContent = (new Date().getHours() < 18 ? "Bonjour, " : "Bonsoir, ") + compte.nom;
    $("salutInfo").textContent = compte.option + " · " + compte.classe;
    CLASSES.slice(0, CLASSES.indexOf(compte.classe) + 1).forEach((classe) => {
      const { techniques, generaux } = coursDe(compte.option, classe);
      [...techniques, ...generaux].forEach((m) => {
        const b = bilan(classe, m);
        if (!b.lu) return;
        commences.push(rang({ titre: m.nom, meta: `${classe} · ${b.pct} %`, pct: b.pct, lue: b.fini, action: () => { classeVue = classe; matiere = m; aller("ecranMatiere"); } }));
      });
    });
    $("listeProgression").replaceChildren(commences.length
      ? groupe(commences)
      : element("div", "bloc", "Tes cours apparaîtront ici dès que tu auras lu une première leçon."));
  },

  ecranCours() {
    const compte = moi();
    classeVue = classeVue || compte.classe;
    const verrou = (c) => CLASSES.indexOf(c) > CLASSES.indexOf(compte.classe);
    $("puces").replaceChildren(...CLASSES.map((c) => {
      const p = element("button", "puce" + (c === classeVue ? " actif" : ""), c);
      if (verrou(c)) p.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>');
      p.onclick = () => { classeVue = c; rendus.ecranCours(); };
      return p;
    }));
    if (verrou(classeVue)) {
      const bloc = element("div", "bloc", "Les cours de cette classe se débloquent quand tu y entres.");
      bloc.style.marginTop = "20px";
      $("listeCours").replaceChildren(bloc);
      return;
    }
    const { techniques, generaux } = coursDe(compte.option, classeVue);
    const section = (titre, liste) => liste.length ? [element("h2", "", titre), groupe(liste.map((m) => {
      const b = bilan(classeVue, m);
      return rang({ titre: m.nom, meta: resume(b), lue: b.fini, action: () => { matiere = m; aller("ecranMatiere"); } });
    }))] : [];
    $("listeCours").replaceChildren(...section("Cours techniques", techniques), ...section("Cours généraux", generaux));
  },

  ecranMatiere() {
    $("titreMatiere").textContent = matiere.nom;
    $("listeChapitres").replaceChildren(matiere.chapitres.length
      ? groupe(matiere.chapitres.map((ch, c) => {
          const b = bilan(classeVue, matiere, c);
          return rang({ num: c + 1, titre: ch.titre, meta: resume(b), lue: b.fini, action: () => { chapitre = c; aller("ecranChapitre"); } });
        }))
      : element("div", "bloc", "Les chapitres seront bientôt disponibles."));
  },

  ecranChapitre() {
    const ch = matiere.chapitres[chapitre];
    $("numChapitre").textContent = "Chapitre " + (chapitre + 1);
    $("titreChapitre").textContent = ch.titre;
    $("listeLecons").replaceChildren(ch.lecons.length
      ? groupe(ch.lecons.map((le, l) => rang({ num: l + 1, titre: le.titre, lue: lues().includes(idLecon(chapitre, l)), action: () => { lecon = l; aller("ecranLecon"); } })))
      : element("div", "bloc", "Les leçons seront bientôt disponibles."));
  },

  ecranLecon() {
    const ch = matiere.chapitres[chapitre], le = ch.lecons[lecon];
    $("surtitreLecon").textContent = ch.titre;
    $("titreLecon").textContent = le.titre;
    const img = $("imageLecon");
    img.style.display = le.image ? "block" : "none";
    if (le.image) img.src = le.image;
    $("contenuLecon").replaceChildren(...le.texte.map((t) => element("p", "", t)));
    const lue = lues().includes(idLecon(chapitre, lecon));
    $("btnLue").textContent = lue ? "Leçon lue ✓" : "Marquer comme lue";
    $("btnLue").disabled = lue;
  },

  ecranDictionnaire() {
    const option = moi().option, q = $("recherche").value.trim().toLowerCase();
    $("optionDico").textContent = option;
    const mots = (DICTIONNAIRE[option] || [])
      .filter(([mot, def]) => (mot + " " + def).toLowerCase().includes(q))
      .sort((a, b) => a[0].localeCompare(b[0], "fr"));
    $("listeDico").replaceChildren(mots.length
      ? groupe(mots.map(([mot, def]) => {
          const r = element("div", "rang"), corps = element("div", "corps");
          corps.append(element("div", "nom", mot), element("div", "meta", def));
          r.append(corps);
          return r;
        }))
      : element("div", "bloc", "Aucun mot trouvé."));
  },

  ecranProfil() {
    const c = moi();
    if (c.photo) {
      const img = element("img");
      img.src = c.photo;
      img.alt = "Photo de profil";
      $("photo").replaceChildren(img);
    } else {
      $("photo").textContent = (c.nom[0] + c.postnom[0]).toUpperCase();
    }
    $("infos").replaceChildren(...[["Nom", c.nom], ["Postnom", c.postnom], ["Classe", c.classe], ["Option", c.option], ["Email", c.email]].map(([k, v]) => {
      const d = element("div", "info");
      d.append(element("span", "", k), element("span", "", v));
      return d;
    }));
  },
};

// ----- Navigation -----
function afficher(id) {
  rendus[id]?.();
  tous(".ecran").forEach((e) => e.classList.toggle("actif", e.id === id));
  window.scrollTo(0, 0);
}
function aller(id) {
  const actuel = document.querySelector(".ecran.actif").id;
  if (actuel !== id) historique.push(actuel);
  afficher(id);
}
function onglet(id) {
  historique = [];
  classeVue = null;
  tous("[data-onglet]").forEach((b) => b.classList.toggle("actif", b.dataset.onglet === id));
  afficher(id);
}
const menu = (ouvert) => document.body.classList.toggle("menu-ouvert", ouvert);

// ----- Réglages -----
function appliquer() {
  document.body.classList.toggle("nuit", !!reglages.sombre);
  $("app").style.zoom = reglages.taille / 100;
  $("taille").value = reglages.taille;
  tous("[data-theme-choix]").forEach((b) => b.classList.toggle("actif", (b.dataset.themeChoix === "sombre") === !!reglages.sombre));
  ecrire("madi_reglages", reglages);
}

// ----- Compte -----
async function hacher(texte) {
  const octets = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
  return [...new Uint8Array(octets)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function entrer(email) {
  localStorage.setItem("madi_session", email);
  document.body.classList.add("connecte");
  onglet("ecranAccueil");
}
function quitter() {
  localStorage.removeItem("madi_session");
  menu(false);
  document.body.classList.remove("connecte");
  historique = [];
  afficher("ecranConnexion");
}

CLASSES.forEach((c) => $("insClasse").add(new Option(c, c)));
OPTIONS.forEach((o) => $("insOption").add(new Option(o, o)));

$("formInscription").onsubmit = async (e) => {
  e.preventDefault();
  const liste = comptes(), email = $("insEmail").value.trim().toLowerCase();
  if (liste.some((c) => c.email === email)) {
    $("erreurInscription").textContent = "Cette adresse existe déjà.";
    return;
  }
  liste.push({ nom: $("insNom").value.trim(), postnom: $("insPostnom").value.trim(), classe: $("insClasse").value, option: $("insOption").value, email, mdp: await hacher($("insMdp").value) });
  ecrire("madi_comptes", liste);
  entrer(email);
};

$("formConnexion").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("connexionEmail").value.trim().toLowerCase();
  const mdp = await hacher($("connexionMdp").value);
  if (comptes().some((c) => c.email === email && c.mdp === mdp)) entrer(email);
  else $("erreurConnexion").textContent = "Email ou mot de passe incorrect.";
};

$("photoInput").onchange = (e) => {
  const fichier = e.target.files[0];
  if (!fichier) return;
  const url = URL.createObjectURL(fichier), img = new Image();
  img.onload = () => {
    const toile = document.createElement("canvas"), cote = Math.min(img.width, img.height);
    toile.width = toile.height = 240;
    toile.getContext("2d").drawImage(img, (img.width - cote) / 2, (img.height - cote) / 2, cote, cote, 0, 0, 240, 240);
    const liste = comptes();
    liste.find((c) => c.email === session()).photo = toile.toDataURL("image/jpeg", 0.85);
    ecrire("madi_comptes", liste);
    URL.revokeObjectURL(url);
    rendus.ecranProfil();
  };
  img.onerror = () => alert("Cette image n'a pas pu être chargée.");
  img.src = url;
};

// ----- Boutons -----
tous("[data-aller]").forEach((b) => (b.onclick = () => afficher(b.dataset.aller)));
tous("[data-retour]").forEach((b) => (b.onclick = () => afficher(historique.pop() || "ecranAccueil")));
tous("[data-onglet]").forEach((b) => (b.onclick = () => onglet(b.dataset.onglet)));
tous("[data-quitter]").forEach((b) => (b.onclick = quitter));
tous("[data-theme-choix]").forEach((b) => (b.onclick = () => { reglages.sombre = b.dataset.themeChoix === "sombre"; appliquer(); }));
$("taille").oninput = (e) => { reglages.taille = Number(e.target.value); appliquer(); };
$("btnMenu").onclick = () => menu(true);
$("voile").onclick = () => menu(false);
$("btnDico").onclick = () => { menu(false); aller("ecranDictionnaire"); };
$("recherche").oninput = () => rendus.ecranDictionnaire();
$("imageLecon").onerror = (e) => (e.target.style.display = "none");
$("btnLue").onclick = () => {
  ecrire("madi_lues_" + session(), [...new Set([...lues(), idLecon(chapitre, lecon)])]);
  rendus.ecranLecon();
};

// ----- Démarrage -----
appliquer();
if (moi()) entrer(session());
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
</script>
<script>
// Bouton retour du téléphone : une étape en arrière
const actif = () => document.querySelector(".ecran.actif").id;
const photo = (id) => ({ id, classeVue, matiere, chapitre, lecon });
const public_ = (id) => id === "ecranConnexion" || id === "ecranInscription";
function marquer(id) {
  tous("[data-onglet]").forEach((b) => b.classList.toggle("actif", b.dataset.onglet === id));
}
function aller(id) {
  if (actif() !== id) history.pushState(photo(id), "");
  else history.replaceState(photo(id), "");
  afficher(id);
}
function onglet(id) {
  classeVue = null;
  $("chercheCours").value = "";
  marquer(id);
  const avant = actif();
  if (public_(avant) || avant === id) history.replaceState(photo(id), "");
  else history.pushState(photo(id), "");
  afficher(id);
}
window.onpopstate = (e) => {
  menu(false);
  if (!moi()) return afficher("ecranConnexion");
  const s = e.state && !public_(e.state.id) ? e.state : { id: "ecranAccueil" };
  if (s.matiere) ({ classeVue, matiere, chapitre, lecon } = s);
  marquer(s.id);
  afficher(s.id);
};
tous("[data-retour]").forEach((b) => (b.onclick = () => history.back()));
history.replaceState(photo(actif()), "");

// Recherche dans les cours, chapitres et leçons
const simple = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const listeNormale = rendus.ecranCours;
rendus.ecranCours = () => {
  const q = simple($("chercheCours").value.trim());
  $("puces").style.display = q ? "none" : "";
  if (!q) return listeNormale();
  const compte = moi(), lignes = [];
  const ouvrir = (ecran, classe, m, c, l) => () => {
    classeVue = classe; matiere = m; chapitre = c; lecon = l;
    history.replaceState(photo("ecranCours"), "");
    aller(ecran);
  };
  const ajouter = (titre, meta, action) => lignes.push(rang({ titre, meta, action }));
  CLASSES.slice(0, CLASSES.indexOf(compte.classe) + 1).forEach((classe) => {
    const { techniques, generaux } = coursDe(compte.option, classe);
    [...techniques, ...generaux].forEach((m) => {
      if (simple(m.nom).includes(q)) ajouter(m.nom, "Cours · " + classe, ouvrir("ecranMatiere", classe, m, 0, 0));
      m.chapitres.forEach((ch, c) => {
        if (simple(ch.titre).includes(q)) ajouter(ch.titre, "Chapitre · " + m.nom, ouvrir("ecranChapitre", classe, m, c, 0));
        ch.lecons.forEach((le, l) => {
          if (simple(le.titre + " " + le.texte.join(" ")).includes(q)) ajouter(le.titre, "Leçon · " + ch.titre, ouvrir("ecranLecon", classe, m, c, l));
        });
      });
    });
  });
  $("listeCours").replaceChildren(lignes.length ? groupe(lignes) : element("div", "bloc", "Aucun résultat."));
};
$("chercheCours").oninput = () => rendus.ecranCours();
</script>
<script>
// Profil : icône ou photo en haut et dans le menu
function avatars() {
  const c = moi();
  if (!c) return;
  tous(".rond").forEach((r) => {
    if (c.photo) { const i = element("img"); i.src = c.photo; i.alt = ""; r.replaceChildren(i); }
    else r.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>';
  });
}
tous("[data-profil]").forEach((b) => (b.onclick = () => { menu(false); aller("ecranProfil"); }));
const profil = rendus.ecranProfil;
rendus.ecranProfil = () => { profil(); avatars(); };
const accueil = rendus.ecranAccueil;
rendus.ecranAccueil = () => { accueil(); avatars(); };

// Quiz
let quiz = null;
const scores = () => lire("madi_quiz_" + session(), {});
rendus.ecranQuiz = () => {
  const c = moi(), liste = QUIZ[c.option]?.[c.classe];
  $("listeQuiz").replaceChildren(liste
    ? groupe(liste.map(([titre, questions]) => rang({ titre, meta: titre in scores() ? `Meilleur score : ${scores()[titre]} / ${questions.length}` : `${questions.length} questions`, lue: scores()[titre] === questions.length, action: () => { quiz = { titre, questions, n: 0, score: 0 }; aller("ecranJeu"); } })))
    : element("div", "bloc", "Les quiz de ton option arrivent bientôt."));
};
rendus.ecranJeu = () => {
  if (!quiz) return;
  const { titre, questions, n, score } = quiz;
  if (n >= questions.length) {
    const s = scores();
    s[titre] = Math.max(score, s[titre] || 0);
    ecrire("madi_quiz_" + session(), s);
    const encore = element("button", "btn", "Recommencer");
    encore.onclick = () => { quiz.n = 0; quiz.score = 0; rendus.ecranJeu(); };
    $("jeu").replaceChildren(element("h1", "", `${score} / ${questions.length}`), element("div", "bloc", titre), encore);
    return;
  }
  const [question, bonne, ...fausses] = questions[n];
  let repondu = false;
  const suite = element("button", "btn", "Continuer");
  suite.style.display = "none";
  suite.onclick = () => { quiz.n++; rendus.ecranJeu(); };
  const boutons = [bonne, ...fausses].sort(() => Math.random() - 0.5).map((texte) => {
    const b = element("button", "choix", texte);
    b.onclick = () => {
      if (repondu) return;
      repondu = true;
      if (texte === bonne) quiz.score++;
      boutons.forEach((x) => x.textContent.startsWith(bonne) && (x.classList.add("bon"), (x.textContent = bonne + " ✓")));
      if (texte !== bonne) { b.classList.add("faux"); b.textContent = texte + " ✗"; }
      suite.style.display = "block";
    };
    return b;
  });
  $("jeu").replaceChildren(element("p", "surtitre", `${titre} · ${n + 1} / ${questions.length}`), element("h1", "", question), ...boutons, suite);
};

// Garder les données sur le téléphone et préparer les images des leçons hors ligne
navigator.storage?.persist?.();
const images = Object.values(PROGRAMME).flatMap((o) => Object.values(o).flat()).flatMap((m) => m.chapitres).flatMap((c) => c.lecons).map((l) => l.image).filter(Boolean);
navigator.serviceWorker?.ready.then(() => images.forEach((u) => fetch(u).catch(() => {})));
avatars();
</script>
<script>
const COULEURS = ["#1CB0F6", "#58A700", "#CE5FE0", "#E5484D", "#D97706", "#3B5BDB"];
const avatarsAvant = avatars;
avatars = () => {
  avatarsAvant();
  const c = moi();
  if (c) { $("menuNom").textContent = c.nom + " " + c.postnom; $("menuInfo").textContent = c.option + " · " + c.classe; }
};
$("btnMenu").onclick = () => { avatars(); menu(true); };

// Un livre par cours
const coursAvant = rendus.ecranCours;
rendus.ecranCours = () => {
  coursAvant();
  const compte = moi();
  if ($("chercheCours").value.trim() || CLASSES.indexOf(classeVue) > CLASSES.indexOf(compte.classe)) return;
  const { techniques, generaux } = coursDe(compte.option, classeVue);
  const annee = classeVue + " année";
  const etagere = element("div", "livres");
  [...techniques, ...generaux].forEach((m, i) => {
    const livre = element("button", "livre");
    livre.style.background = COULEURS[i % COULEURS.length];
    livre.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 5c4-2 7-1 10 1 3-2 6-3 10-1v14c-4-2-7-1-10 1-3-2-6-3-10-1zM12 6v14"/></svg>';
    livre.append(element("b", "", m.nom), element("small", "", annee));
    livre.onclick = () => { matiere = m; aller("ecranMatiere"); };
    etagere.append(livre);
  });
  $("listeCours").replaceChildren(etagere);
};

// Leçons qui se déplient sur la même page
rendus.ecranChapitre = () => {
  const ch = matiere.chapitres[chapitre];
  $("numChapitre").textContent = "Chapitre " + (chapitre + 1);
  $("titreChapitre").textContent = ch.titre;
  if (!ch.lecons.length) return $("listeLecons").replaceChildren(element("div", "bloc", "Les leçons seront bientôt disponibles."));
  $("listeLecons").replaceChildren(groupe(ch.lecons.map((le, l) => {
    const d = element("details", "lecon"), s = element("summary");
    const id = idLecon(chapitre, l), titre = element("span", "", le.titre);
    s.append(element("span", "num", l + 1), titre);
    const corps = element("div", "contenu");
    corps.append(...le.texte.map((t) => element("p", "", t)));
    const b = element("button", "btn");
    const etat = () => { const lu = lues().includes(id); b.textContent = lu ? "Leçon lue ✓" : "J'ai lu cette leçon"; b.disabled = lu; };
    b.onclick = () => { ecrire("madi_lues_" + session(), [...new Set([...lues(), id])]); etat(); };
    etat();
    corps.append(b);
    d.append(s, corps);
    return d;
  })));
};

// Quiz mélangé : on répond à tout, puis on valide
const melanger = (t) => [...t].sort(() => Math.random() - 0.5);
function questionsDe(c) {
  const compta = (QUIZ[c.option]?.[c.classe] || []).flatMap(([, q]) => q.map((x) => ["Comptabilité générale", x]));
  const autres = (QUIZ_AUTRES[c.option]?.[c.classe] || []).flatMap(([nom, q]) => q.map((x) => [nom, x]));
  return melanger([...melanger(compta).slice(0, 5), ...melanger(autres).slice(0, 5)]);
}
rendus.ecranQuiz = () => {
  const liste = questionsDe(moi());
  if (!liste.length) return $("listeQuiz").replaceChildren(element("div", "bloc", "Les quiz de ton option arrivent bientôt."));
  const reponses = [];
  const cartes = liste.map(([cours, [question, bonne, ...fausses]], n) => {
    const carte = element("div", "bloc question");
    carte.append(element("p", "surtitre", `${cours} · question ${n + 1}`), element("h3", "", question));
    const boutons = melanger([bonne, ...fausses]).map((texte) => {
      const b = element("button", "choix", texte);
      b.onclick = () => { boutons.forEach((x) => x.classList.remove("pris")); b.classList.add("pris"); reponses[n] = { b, bonne: texte === bonne }; };
      return b;
    });
    carte.append(...boutons);
    return { carte, boutons, bonne };
  });
  const valider = element("button", "btn", "Valider"), resultat = element("h1");
  valider.onclick = () => {
    if (reponses.filter(Boolean).length < liste.length) return (resultat.textContent = "Réponds à toutes les questions.");
    cartes.forEach(({ boutons, bonne }, n) => {
      boutons.forEach((x) => { x.disabled = true; if (x.textContent === bonne) x.classList.add("bon"); });
      if (!reponses[n].bonne) reponses[n].b.classList.add("faux");
    });
    resultat.textContent = `Ton score : ${reponses.filter((r) => r.bonne).length} / ${liste.length}`;
    valider.textContent = "Nouveau quiz";
    valider.onclick = () => { rendus.ecranQuiz(); window.scrollTo(0, 0); };
  };
  $("listeQuiz").replaceChildren(...cartes.map((c) => c.carte), resultat, valider);
};
avatars();
</script>
<script>
// Lecture mesurée : descente dans la leçon + temps passé
const lectures = () => lire("madi_pct_" + session(), {});
const avancement = (id) => (lues().includes(id) ? 100 : lectures()[id] || 0);
bilan = (classe, m, seul) => {
  let total = 0, finies = 0, somme = 0;
  m.chapitres.forEach((ch, c) => {
    if (seul !== undefined && c !== seul) return;
    ch.lecons.forEach((_, l) => {
      const p = avancement([moi().option, classe, m.nom, c, l].join("|"));
      total++; somme += p; if (p === 100) finies++;
    });
  });
  return { total, lu: finies || (somme ? "0" : 0), pct: total ? Math.round(somme / total) : 0, fini: total > 0 && finies === total };
};

let ouvrirLecon = null;
rendus.ecranChapitre = () => {
  const ch = matiere.chapitres[chapitre];
  $("numChapitre").textContent = "Chapitre " + (chapitre + 1);
  $("titreChapitre").textContent = ch.titre;
  if (!ch.lecons.length) return $("listeLecons").replaceChildren(element("div", "bloc", "Les leçons seront bientôt disponibles."));
  $("listeLecons").replaceChildren(groupe(ch.lecons.map((le, l) => {
    const id = idLecon(chapitre, l);
    const d = element("details", "lecon"), s = element("summary"), etat = element("span", "etat");
    const jauge = element("div", "jauge"), barre = element("span"), corps = element("div", "contenu");
    s.append(element("span", "num", l + 1), element("span", "", le.titre), etat);
    jauge.append(barre);
    corps.append(...le.texte.map((t) => element("p", "", t)));
    d.append(s, jauge, corps);
    d.dataset.id = id;
    d.dataset.duree = Math.max(5, Math.round(le.texte.join(" ").split(/\s+/).length / 4));
    d.montrer = (p) => { barre.style.width = p + "%"; etat.textContent = p === 100 ? "Lu ✓" : p ? p + " %" : ""; etat.classList.toggle("fini", p === 100); };
    d.montrer(avancement(id));
    if (ouvrirLecon === l) d.open = true;
    return d;
  })));
  ouvrirLecon = null;
};
const temps = {};
setInterval(() => {
  if (document.hidden || !moi() || actif() !== "ecranChapitre" || document.body.classList.contains("menu-ouvert")) return;
  // Seule la première leçon ouverte et visible compte
  const d = [...tous("#listeLecons details[open]")].find((x) => {
    const r = x.querySelector(".contenu").getBoundingClientRect();
    return r.bottom > 80 && r.top < innerHeight - 80;
  });
  if (!d) return;
  const id = d.dataset.id, r = d.querySelector(".contenu").getBoundingClientRect();
  temps[id] = (temps[id] || 0) + 1;
  const vu = Math.min(1, Math.max(0, (innerHeight - 80 - r.top) / (r.height || 1)));
  const p = Math.round(Math.min(vu, temps[id] / d.dataset.duree) * 100);
  if (p > avancement(id)) {
    const tout = lectures();
    tout[id] = p;
    ecrire("madi_pct_" + session(), tout);
    if (p === 100) ecrire("madi_lues_" + session(), [...new Set([...lues(), id])]);
    d.montrer(p);
  }
}, 1000);

// Une leçon trouvée par la recherche s'ouvre dans son chapitre
const allerAvant = aller;
aller = (id) => {
  if (id === "ecranLecon") { ouvrirLecon = lecon; id = "ecranChapitre"; }
  allerAvant(id);
};

// Le retour du téléphone ferme d'abord le menu
const retourAvant = window.onpopstate;
window.onpopstate = (e) => {
  if (document.body.classList.contains("menu-ouvert")) { history.pushState(photo(actif()), ""); return menu(false); }
  retourAvant(e);
};

// Email correct et unique, mot de passe fort
$("insMdp").minLength = 8;
$("insMdp").parentElement.firstChild.textContent = "Mot de passe (8 caractères, majuscule, minuscule, chiffre)";
const inscrire = $("formInscription").onsubmit;
let enCours = false;
$("formInscription").onsubmit = async (e) => {
  e.preventDefault();
  if (enCours) return;
  const email = $("insEmail").value.trim().toLowerCase(), mdp = $("insMdp").value, erreur = $("erreurInscription");
  erreur.textContent = "";
  if (!/^[a-z0-9](\.?[a-z0-9_+-])*@([a-z0-9-]+\.)+[a-z]{2,}$/.test(email) || /@(gmail\.(?!com$)|gmai\.|gmial\.|gamil\.)/.test(email))
    return (erreur.textContent = "Adresse email incorrecte. Exemple : nom@gmail.com");
  if (mdp.length < 8 || !/[a-z]/.test(mdp) || !/[A-Z]/.test(mdp) || !/\d/.test(mdp))
    return (erreur.textContent = "Mot de passe trop faible : 8 caractères avec majuscule, minuscule et chiffre.");
  enCours = true;
  try { await inscrire(e); } finally { enCours = false; }
};
</script>
</body>
</html>
