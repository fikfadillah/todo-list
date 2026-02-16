/* empty css                                     */
import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CXAT6cRz.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_VfbeLWsb.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { createContext, useState } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 } from 'uuid';
import 'react-dom';
import '@dnd-kit/accessibility';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Plus, X, AlertCircle, Calendar, Tag } from 'lucide-react';
export { renderers } from '../renderers.mjs';

var Action;

(function (Action) {
  Action["DragStart"] = "dragStart";
  Action["DragMove"] = "dragMove";
  Action["DragEnd"] = "dragEnd";
  Action["DragCancel"] = "dragCancel";
  Action["DragOver"] = "dragOver";
  Action["RegisterDroppable"] = "registerDroppable";
  Action["SetDroppableDisabled"] = "setDroppableDisabled";
  Action["UnregisterDroppable"] = "unregisterDroppable";
})(Action || (Action = {}));

const defaultCoordinates = /*#__PURE__*/Object.freeze({
  x: 0,
  y: 0
});

var Direction;

(function (Direction) {
  Direction[Direction["Forward"] = 1] = "Forward";
  Direction[Direction["Backward"] = -1] = "Backward";
})(Direction || (Direction = {}));

var EventName;

(function (EventName) {
  EventName["Click"] = "click";
  EventName["DragStart"] = "dragstart";
  EventName["Keydown"] = "keydown";
  EventName["ContextMenu"] = "contextmenu";
  EventName["Resize"] = "resize";
  EventName["SelectionChange"] = "selectionchange";
  EventName["VisibilityChange"] = "visibilitychange";
})(EventName || (EventName = {}));

var KeyboardCode;

(function (KeyboardCode) {
  KeyboardCode["Space"] = "Space";
  KeyboardCode["Down"] = "ArrowDown";
  KeyboardCode["Right"] = "ArrowRight";
  KeyboardCode["Left"] = "ArrowLeft";
  KeyboardCode["Up"] = "ArrowUp";
  KeyboardCode["Esc"] = "Escape";
  KeyboardCode["Enter"] = "Enter";
  KeyboardCode["Tab"] = "Tab";
})(KeyboardCode || (KeyboardCode = {}));

({
  start: [KeyboardCode.Space, KeyboardCode.Enter],
  cancel: [KeyboardCode.Esc],
  end: [KeyboardCode.Space, KeyboardCode.Enter, KeyboardCode.Tab]
});
var MouseButton;

(function (MouseButton) {
  MouseButton[MouseButton["RightClick"] = 2] = "RightClick";
})(MouseButton || (MouseButton = {}));

var AutoScrollActivator;

(function (AutoScrollActivator) {
  AutoScrollActivator[AutoScrollActivator["Pointer"] = 0] = "Pointer";
  AutoScrollActivator[AutoScrollActivator["DraggableRect"] = 1] = "DraggableRect";
})(AutoScrollActivator || (AutoScrollActivator = {}));

var TraversalOrder;

(function (TraversalOrder) {
  TraversalOrder[TraversalOrder["TreeOrder"] = 0] = "TreeOrder";
  TraversalOrder[TraversalOrder["ReversedTreeOrder"] = 1] = "ReversedTreeOrder";
})(TraversalOrder || (TraversalOrder = {}));
({
  x: {
    [Direction.Backward]: false,
    [Direction.Forward]: false
  },
  y: {
    [Direction.Backward]: false,
    [Direction.Forward]: false
  }
});

var MeasuringStrategy;

(function (MeasuringStrategy) {
  MeasuringStrategy[MeasuringStrategy["Always"] = 0] = "Always";
  MeasuringStrategy[MeasuringStrategy["BeforeDragging"] = 1] = "BeforeDragging";
  MeasuringStrategy[MeasuringStrategy["WhileDragging"] = 2] = "WhileDragging";
})(MeasuringStrategy || (MeasuringStrategy = {}));

var MeasuringFrequency;

(function (MeasuringFrequency) {
  MeasuringFrequency["Optimized"] = "optimized";
})(MeasuringFrequency || (MeasuringFrequency = {}));
({
  droppable: {
    strategy: MeasuringStrategy.WhileDragging,
    frequency: MeasuringFrequency.Optimized
  }});

/*#__PURE__*/createContext({ ...defaultCoordinates,
  scaleX: 1,
  scaleY: 1
});
var Status;

(function (Status) {
  Status[Status["Uninitialized"] = 0] = "Uninitialized";
  Status[Status["Initializing"] = 1] = "Initializing";
  Status[Status["Initialized"] = 2] = "Initialized";
})(Status || (Status = {}));

/**
 * Move an array item to a different position. Returns a new array with the item moved to the new position.
 */
function arrayMove(array, from, to) {
  const newArray = array.slice();
  newArray.splice(to < 0 ? newArray.length + to : to, 0, newArray.splice(from, 1)[0]);
  return newArray;
}

[KeyboardCode.Down, KeyboardCode.Right, KeyboardCode.Up, KeyboardCode.Left];

const useTaskStore = create()(
  persist(
    (set, get) => ({
      tasks: [],
      filter: "all",
      sort: "createdAt",
      searchQuery: "",
      isDarkMode: false,
      addTask: (title, priority, category, description, dueDate) => {
        const newTask = {
          id: v4(),
          title,
          priority,
          category,
          description,
          dueDate,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
          completed: false
          // order: get().tasks.length, // simple ordering logic, but dnd might need more
        };
        set((state) => ({ tasks: [newTask, ...state.tasks] }));
      },
      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map(
            (task) => task.id === id ? { ...task, ...updates, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : task
          )
        }));
      },
      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id)
        }));
      },
      toggleComplete: (id) => {
        set((state) => ({
          tasks: state.tasks.map(
            (task) => task.id === id ? { ...task, completed: !task.completed, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : task
          )
        }));
      },
      setFilter: (filter) => set({ filter }),
      setSort: (sort) => set({ sort }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      reorderTasks: (activeId, overId) => {
        set((state) => {
          const oldIndex = state.tasks.findIndex((task) => task.id === activeId);
          const newIndex = state.tasks.findIndex((task) => task.id === overId);
          if (oldIndex !== -1 && newIndex !== -1) {
            return { tasks: arrayMove(state.tasks, oldIndex, newIndex) };
          }
          return state;
        });
      },
      getFilteredTasks: () => {
        const { tasks, filter, sort, searchQuery } = get();
        let result = tasks;
        if (filter === "active") {
          result = result.filter((t) => !t.completed);
        } else if (filter === "completed") {
          result = result.filter((t) => t.completed);
        }
        if (searchQuery.trim()) {
          const lowerQuery = searchQuery.toLowerCase();
          result = result.filter(
            (t) => t.title.toLowerCase().includes(lowerQuery) || t.description && t.description.toLowerCase().includes(lowerQuery) || t.category && t.category.toLowerCase().includes(lowerQuery)
          );
        }
        result = [...result].sort((a, b) => {
          if (sort === "dueDate") {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          } else if (sort === "priority") {
            const priorityMap = { high: 3, medium: 2, low: 1 };
            return priorityMap[b.priority] - priorityMap[a.priority];
          } else {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          }
        });
        return result;
      }
    }),
    {
      name: "task-storage",
      storage: createJSONStorage(() => typeof window !== "undefined" ? localStorage : {
        getItem: () => null,
        setItem: () => {
        },
        removeItem: () => {
        }
      }),
      skipHydration: true
      // Important for SSR to avoid hydration mismatch
    }
  )
);

function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function getPriorityColor(priority) {
  switch (priority) {
    case "high":
      return "text-red-700 bg-red-100 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800";
    case "medium":
      return "text-amber-700 bg-amber-100 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800";
    case "low":
      return "text-emerald-700 bg-emerald-100 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800";
    default:
      return "text-slate-700 bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
  }
}

const TaskForm = () => {
  const addTask = useTaskStore((state) => state.addTask);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, priority, category, description, dueDate);
    setTitle("");
    setDescription("");
    setPriority("medium");
    setCategory("");
    setDueDate("");
    setIsOpen(false);
  };
  if (!isOpen) {
    return /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => setIsOpen(true),
        className: "w-full py-3 px-4 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group",
        children: [
          /* @__PURE__ */ jsx(Plus, { className: "w-5 h-5 group-hover:rotate-90 transition-transform" }),
          "Add New Task"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-indigo-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-300", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start mb-4", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold text-slate-800 dark:text-slate-100", children: "New Task" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setIsOpen(false), className: "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200", children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          placeholder: "What needs to be done?",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          className: "w-full px-4 py-2 text-lg font-medium border-b-2 border-slate-100 dark:border-slate-800 focus:border-indigo-500 bg-transparent outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600 transition-colors",
          autoFocus: true
        }
      ) }),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
        "textarea",
        {
          placeholder: "Description (optional)",
          value: description,
          onChange: (e) => setDescription(e.target.value),
          className: "w-full px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 rounded-lg focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 outline-none resize-none",
          rows: 2
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: cn("flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors duration-200", getPriorityColor(priority)), children: [
          /* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: priority,
              onChange: (e) => setPriority(e.target.value),
              className: "bg-transparent text-sm font-semibold outline-none cursor-pointer w-full",
              children: [
                /* @__PURE__ */ jsx("option", { value: "low", className: "text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800", children: "Low Priority" }),
                /* @__PURE__ */ jsx("option", { value: "medium", className: "text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800", children: "Medium Priority" }),
                /* @__PURE__ */ jsx("option", { value: "high", className: "text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800", children: "High Priority" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700 hover:border-indigo-200 transition-colors relative group", children: [
          /* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4 text-slate-400 group-hover:text-indigo-500" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "date",
              value: dueDate,
              onChange: (e) => setDueDate(e.target.value),
              className: "bg-transparent text-sm text-slate-600 dark:text-slate-300 outline-none cursor-pointer w-full"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900/20", children: [
          /* @__PURE__ */ jsx(Tag, { className: "w-4 h-4 text-slate-400" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              placeholder: "Category",
              value: category,
              onChange: (e) => setCategory(e.target.value),
              className: "bg-transparent text-sm text-slate-600 dark:text-slate-300 outline-none w-24 placeholder:text-slate-400",
              list: "category-suggestions"
            }
          ),
          /* @__PURE__ */ jsxs("datalist", { id: "category-suggestions", children: [
            /* @__PURE__ */ jsx("option", { value: "Work" }),
            /* @__PURE__ */ jsx("option", { value: "Personal" }),
            /* @__PURE__ */ jsx("option", { value: "Shopping" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: !title.trim(),
          className: "px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-indigo-200 dark:shadow-none",
          children: "Create Task"
        }
      ) })
    ] })
  ] });
};

const $$Dashboard = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Dashboard | fikTaskFlow", "description": "Manage your tasks efficiently with fikTaskFlow" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500"> <div class="text-center space-y-2 py-4"> <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"> <span class="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
Hello Guys,
</span>
👋
</h2> <p class="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-lg">
Stay organized, focused, and get things done.
</p> </div> <!-- Stats Section --> <section> ${renderComponent($$result2, "TaskStats", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskStats", "client:component-export": "TaskStats" })} </section> <!-- Main Content --> <div class="grid gap-8"> <!-- Input Section --> <section> ${renderComponent($$result2, "TaskForm", TaskForm, { "client:load": true, "client:component-hydration": "load", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskForm", "client:component-export": "TaskForm" })} </section> <!-- List Section --> <section class="space-y-6"> <div class="sticky top-20 z-30 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur py-2 -my-2"> ${renderComponent($$result2, "TaskFilter", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskFilter", "client:component-export": "TaskFilter" })} </div> ${renderComponent($$result2, "TaskList", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "D:/Bot/todo-list/src/components/task/TaskList", "client:component-export": "TaskList" })} </section> </div> </div> ` })}`;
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
