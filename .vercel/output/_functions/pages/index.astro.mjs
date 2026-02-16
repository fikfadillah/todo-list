/* empty css                                     */
import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead } from '../chunks/astro/server_CXAT6cRz.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_VfbeLWsb.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import 'react';
import { ArrowRight, Zap, Layout, Shield } from 'lucide-react';
export { renderers } from '../renderers.mjs';

const FeatureCard = ({ title, desc, icon: Icon }) => {
  return /* @__PURE__ */ jsxs("div", { className: "p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 group h-full", children: [
    /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ jsx(Icon, { className: "w-6 h-6" }) }),
    /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-slate-900 dark:text-white mb-3", children: title }),
    /* @__PURE__ */ jsx("p", { className: "text-slate-500 dark:text-slate-400 leading-relaxed", children: desc })
  ] });
};

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "fikTaskFlow - Modern Task Management for Professionals" }, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<section class="relative pt-20 pb-32 overflow-hidden"> <div class="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-white dark:from-slate-900/50 dark:to-slate-950 pointer-events-none -z-10"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center"> <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500"> <span class="relative flex h-2 w-2"> <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span> </span>
v1.0 is now live
</div> <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
Master Your Day <br> <span class="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
One Task at a Time
</span> </h1> <p class="max-w-2xl text-xl text-slate-600 dark:text-slate-400 mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
Experience a new standard in task management. Combining
				beautiful design with powerful features to help you ship faster.
</p> <div class="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300"> <a href="/dashboard" class="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all group">
Get Started for Free
${renderComponent($$result2, "ArrowRight", ArrowRight, { "className": "ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" })} </a> <a href="#features" class="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-full shadow-sm hover:shadow-md transition-all">
View Features
</a> </div>  <div class="mt-20 relative px-4 w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500"> <div class="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-20 -z-10"></div> <div class="bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-700 overflow-hidden ring-1 ring-slate-800/50"> <div class="bg-slate-950 rounded-xl overflow-hidden aspect-[16/9] relative group cursor-default"> <div class="absolute inset-0 flex items-center justify-center text-slate-700 group-hover:text-slate-600 transition-colors"> <span class="text-sm font-mono">[Interactive Dashboard Preview]</span> </div> <div class="grid grid-cols-12 gap-4 p-8 h-full opacity-40 group-hover:opacity-50 transition-opacity"> <div class="col-span-3 bg-slate-800/50 rounded-lg h-full border border-slate-800"></div> <div class="col-span-9 bg-slate-800/50 rounded-lg h-full flex flex-col gap-4 border border-slate-800 p-4"> <div class="h-24 bg-slate-700/50 rounded-lg w-full"></div> <div class="h-10 bg-slate-700/50 rounded-lg w-full"></div> <div class="h-10 bg-slate-700/50 rounded-lg w-full"></div> <div class="h-10 bg-slate-700/50 rounded-lg w-full"></div> </div> </div> </div> </div> </div> </div> </section> <section id="features" class="py-24 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800"> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> <div class="text-center mb-16 space-y-4"> <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
Everything needed for modern productivity
</h2> <p class="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
Built with cutting-edge technology for speed, reliability,
					and a delightful user experience.
</p> </div> <div class="grid md:grid-cols-3 gap-8"> ${renderComponent($$result2, "FeatureCard", FeatureCard, { "title": "Lightning Fast", "desc": "Optimized for speed with Astro Island Architecture and minimal hydration.", "icon": Zap })} ${renderComponent($$result2, "FeatureCard", FeatureCard, { "title": "Intuitive Design", "desc": "Clean, distraction-free interface that helps you focus on what matters most.", "icon": Layout })} ${renderComponent($$result2, "FeatureCard", FeatureCard, { "title": "Secure & Private", "desc": "Your data stays local with advanced persistence strategies. No cloud servers required.", "icon": Shield })} </div> </div> </section> ` })}`;
}, "D:/Bot/todo-list/src/pages/index.astro", void 0);

const $$file = "D:/Bot/todo-list/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
