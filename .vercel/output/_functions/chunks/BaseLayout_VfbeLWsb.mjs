import { e as createComponent, r as renderTemplate, l as renderSlot, k as renderComponent, n as renderHead, g as addAttribute, h as createAstro } from './astro/server_CXAT6cRz.mjs';
import 'piccolore';
/* empty css                             */
import { jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, []);
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", newTheme);
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      onClick: toggleTheme,
      className: "p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800",
      "aria-label": "Toggle theme",
      children: theme === "light" ? /* @__PURE__ */ jsx(Moon, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Sun, { className: "w-5 h-5" })
    }
  );
};

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title,
    description = "A modern, production-ready To-Do List application."
  } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="en" class="scroll-smooth"> <head><meta charset="UTF-8"><meta name="description"', '><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"', "><title>", '</title><!-- Dark mode script to prevent flash --><script>\n      const getThemePreference = () => {\n        if (\n          typeof localStorage !== "undefined" &&\n          localStorage.getItem("theme")\n        ) {\n          return localStorage.getItem("theme");\n        }\n        return window.matchMedia("(prefers-color-scheme: dark)").matches\n          ? "dark"\n          : "light";\n      };\n\n      const theme = getThemePreference();\n      if (theme === "dark") {\n        document.documentElement.classList.add("dark");\n      } else {\n        document.documentElement.classList.remove("dark");\n      }\n\n      window.localStorage.setItem("theme", theme);\n    <\/script>', '</head> <body class="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen antialiased transition-colors duration-300"> <div class="relative flex min-h-screen flex-col"> <header class="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60"> <div class="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8"> <div class="flex items-center gap-2"> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-indigo-600 dark:text-indigo-400"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> <span class="text-lg font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">\nfikTaskFlow\n</span> </div> <div class="flex items-center gap-4"> ', ' <a href="https://github.com/yourusername/taskflow" target="_blank" rel="noreferrer" class="text-sm font-medium hover:text-indigo-600 transition-colors">\nGitHub\n</a> </div> </div> </header> <main class="flex-1 container mx-auto px-4 py-8 sm:px-8 max-w-5xl"> ', ' </main> <footer class="border-t border-slate-200 dark:border-slate-800 py-8"> <div class="container mx-auto px-4 text-center text-sm text-slate-500 dark:text-slate-400"> <p>\n\xA9 ', " fikTaskFlow. Powered by M Taufik Fadillah\n            \u270D\uFE0F\n</p> </div> </footer> </div> </body></html>"])), addAttribute(description, "content"), addAttribute(Astro2.generator, "content"), title, renderHead(), renderComponent($$result, "ThemeToggle", ThemeToggle, { "client:load": true, "client:component-hydration": "load", "client:component-path": "D:/Bot/todo-list/src/components/ThemeToggle", "client:component-export": "ThemeToggle" }), renderSlot($$result, $$slots["default"]), (/* @__PURE__ */ new Date()).getFullYear());
}, "D:/Bot/todo-list/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
