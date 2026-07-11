// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeCheck, BadgeHelp, Bell, CheckCircle2, CircleHelp, CircleUserRound, Database, Download, ListFilter, Pencil, Plus, Search, Settings, SlidersHorizontal, Trash2 } from "lucide-react";


export type SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId = "notifications-1" | "account-2" | "delete-3" | "delete-4" | "add-new-filter-5" | "export-6" | "import-7" | "clear-local-cache-8" | "cancel-9" | "save-preferences-10" | "operations-1" | "settings-2" | "editor-3" | "support-4" | "archive-5" | "operations-6" | "settings-7" | "editor-8";

export interface SettingsAndPreferencesCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<SettingsAndPreferencesCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function SettingsAndPreferencesCompactOnePageTaskChipUtility({ actions }: SettingsAndPreferencesCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col bg-surface-container-low border-r border-outline-variant w-sidebar-width h-full p-space-md z-40 fixed left-0 top-0 transition-colors duration-150 ease-in-out">
      <div className="flex items-center gap-space-sm mb-space-lg px-space-sm">
      <BadgeCheck className="text-primary text-2xl fill-icon" aria-hidden={true} focusable="false" />
      <div>
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary">TaskChip</h1>
      <p className="font-label-xs text-label-xs text-on-surface-variant uppercase">Management Suite</p>
      </div>
      </div>
      <nav className="flex-1 flex flex-col gap-space-xs font-label-md text-label-md">
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <BadgeHelp className="text-xl" aria-hidden={true} focusable="false" />
                      Operations
                  </a>
      <a className="flex items-center gap-space-sm bg-secondary-container text-on-secondary-container rounded-xl px-space-sm py-space-xs border-l-2 border-primary transition-colors duration-150" href="#" data-action-id="settings-2" onClick={(event) => { event.preventDefault(); actions?.["settings-2"]?.(); }}>
      <Settings className="text-xl fill-icon" aria-hidden={true} focusable="false" />
                      Settings
                  </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150" href="#" data-action-id="editor-3" onClick={(event) => { event.preventDefault(); actions?.["editor-3"]?.(); }}>
      <Pencil className="text-xl" aria-hidden={true} focusable="false" />
                      Editor
                  </a>
      </nav>
      <div className="mt-auto flex flex-col gap-space-xs border-t border-outline-variant pt-space-md font-label-md text-label-md">
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150" href="#" data-action-id="support-4" onClick={(event) => { event.preventDefault(); actions?.["support-4"]?.(); }}>
      <CircleHelp className="text-xl" aria-hidden={true} focusable="false" />
                      Support
                  </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150" href="#" data-action-id="archive-5" onClick={(event) => { event.preventDefault(); actions?.["archive-5"]?.(); }}>
      <BadgeHelp className="text-xl" aria-hidden={true} focusable="false" />
                      Archive
                  </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full md:ml-sidebar-width">
      {/* Top App Bar (Mobile & Desktop) */}
      <header className="bg-surface-container-lowest border-b border-outline-variant h-12 flex justify-between items-center px-layout-margin shrink-0 w-full z-30">
      <div className="flex items-center gap-space-md md:hidden">
      <BadgeCheck className="text-primary text-xl fill-icon" aria-hidden={true} focusable="false" />
      <span className="font-headline-sm text-headline-sm font-bold text-primary">TaskChip</span>
      </div>
      <div className="hidden md:flex flex-1 max-w-md items-center bg-surface-container-low rounded-full px-3 py-1.5 border border-outline-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
      <Search className="text-on-surface-variant text-sm mr-2" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none p-0 text-body-sm text-on-surface w-full focus:ring-0 placeholder:text-on-surface-variant" placeholder="Search settings..." type="text" />
      </div>
      <div className="flex items-center gap-space-sm ml-auto">
      <button aria-label="Notifications" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant transition-colors" type="button" data-action-id="notifications-1" onClick={actions?.["notifications-1"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Account" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant transition-colors" type="button" data-action-id="account-2" onClick={actions?.["account-2"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Settings Canvas */}
      <div className="flex-1 overflow-y-auto p-layout-margin md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
      <div>
      <h2 className="font-headline-sm text-headline-sm text-on-background">Settings &amp; Preferences</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Manage your workspace configuration and data.</p>
      </div>
      </div>
      {/* Bento Grid Layout for Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Preferences Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-md shadow-sm">
      <div className="flex items-center gap-space-sm mb-4 border-b border-outline-variant pb-2">
      <SlidersHorizontal className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-label-md text-on-surface">General Preferences</h3>
      </div>
      <div className="space-y-4">
      {/* Density Toggle */}
      <div className="flex items-center justify-between">
      <div>
      <label className="font-body-sm text-body-sm text-on-surface block">UI Density</label>
      <span className="font-label-xs text-label-xs text-on-surface-variant">Compact mode saves screen space.</span>
      </div>
      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
      <input defaultChecked={true} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-primary bg-primary right-0" id="density-toggle" name="toggle" style={{top: "2px", right: "2px"}} type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-primary-container cursor-pointer" htmlFor="density-toggle"></label>
      </div>
      </div>
      {/* Landing View */}
      <div>
      <label className="font-body-sm text-body-sm text-on-surface block mb-1">Default Landing View</label>
      <select className="w-full bg-surface-container-low border border-outline-variant text-body-sm rounded-lg p-2 focus:ring-1 focus:ring-primary focus:border-primary">
      <option>Active Tasks</option>
      <option>All Tasks</option>
      <option>Starred</option>
      </select>
      </div>
      {/* Notifications */}
      <div className="flex items-center justify-between">
      <div>
      <label className="font-body-sm text-body-sm text-on-surface block">Desktop Notifications</label>
      </div>
      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
      <input className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-outline-variant bg-surface-container-highest right-5" id="notif-toggle" name="toggle" style={{top: "2px"}} type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-high cursor-pointer border border-outline-variant" htmlFor="notif-toggle"></label>
      </div>
      </div>
      </div>
      </section>
      {/* Saved Filters Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-md shadow-sm">
      <div className="flex items-center gap-space-sm mb-4 border-b border-outline-variant pb-2">
      <ListFilter className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-label-md text-on-surface">Saved Filters</h3>
      </div>
      <div className="space-y-2">
      <div className="flex items-center justify-between p-2 hover:bg-surface-container-low rounded-lg transition-colors border border-transparent hover:border-outline-variant">
      <span className="font-body-sm text-body-sm text-on-surface">High Priority Bugs</span>
      <button className="text-on-surface-variant hover:text-error transition-colors" type="button" aria-label="Delete" data-action-id="delete-3" onClick={actions?.["delete-3"]}>
      <Trash2 className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="flex items-center justify-between p-2 hover:bg-surface-container-low rounded-lg transition-colors border border-transparent hover:border-outline-variant">
      <span className="font-body-sm text-body-sm text-on-surface">Q3 Roadmap</span>
      <button className="text-on-surface-variant hover:text-error transition-colors" type="button" aria-label="Delete" data-action-id="delete-4" onClick={actions?.["delete-4"]}>
      <Trash2 className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <button className="w-full mt-2 py-1.5 border border-dashed border-outline text-on-surface-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1" type="button" data-action-id="add-new-filter-5" onClick={actions?.["add-new-filter-5"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                                      Add New Filter
                                  </button>
      </div>
      </section>
      {/* Data Management Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-md shadow-sm md:col-span-2">
      <div className="flex items-center gap-space-sm mb-4 border-b border-outline-variant pb-2">
      <Database className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-label-md text-on-surface">Data Management</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="p-3 border border-outline-variant rounded-lg bg-surface-container-low flex flex-col justify-between">
      <div>
      <span className="font-label-md text-label-md text-on-surface block mb-1">Export/Import</span>
      <span className="font-label-xs text-label-xs text-on-surface-variant block mb-3">Backup or migrate your workspace configuration via JSON.</span>
      </div>
      <div className="flex gap-2">
      <button className="flex-1 bg-surface-container-highest hover:bg-surface-variant text-on-surface font-label-md text-label-md py-1.5 px-3 rounded border border-outline-variant transition-colors flex items-center justify-center gap-1 h-8" type="button" data-action-id="export-6" onClick={actions?.["export-6"]}>
      <Download className="text-[16px]" aria-hidden={true} focusable="false" />
                                              Export
                                          </button>
      <button className="flex-1 bg-surface-container-highest hover:bg-surface-variant text-on-surface font-label-md text-label-md py-1.5 px-3 rounded border border-outline-variant transition-colors flex items-center justify-center gap-1 h-8" type="button" data-action-id="import-7" onClick={actions?.["import-7"]}>
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
                                              Import
                                          </button>
      </div>
      </div>
      <div className="p-3 border border-error-container rounded-lg bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-error-container/20 to-transparent flex flex-col justify-between">
      <div>
      <span className="font-label-md text-label-md text-error block mb-1">Reset Controls</span>
      <span className="font-label-xs text-label-xs text-on-surface-variant block mb-3">Clear local storage and application cache. This action cannot be undone.</span>
      </div>
      <button className="w-full bg-transparent hover:bg-error-container text-error font-label-md text-label-md py-1.5 px-3 rounded border border-error transition-colors h-8" type="button" data-action-id="clear-local-cache-8" onClick={actions?.["clear-local-cache-8"]}>
                                          Clear Local Cache
                                      </button>
      </div>
      </div>
      </section>
      </div>
      {/* Save Action Row */}
      <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant mt-6">
      <button className="h-8 px-4 font-label-md text-label-md text-on-surface border border-outline-variant rounded hover:bg-surface-container-low transition-colors" type="button" data-action-id="cancel-9" onClick={actions?.["cancel-9"]}>
                              Cancel
                          </button>
      <button className="h-8 px-4 font-label-md text-label-md text-on-primary bg-primary rounded hover:bg-on-primary-fixed-variant transition-colors shadow-sm" id="saveBtn" type="button" data-action-id="save-preferences-10" onClick={actions?.["save-preferences-10"]}>
                              Save Preferences
                          </button>
      </div>
      </div>
      </div>
      </main>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center h-16 z-40 pb-safe">
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant transition-colors" href="#" data-action-id="operations-6" onClick={(event) => { event.preventDefault(); actions?.["operations-6"]?.(); }}>
      <BadgeHelp className="text-2xl mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-xs text-[10px]">Operations</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-primary transition-colors" href="#" data-action-id="settings-7" onClick={(event) => { event.preventDefault(); actions?.["settings-7"]?.(); }}>
      <div className="bg-secondary-container px-4 py-0.5 rounded-full mb-1">
      <Settings className="text-2xl fill-icon" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-label-xs text-[10px] font-bold">Settings</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant transition-colors" href="#" data-action-id="editor-8" onClick={(event) => { event.preventDefault(); actions?.["editor-8"]?.(); }}>
      <Pencil className="text-2xl mb-1" aria-hidden={true} focusable="false" />
      <span className="font-label-xs text-[10px]">Editor</span>
      </a>
      </nav>
      {/* Toast Notification (Hidden by default) */}
      <div className="fixed bottom-20 md:bottom-6 right-6 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded shadow-lg transform translate-y-10 opacity-0 transition-colors duration-300 flex items-center gap-2 z-50 pointer-events-none" id="toast">
      <CheckCircle2 className="text-primary-fixed text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-body-sm">Settings saved successfully.</span>
      </div>
      
    </>
  );
}
