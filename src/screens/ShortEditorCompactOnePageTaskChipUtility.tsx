// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Editor - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeCheck, BadgeHelp, Bell, ChevronDown, CircleAlert, CircleHelp, CircleUserRound, Menu, Pencil, Plus, Search, Settings } from "lucide-react";


export type ShortEditorCompactOnePageTaskChipUtilityActionId = "menu-1" | "new-task-2" | "notifications-3" | "account-circle-4" | "cancel-5" | "save-changes-6" | "operations-1" | "settings-2" | "editor-3" | "support-4" | "archive-5";

export interface ShortEditorCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortEditorCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortEditorCompactOnePageTaskChipUtility({ actions }: ShortEditorCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (JSON Anchor) */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-layout-margin h-12 bg-surface-container-lowest border-b border-outline-variant flat no shadows transition-colors duration-200">
      <div className="flex items-center gap-space-md">
      {/* Mobile Menu Trigger (Visible only on mobile) */}
      <button className="md:hidden text-on-surface-variant hover:bg-surface-container-low p-1 rounded transition-colors" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <div className="font-headline-sm text-headline-sm font-bold text-primary flex items-center gap-2">
      <BadgeCheck  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                      TaskChip Utility
                  </div>
      {/* Search Bar (on_left) */}
      <div className="hidden md:flex items-center ml-space-lg bg-surface-container-low rounded-lg border border-outline-variant px-space-sm h-8 w-64 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-colors">
      <Search className="text-on-surface-variant text-[16px] mr-2" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none outline-none font-body-sm text-body-sm text-on-background w-full placeholder-on-surface-variant/70 p-0 focus:ring-0" placeholder="Search tasks..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-space-sm">
      <button className="h-8 px-space-md bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2" type="button" data-action-id="new-task-2" onClick={actions?.["new-task-2"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                      New Task
                  </button>
      <div className="h-6 w-px bg-outline-variant mx-1"></div>
      <button className="text-on-surface-variant hover:bg-surface-container-low p-1.5 rounded-full transition-colors relative" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
      </button>
      <button className="text-on-surface-variant hover:bg-surface-container-low p-1.5 rounded-full transition-colors" type="button" aria-label="Account Circle" data-action-id="account-circle-4" onClick={actions?.["account-circle-4"]}>
      <CircleUserRound  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      <div className="flex h-screen pt-12">
      {/* SideNavBar (JSON Anchor) - Hidden on mobile, fixed on desktop */}
      <aside className="hidden md:flex flex-col fixed left-0 top-12 h-[calc(100vh-48px)] w-sidebar-width p-space-md z-40 bg-surface-container-low border-r border-outline-variant flat no shadows transition-colors duration-150 ease-in-out">
      {/* Header section removed as TopNavBar handles brand, but keeping spacing context */}
      <div className="mb-space-lg px-space-sm flex items-center gap-3">
      <img className="w-8 h-8 rounded border border-outline-variant object-cover" data-alt="A small, professional 32x32 user avatar showing a clean workspace setup with a modern monitor, warm desk lamp, and a plant, minimalist aesthetic, light mode coloring." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc2CzJA1mkDQ9ZDBEmEkx8Aybmn3sm7jdRvIRETn-KJDBgMycZjcjdzMFYeZlGQalr4UNZxwVifjz0TawkSo0VRMHZPtmd3e_FFtQIl3tzEKkdugGJcXeiviF5uXqgQtEo8RIhGeN6FyzHc7bAM6ZNfm5-I3BkNvkzTlulTMkkqcMt0HRqKxteqtayfrIfYzW-X0Z-x6f8ujgy3D_iG-NWfoRhnHfwJA_i2ZXsLzGiQ3JiFi78j6j1f5zSFMZExBJH2osGWinjNIQ" />
      <div>
      <div className="font-headline-sm text-headline-sm font-bold text-primary">Workspace</div>
      <div className="font-label-xs text-label-xs text-on-surface-variant uppercase tracking-wider">Management Suite</div>
      </div>
      </div>
      {/* Primary Nav */}
      <nav className="flex flex-col gap-1 flex-1">
      {/* Inactive Tab */}
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs font-label-md text-label-md transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
                          Operations
                      </a>
      {/* Inactive Tab */}
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs font-label-md text-label-md transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-2" onClick={(event) => { event.preventDefault(); actions?.["settings-2"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
                          Settings
                      </a>
      {/* Active Tab (Editor Context) */}
      <a className="flex items-center gap-space-sm bg-secondary-container text-on-secondary-container rounded-xl px-space-sm py-space-xs border-l-2 border-primary font-label-md text-label-md transition-colors duration-150 ease-in-out" href="#" data-action-id="editor-3" onClick={(event) => { event.preventDefault(); actions?.["editor-3"]?.(); }}>
      <Pencil  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
                          Editor
                      </a>
      </nav>
      {/* Footer Nav */}
      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant pt-space-sm">
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs font-label-md text-label-md transition-colors duration-150 ease-in-out" href="#" data-action-id="support-4" onClick={(event) => { event.preventDefault(); actions?.["support-4"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
                          Support
                      </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs font-label-md text-label-md transition-colors duration-150 ease-in-out" href="#" data-action-id="archive-5" onClick={(event) => { event.preventDefault(); actions?.["archive-5"]?.(); }}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
                          Archive
                      </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 md:ml-[240px] flex items-center justify-center p-layout-margin overflow-y-auto bg-surface-container relative">
      {/* Compact One Page Task Chip Utility (The Editor Modal/Card) */}
      <section className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-xl p-space-lg flex flex-col relative shadow-[0_2px_8px_-2px_rgba(5,26,62,0.08)]">
      {/* Unsaved State Feedback Indicator */}
      <div className="absolute top-space-md right-space-md flex items-center gap-1.5 bg-tertiary-container/10 text-tertiary border border-tertiary/20 px-2.5 py-1 rounded-full font-label-xs text-label-xs transition-opacity duration-300">
      <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-pulse"></span>
                          Unsaved changes
                      </div>
      <div className="flex items-center gap-3 mb-space-lg">
      <div className="w-8 h-8 rounded bg-primary-container text-primary flex items-center justify-center">
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="font-headline-sm text-headline-sm text-on-background">Edit Task Chip</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Update details and tracking status.</p>
      </div>
      </div>
      {/* Form */}
      <form className="flex flex-col gap-space-md">
      {/* Task Title (Required, showing Error State) */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-background flex justify-between" htmlFor="task-title">
      <span>Task Title <span className="text-error">*</span></span>
      </label>
      <div className="relative">
      <input className="w-full dense-input px-space-sm border border-error bg-error-container/10 rounded focus:outline-none focus:ring-2 focus:ring-error/20 focus:border-error font-body-md text-body-md text-on-background transition-shadow" id="task-title" placeholder="e.g., Q3 Infrastructure Audit" type="text" defaultValue="" />
      <CircleAlert className="text-error absolute right-2 top-1.5 text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-label-xs text-label-xs text-error flex items-center gap-1 mt-0.5">
                                  Title cannot be empty.
                              </span>
      </div>
      {/* Description */}
      <div className="flex flex-col gap-1.5 mt-space-xs">
      <label className="font-label-md text-label-md text-on-background" htmlFor="task-desc">Description</label>
      <textarea className="w-full p-space-sm border border-outline-variant rounded focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-body-sm text-body-sm text-on-background resize-none h-24 bg-surface-bright transition-shadow" id="task-desc" placeholder="Add functional details or acceptance criteria..."></textarea>
      </div>
      {/* Layout: Two Columns for tighter density */}
      <div className="grid grid-cols-2 gap-space-md mt-space-xs">
      {/* Status Dropdown */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-background" htmlFor="task-status">Status</label>
      <div className="relative">
      <select className="w-full dense-input pl-space-sm pr-8 border border-outline-variant rounded focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-body-md text-body-md text-on-background bg-surface-bright appearance-none transition-shadow cursor-pointer" id="task-status">
      <option selected={true} value="active">Active</option>
      <option value="done">Done</option>
      <option value="archive">Archive</option>
      </select>
      <ChevronDown className="absolute right-2 top-2 text-on-surface-variant pointer-events-none text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      {/* Priority Selection (Segmented Control style for high density) */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-background">Priority</label>
      <div className="flex h-[32px] rounded border border-outline-variant overflow-hidden bg-surface-bright">
      <label className="flex-1 flex items-center justify-center border-r border-outline-variant cursor-pointer hover:bg-surface-container-low transition-colors">
      <input className="sr-only peer" name="priority" type="radio" defaultValue="high" />
      <span className="font-label-xs text-label-xs text-on-surface-variant peer-checked:text-tertiary peer-checked:font-bold">High</span>
      </label>
      <label className="flex-1 flex items-center justify-center border-r border-outline-variant cursor-pointer hover:bg-surface-container-low transition-colors bg-secondary-container/30">
      <input defaultChecked={true} className="sr-only peer" name="priority" type="radio" defaultValue="med" />
      <span className="font-label-xs text-label-xs text-on-background font-bold">Med</span>
      </label>
      <label className="flex-1 flex items-center justify-center cursor-pointer hover:bg-surface-container-low transition-colors">
      <input className="sr-only peer" name="priority" type="radio" defaultValue="low" />
      <span className="font-label-xs text-label-xs text-on-surface-variant peer-checked:text-secondary peer-checked:font-bold">Low</span>
      </label>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="flex justify-end gap-space-sm mt-space-lg pt-space-md border-t border-outline-variant/50">
      <button className="dense-input px-space-md rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-high transition-colors" type="button" data-action-id="cancel-5" onClick={actions?.["cancel-5"]}>
                                  Cancel
                              </button>
      <button className="dense-input px-space-md bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed" type="button" data-action-id="save-changes-6" onClick={actions?.["save-changes-6"]}>
                                  Save Changes
                              </button>
      </div>
      </form>
      </section>
      </main>
      </div>
    </>
  );
}
