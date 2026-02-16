import{c as r,j as e}from"./createLucideIcon.B9g1MKm9.js";import{r as n}from"./index.DYrVU9rO.js";import{u as m,c as x}from"./utils.BGTKSNtb.js";import"./index.DIFT5vaN.js";/**
 * @license lucide-react v0.564.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],p=r("circle-check",h);/**
 * @license lucide-react v0.564.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],b=r("circle",g);/**
 * @license lucide-react v0.564.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M13 5h8",key:"a7qcls"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}]],j=r("list-checks",k),N=()=>{const a=m(s=>s.tasks),t=n.useMemo(()=>{const s=a.length,l=a.filter(i=>i.completed).length,o=s-l,d=s===0?0:Math.round(l/s*100);return{total:s,completed:l,active:o,progress:d}},[a]);return e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",children:[e.jsx(c,{label:"Total Tasks",value:t.total,icon:e.jsx(j,{className:"w-5 h-5 text-indigo-500"}),color:"bg-indigo-50 dark:bg-indigo-900/20"}),e.jsx(c,{label:"Active",value:t.active,icon:e.jsx(b,{className:"w-5 h-5 text-amber-500"}),color:"bg-amber-50 dark:bg-amber-900/20"}),e.jsx(c,{label:"Completed",value:t.completed,icon:e.jsx(p,{className:"w-5 h-5 text-emerald-500"}),color:"bg-emerald-50 dark:bg-emerald-900/20"}),e.jsxs("div",{className:"col-span-1 md:col-span-3 mt-2",children:[e.jsxs("div",{className:"flex justify-between text-sm text-slate-500 mb-1",children:[e.jsx("span",{children:"Progress"}),e.jsxs("span",{children:[t.progress,"%"]})]}),e.jsx("div",{className:"h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden",children:e.jsx("div",{className:"h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500 ease-out",style:{width:`${t.progress}%`}})})]})]})},c=({label:a,value:t,icon:s,color:l})=>e.jsxs("div",{className:"bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-slate-500 dark:text-slate-400 font-medium",children:a}),e.jsx("p",{className:"text-2xl font-bold text-slate-800 dark:text-slate-100",children:t})]}),e.jsx("div",{className:x("p-3 rounded-xl",l),children:s})]});export{N as TaskStats};
