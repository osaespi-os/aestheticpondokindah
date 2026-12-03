import{j as e}from"./vendor-radix-BgQqWFWh.js";import{a as c,u as H,c as Q,L as f}from"./vendor-router-BeyK1wRT.js";import{s as Z,h as J,j as V,a1 as X,a as Y,m as ee,q as te,G as se,P as ae,r as ne,v as re}from"./index-DUi4fmuG.js";import{c as oe,N as le,A as ie,D as de,b as ce}from"./NewMobileDashboardLayout-DzyYgbjg.js";import{U as xe}from"./user-DyYW_XYC.js";import{U as ue}from"./upload-C4v9Wx7h.js";import{D as pe}from"./download-D-pdlM5E.js";function be(){const[C,n]=c.useState(!1);return c.useEffect(()=>{const v=window.matchMedia("(max-width: 767px)"),w=()=>n(v.matches);return w(),v.addEventListener("change",w),()=>v.removeEventListener("change",w)},[]),C}function ye({children:C,role:n,consultationsCount:v=0,activeTreatmentsCount:w=0,availableDoctorsCount:$=0}){const[l,E]=c.useState(!1),[P,g]=c.useState(null),[k,u]=c.useState(!1),y=c.useRef(null),z=c.useRef(null),U=c.useRef(null),b=oe(n),_=(t,r)=>{const d=t.toLowerCase(),a=r.toLowerCase();return d.includes("booking")||d.includes("reservasi")||a.includes("reservasi")||a.includes("booking")?b.booking:d.includes("konsultasi")||a.includes("konsultasi")?b.konsultasi:d.includes("pengaduan")||a.includes("pengaduan")?b.pengaduan:0},M=t=>{const r=t.label.toLowerCase();return r.includes("sistem booking")||r.includes("booking")?b.booking:r.includes("konsultasi")?b.konsultasi:r.includes("pengaduan")?b.pengaduan:r.includes("daftar pasien")||r.includes("reservasi")?b.booking:t.badge||0};c.useEffect(()=>{const t=r=>{const d=r.target;y.current&&!y.current.contains(d)&&(g(null),u(!1))};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[]);const R=()=>{E(t=>!t),g(null),u(!1)},m=()=>{E(!1),g(null),u(!1)},x=H(),T=Q();c.useEffect(()=>{Z()},[x.pathname,x.search]);const s=J(),K=(()=>{if(!s)return 0;const t=["name","email","phone","gender","birthDate","bloodType","job","address","province","city","sourceInfo"],r=t.filter(o=>!!(s[o]||s[o.replace(/([A-Z])/g,"_$1").toLowerCase()]||s[o==="phone"?"whatsapp":o]||s[o==="bloodType"?"blood_type":o]||s[o==="address"?"address_line":o])),a=(s.interests||[]).length>0?1:0;return Math.round((r.length+a)/(t.length+1)*100)})()>=100,O=Array.isArray(s?.dentalComplaints)&&s?.dentalComplaints?.length>0&&Array.isArray(s?.desiredServices)&&s?.desiredServices?.length>0,B=s?.membership_level||"bronze",F={bronze:{label:"Bronze Member",shortLabel:"Bronze",gradient:"from-[#CD7F32] to-[#A0522D]"},gold:{label:"Gold Member",shortLabel:"Gold",gradient:"from-[#c9a24a] to-[#a8843a]"},platinum:{label:"Platinum Member",shortLabel:"Platinum",gradient:"from-[#8B9DAF] to-[#6B7D8F]"}},I=F[B]||F.bronze;s?.membership_status==="active"||s?.membershipStatus==="active"||s?.membership_status==="member"||s?.membershipStatus;const L=n==="clinic"?"Admin Klinik":n==="doctor"?"Dokter Klinik":n==="user"?I.label:"Client Klinik";c.useEffect(()=>{V()},[x.pathname,x.search]);const W=X(n),G=()=>{ne(),re(),T("/login")},N=t=>{const r=x.pathname,d=new URLSearchParams(x.search).get("tab"),[a,o]=t.split("?");if(r!==a)return!1;const p=o?new URLSearchParams(o).get("tab"):null;return p?d===p:!d},j=new URLSearchParams(x.search).get("tab")||"dashboard",S=x.pathname,D=["/membership","/settings","/help","/profile"],q=n==="user"&&(j==="reservasi"||j==="konsultasi"||j==="pengaduan")||n==="doctor"&&j!=="dashboard"||n==="clinic"||D.some(t=>S.startsWith(t));return(n==="user"||n==="clinic")&&j==="dashboard"&&D.some(t=>S.startsWith(t)),be()?e.jsx(le,{role:n,children:C}):e.jsxs("div",{className:"min-h-screen bg-white flex",children:[n==="user"?e.jsx(ie,{userName:s?.name||"User",onLogout:G}):n==="doctor"?null:e.jsx("div",{className:"fixed top-4 left-2 h-[calc(100vh-32px)] z-[100] pointer-events-auto flex-shrink-0",children:e.jsxs("aside",{ref:y,className:`
              pointer-events-auto flex flex-col h-full
              bg-[#1a1612]
              border-2 border-[#C9A24A]/50
              rounded-[28px]
              shadow-[0_8px_32px_rgba(0,0,0,0.4)]
              transition-all duration-300
              overflow-visible relative
              ${l?"w-[260px]":"w-[72px]"}
            `,children:[e.jsx("div",{className:"absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#C9A24A]/10 via-transparent to-[#B8943F]/10 pointer-events-none"}),e.jsx("div",{className:"absolute inset-[1px] rounded-[27px] border border-[#C9A24A]/10 pointer-events-none"}),e.jsx("div",{className:"relative z-10 flex items-center justify-center h-16 px-4",children:e.jsx("button",{onClick:R,className:`
                  flex items-center justify-center
                  w-10 h-10 rounded-xl
                  bg-[#2a2319] hover:bg-[#3a3126]
                  text-[#E8C547]
                  transition-all duration-300 ease-out
                  hover:scale-110 active:scale-95
                  border border-[#C9A24A]/40
                  ${l?"rotate-180":"rotate-0"}
                `,"aria-label":l?"Tutup sidebar":"Buka sidebar",children:e.jsx(Y,{className:"w-5 h-5",strokeWidth:2.5})})}),e.jsx("div",{className:"mx-5 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/40 to-transparent"}),e.jsx("nav",{className:"relative z-10 flex-1 flex flex-col gap-2 px-3 py-4",children:W.map(t=>{const r=N(t.href),d=n==="clinic"&&!!t.submenu?.length,a=M(t);if(d){const o=t.submenu.some(i=>N(i.href)),p=P===t.label;return e.jsxs("div",{className:"relative",children:[e.jsxs("button",{type:"button",onClick:()=>{g(i=>i===t.label?null:t.label),u(!1)},className:`
                          group relative flex items-center
                          h-12 rounded-2xl w-full
                          transition-all duration-300
                          ${o?"bg-gradient-to-r from-[#C9A24A]/80 to-[#B8943F]/80 shadow-[0_4px_20px_rgba(201,162,74,0.3)]":"hover:bg-[#2a2319]"}
                          ${l?"px-3 gap-3":"justify-center px-0"}
                        `,children:[o&&e.jsx("div",{className:"absolute inset-0 rounded-2xl bg-gradient-to-r from-[#C9A24A]/20 to-[#E8C547]/20 blur-xl -z-10"}),e.jsxs("div",{className:`
                          flex items-center justify-center w-9 h-9 rounded-xl
                          transition-all duration-300 relative
                          ${o?"bg-[#E8C547]/20 text-[#FFF8E1] shadow-inner":"bg-[#2a2319] text-[#A89F91] group-hover:bg-[#3a3126] group-hover:text-[#E8C547]"}
                        `,children:[e.jsx(t.icon,{className:"w-[18px] h-[18px]",strokeWidth:o?2.5:2}),!l&&a>0&&e.jsx("span",{className:"absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#1a1612] shadow-xs animate-in zoom-in-50",children:a>99?"99+":a})]}),l&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:`
                              flex-1 text-sm font-medium tracking-wide text-left truncate
                              transition-all duration-300
                              ${o?"text-white":"text-[#D4C5B0] group-hover:text-[#E8C547]"}
                            `,children:t.label}),a>0&&e.jsx("span",{className:"mr-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full text-[10px] font-black bg-rose-500 text-white shadow-xs",children:a>99?"99+":a}),e.jsx(ee,{className:`
                              w-4 h-4 transition-transform duration-300 shrink-0
                              ${o?"text-white":"text-[#A89F91]"}
                              ${p?"rotate-180":""}
                            `})]}),!l&&!p&&e.jsxs("div",{className:`
                            absolute left-full ml-3 px-3 py-1.5
                            bg-[#1a1612] backdrop-blur-sm
                            border border-[#C9A24A]/40 rounded-lg
                            text-xs text-[#E8C547] font-medium
                            whitespace-nowrap
                            opacity-0 invisible
                            group-hover:opacity-100 group-hover:visible
                            transition-all duration-200
                            shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                            z-50
                          `,children:[t.label,a>0&&` (${a})`,e.jsx("div",{className:"absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-[#1a1612] border-l border-t border-[#C9A24A]/40 rotate-45"})]})]}),!l&&p&&e.jsxs("div",{className:`
                            absolute left-full top-0 ml-3.5 z-50 min-w-[220px] w-max max-w-[260px]
                            bg-[#1a1612] backdrop-blur-md
                            border-2 border-[#C9A24A]/50 rounded-2xl
                            shadow-[0_12px_40px_rgba(0,0,0,0.6)]
                            p-2.5 flex flex-col gap-1
                            animate-in fade-in zoom-in-95 duration-150
                          `,children:[e.jsx("div",{className:"absolute -left-[7px] top-6 -translate-y-1/2 w-3.5 h-3.5 bg-[#1a1612] border-l-2 border-b-2 border-[#C9A24A]/50 rotate-45 pointer-events-none"}),e.jsxs("div",{className:"px-3 py-1.5 border-b border-[#C9A24A]/20 flex items-center justify-between gap-3 mb-1",children:[e.jsx("span",{className:"text-[11px] font-bold text-[#E8C547] uppercase tracking-wider whitespace-nowrap",children:t.label}),e.jsxs("span",{className:"text-[10px] text-[#A89F91] font-semibold whitespace-nowrap shrink-0",children:[t.submenu?.length," Menu"]})]}),t.submenu?.map(i=>{const A=N(i.href),h=_(i.label,i.href);return e.jsxs(f,{to:i.href,onClick:()=>{g(null),m()},className:`
                                  flex items-center justify-between py-2 px-3 rounded-xl text-xs font-semibold
                                  transition-all duration-200
                                  ${A?"bg-gradient-to-r from-[#C9A24A]/30 to-[#B8943F]/30 text-[#E8C547] font-bold border border-[#C9A24A]/40 shadow-inner":"text-[#D4C5B0] hover:bg-[#2a2319] hover:text-[#E8C547]"}
                                `,children:[e.jsxs("div",{className:"flex items-center min-w-0",children:[e.jsx("span",{className:`w-1.5 h-1.5 rounded-full mr-2.5 shrink-0 ${A?"bg-[#E8C547]":"bg-[#A89F91]"}`}),e.jsx("span",{className:"truncate",children:i.label})]}),h>0&&e.jsx("span",{className:"ml-2 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full text-[10px] font-black bg-rose-500 text-white shadow-xs",children:h>99?"99+":h})]},i.label)})]}),l&&p&&e.jsx("div",{className:"pl-3 pr-1 py-1 space-y-1 border-l-2 border-[#C9A24A]/40 ml-6 mt-1 animate-in fade-in slide-in-from-top-1 duration-200",children:t.submenu?.map(i=>{const A=N(i.href),h=_(i.label,i.href);return e.jsxs(f,{to:i.href,onClick:()=>{g(null),m()},className:`
                                  flex items-center justify-between py-2 px-2.5 rounded-xl text-xs font-semibold
                                  transition-all duration-200
                                  ${A?"bg-[#C9A24A]/30 text-[#E8C547] font-bold":"text-[#A89F91] hover:bg-[#2a2319] hover:text-[#E8C547]"}
                                `,children:[e.jsxs("div",{className:"flex items-center min-w-0",children:[e.jsx("span",{className:`w-1.5 h-1.5 rounded-full mr-2 shrink-0 ${A?"bg-[#E8C547]":"bg-[#A89F91]"}`}),e.jsx("span",{className:"truncate",children:i.label})]}),h>0&&e.jsx("span",{className:"ml-2 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full text-[10px] font-black bg-rose-500 text-white shadow-xs",children:h>99?"99+":h})]},i.label)})})]},t.label)}return e.jsxs(f,{to:t.href,onClick:m,className:`
                      group relative flex items-center
                      h-12 rounded-2xl
                      transition-all duration-300 ease-out
                      ${r?"bg-gradient-to-r from-[#C9A24A]/80 to-[#B8943F]/80 shadow-[0_4px_20px_rgba(201,162,74,0.3)]":"hover:bg-[#2a2319]"}
                      ${l?"px-3 gap-3":"justify-center px-0"}
                    `,children:[r&&e.jsx("div",{className:"absolute inset-0 rounded-2xl bg-gradient-to-r from-[#C9A24A]/20 to-[#E8C547]/20 blur-xl -z-10"}),e.jsxs("div",{className:`
                      flex items-center justify-center w-9 h-9 rounded-xl
                      transition-all duration-300 relative
                      ${r?"bg-[#E8C547]/20 text-[#FFF8E1] shadow-inner":"bg-[#2a2319] text-[#A89F91] group-hover:bg-[#3a3126] group-hover:text-[#E8C547]"}
                    `,children:[e.jsx(t.icon,{className:"w-[18px] h-[18px]",strokeWidth:r?2.5:2}),a>0&&e.jsx("span",{className:"absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#1a1612] shadow-xs",children:a>99?"99+":a})]}),e.jsx("span",{className:`
                      text-sm font-medium tracking-wide truncate
                      transition-all duration-500
                      ${r?"text-white":"text-[#D4C5B0] group-hover:text-[#E8C547]"}
                      ${l?"opacity-100 w-auto":"opacity-0 w-0"}
                    `,children:t.label}),l&&a>0&&e.jsx("span",{className:"ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full text-[10px] font-black bg-rose-500 text-white shadow-xs",children:a>99?"99+":a}),!l&&e.jsxs("div",{className:`
                        absolute left-full ml-3 px-3 py-1.5
                        bg-[#1a1612] backdrop-blur-sm
                        border border-[#C9A24A]/40 rounded-lg
                        text-xs text-[#E8C547] font-medium
                        whitespace-nowrap
                        opacity-0 invisible
                        group-hover:opacity-100 group-hover:visible
                        transition-all duration-200
                        shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                        z-50
                      `,children:[t.label,a>0&&` (${a})`,e.jsx("div",{className:"absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-[#1a1612] border-l border-t border-[#C9A24A]/40 rotate-45"})]})]},t.label)})}),e.jsxs("div",{className:"relative z-10 flex flex-col gap-2 px-3 pb-4",children:[e.jsx("div",{className:"mx-2 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/40 to-transparent"}),e.jsxs("div",{className:"relative",children:[e.jsxs("div",{ref:U,onClick:()=>u(t=>!t),className:`
                    group flex items-center
                    h-14 rounded-2xl
                    hover:bg-[#2a2319]
                    transition-all duration-300 cursor-pointer
                    ${k?"bg-[#2a2319] ring-1 ring-[#C9A24A]/50":""}
                    ${l?"px-3 gap-3":"justify-center px-0"}
                  `,children:[e.jsxs("div",{className:"relative",children:[s?.avatar?e.jsx("img",{src:s.avatar.includes("storage/data:image")?s.avatar.substring(s.avatar.indexOf("data:image")):s.avatar,alt:s?.name||"User",className:"w-10 h-10 rounded-full object-cover shadow-[0_4px_15px_rgba(201,162,74,0.4)] ring-2 ring-[#C9A24A]/50 shrink-0"}):e.jsx("div",{className:`
                        w-10 h-10 rounded-full
                        bg-gradient-to-br from-[#E8C547] via-[#C9A24A] to-[#B8943F]
                        flex items-center justify-center
                        text-[#1a1612] font-semibold text-sm
                        shadow-[0_4px_15px_rgba(201,162,74,0.4)]
                        ring-2 ring-[#C9A24A]/50 shrink-0
                      `,children:(s?.name||"U").charAt(0).toUpperCase()}),e.jsx("div",{className:"absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#22C55E] rounded-full border-2 border-[#1a1612]"})]}),e.jsxs("div",{className:`
                    overflow-hidden transition-all duration-500
                    ${l?"w-auto opacity-100":"w-0 opacity-0"}
                  `,children:[e.jsx("p",{className:"text-sm font-semibold text-[#E8C547] whitespace-nowrap",children:s?.name||"Admin Klinik"}),e.jsx("p",{className:"text-xs text-[#A89F91] whitespace-nowrap",children:"Admin Klinik"})]}),!l&&!k&&e.jsxs("div",{className:`
                      absolute left-full ml-3 px-3 py-2
                      bg-[#1a1612] backdrop-blur-sm
                      border border-[#C9A24A]/40 rounded-lg
                      text-sm text-[#E8C547] font-medium
                      whitespace-nowrap
                      opacity-0 invisible
                      group-hover:opacity-100 group-hover:visible
                      transition-all duration-200
                      shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                      z-50
                    `,children:[e.jsx("p",{className:"font-semibold",children:s?.name||"Admin Klinik"}),e.jsx("p",{className:"text-xs text-[#A89F91]",children:"Admin Klinik"}),e.jsx("div",{className:"absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-[#1a1612] border-l border-t border-[#C9A24A]/40 rotate-45"})]})]}),k&&e.jsxs("div",{ref:z,className:`
                      absolute left-full bottom-0 ml-3 w-64
                      bg-[#1a1612] backdrop-blur-md
                      border-2 border-[#C9A24A]/50 rounded-2xl
                      shadow-[0_12px_40px_rgba(0,0,0,0.6)]
                      p-4 z-50
                      transition-all duration-200 ease-out
                    `,children:[e.jsxs("div",{className:"flex items-center gap-3 pb-3 border-b border-[#C9A24A]/20",children:[s?.avatar?e.jsx("img",{src:s.avatar.includes("storage/data:image")?s.avatar.substring(s.avatar.indexOf("data:image")):s.avatar,alt:s?.name||"User",className:"w-11 h-11 rounded-full object-cover shadow-md shrink-0 border border-[#C9A24A]"}):e.jsx("div",{className:"w-11 h-11 rounded-full bg-gradient-to-br from-[#E8C547] to-[#B8943F] flex items-center justify-center text-[#1a1612] font-bold text-base shadow-md shrink-0",children:(s?.name||"U").charAt(0).toUpperCase()}),e.jsxs("div",{className:"overflow-hidden min-w-0",children:[e.jsx("p",{className:"text-sm font-bold text-[#E8C547] truncate",children:s?.name||"User"}),e.jsx("p",{className:"text-xs text-[#A89F91] truncate",children:s?.email||""})]})]}),e.jsxs("div",{className:"pt-2 space-y-1",children:[e.jsxs(f,{to:"/profile",onClick:()=>{u(!1),m()},className:"flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#D4C5B0] hover:text-[#E8C547] hover:bg-[#2a2319] transition-all",children:[e.jsx(xe,{className:"w-4 h-4 text-[#C9A24A]"}),"Detail Profil"]}),e.jsxs(f,{to:"/settings",onClick:()=>{u(!1),m()},className:"flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#D4C5B0] hover:text-[#E8C547] hover:bg-[#2a2319] transition-all",children:[e.jsx(te,{className:"w-4 h-4 text-[#C9A24A]"}),"Preferensi"]}),e.jsxs(f,{to:n==="clinic"?"/dashboard/clinic?tab=content-download":"/download",onClick:()=>{u(!1),m()},className:"flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#D4C5B0] hover:text-[#E8C547] hover:bg-[#2a2319] transition-all",children:[n==="clinic"?e.jsx(ue,{className:"w-4 h-4 text-[#C9A24A]"}):e.jsx(pe,{className:"w-4 h-4 text-[#C9A24A]"}),n==="clinic"?"Upload Aplikasi":"Download Aplikasi"]}),e.jsxs(f,{to:"/",onClick:()=>{u(!1),m()},className:"w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#D4C5B0] hover:text-[#E8C547] hover:bg-[#2a2319] transition-all text-left mt-1 border-t border-[#C9A24A]/10 pt-2",children:[e.jsx(se,{className:"w-4 h-4 text-[#C9A24A]"}),"Web Publik"]})]})]})]})]})]})}),e.jsxs("div",{className:`flex-1 min-w-0 flex flex-col transition-all duration-300 ${n==="clinic"?l?"pl-[276px]":"pl-[88px]":""}`,children:[e.jsx(de,{role:n,navbarLabel:L}),e.jsxs("div",{className:"flex-1 flex min-h-0 bg-gray-50/50",children:[e.jsx("main",{className:"flex-1 min-w-0 pt-4 pb-6 px-4 sm:pt-5 sm:px-5 lg:pt-6 lg:px-6 overflow-y-auto transition-all duration-300",children:e.jsx(ae,{transitionKey:x.pathname+x.search,children:C})}),!q&&e.jsx(ce,{session:s,navbarLabel:L,role:n,consultationsCount:v,activeTreatmentsCount:w,availableDoctorsCount:$})]})]})]})}export{ye as D};
