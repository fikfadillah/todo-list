/* empty css                                     */
import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CXAT6cRz.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_D4fAMR3o.mjs';
export { renderers } from '../renderers.mjs';

const $$Dashboard = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Dashboard | fikTaskFlow", "description": "Manage your tasks efficiently with fikTaskFlow" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500"> <div class="text-center space-y-2 py-4"> <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"> <span class="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
Hello Guys,
</span>
👋
</h2> <p class="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-lg">
Stay organized, focused, and get things done.
</p> </div> <!-- Stats Section --> <section> ${renderComponent($$result2, "TaskStats", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskStats", "client:component-export": "TaskStats" })} </section> <!-- Main Content --> <div class="grid gap-8"> <!-- Input Section --> <section> ${renderComponent($$result2, "TaskForm", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskForm", "client:component-export": "TaskForm" })} </section> <!-- List Section --> <section class="space-y-6"> <div class="sticky top-20 z-30 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur py-2 -my-2"> ${renderComponent($$result2, "TaskFilter", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskFilter", "client:component-export": "TaskFilter" })} </div> ${renderComponent($$result2, "TaskList", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskList", "client:component-export": "TaskList" })} </section> </div> </div> ` })}`;
}, "D:/Bot/todo-list/src/pages/dashboard.astro", void 0);

const $$file = "D:/Bot/todo-list/src/pages/dashboard.astro";
const $$url = "/dashboard";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Dashboard,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
