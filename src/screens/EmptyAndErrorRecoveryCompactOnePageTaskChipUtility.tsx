// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, Boxes, CircleHelp, CircleUserRound, CloudOff, Inbox, LayoutDashboard, Pencil, Plus, RefreshCw, Search, SearchX, Settings } from "lucide-react";


export type EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId = "search-1" | "notifications-2" | "account-3" | "new-task-4" | "create-first-task-5" | "retry-6" | "clear-filters-7" | "operations-1" | "settings-2" | "editor-3" | "support-4" | "archive-5";

export interface EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function EmptyAndErrorRecoveryCompactOnePageTaskChipUtility({ actions }: EmptyAndErrorRecoveryCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Mobile Only) */}
      <nav className="md:hidden fixed top-0 left-0 w-full z-50 flex justify-between items-center px-layout-margin h-12 bg-surface-container-lowest border-b border-outline-variant">
      <div className="flex items-center gap-space-sm">
      <Boxes  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary text-xl" aria-hidden={true} focusable="false" />
      <span className="font-headline-sm text-headline-sm font-bold text-primary">TaskChip Utility</span>
      </div>
      <div className="flex items-center gap-space-sm">
      <button aria-label="Search" className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors duration-200" type="button" data-action-id="search-1" onClick={actions?.["search-1"]}>
      <Search className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Notifications" className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors duration-200" type="button" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="Account" className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors duration-200" type="button" data-action-id="account-3" onClick={actions?.["account-3"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </nav>
      {/* SideNavBar (Desktop Only) */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-sidebar-width flex-col p-space-md z-40 bg-surface-container-low border-r border-outline-variant">
      {/* Brand / Header */}
      <div className="flex items-center gap-space-md mb-8 px-space-xs">
      <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
      <LayoutDashboard  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary">TaskChip</h1>
      <p className="font-label-xs text-label-xs text-on-surface-variant uppercase tracking-wider">Management Suite</p>
      </div>
      </div>
      {/* Main Navigation */}
      <nav className="flex-1 flex flex-col gap-space-xs font-label-md text-label-md">
      <a className="flex items-center gap-space-sm bg-secondary-container text-on-secondary-container rounded-xl px-space-sm py-space-xs border-l-2 border-primary transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                      Operations
                  </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-2" onClick={(event) => { event.preventDefault(); actions?.["settings-2"]?.(); }}>
      <Settings className="text-[18px]" aria-hidden={true} focusable="false" />
                      Settings
                  </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out" href="#" data-action-id="editor-3" onClick={(event) => { event.preventDefault(); actions?.["editor-3"]?.(); }}>
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
                      Editor
                  </a>
      </nav>
      {/* Footer Navigation */}
      <div className="mt-auto flex flex-col gap-space-xs font-label-md text-label-md pt-space-md border-t border-outline-variant">
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out" href="#" data-action-id="support-4" onClick={(event) => { event.preventDefault(); actions?.["support-4"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                      Support
                  </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out" href="#" data-action-id="archive-5" onClick={(event) => { event.preventDefault(); actions?.["archive-5"]?.(); }}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                      Archive
                  </a>
      </div>
      </aside>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-sidebar-width pt-12 md:pt-0 p-layout-margin min-h-screen flex flex-col gap-space-lg">
      {/* Header */}
      <header className="flex justify-between items-center pb-space-sm border-b border-outline-variant">
      <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">Operations Overview</h2>
      <button className="hidden md:flex h-8 bg-primary text-on-primary px-space-md items-center justify-center rounded-lg font-label-md text-label-md hover:bg-primary-fixed-variant transition-colors shadow-sm" type="button" data-action-id="new-task-4" onClick={actions?.["new-task-4"]}>
      <Plus className="text-[16px] mr-1" aria-hidden={true} focusable="false" />
                       New Task
                   </button>
      </header>
      {/* Bento Grid for States (Demonstrating different recovery scenarios) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter h-full pb-10">
      {/* State 1: Empty List */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-lg flex flex-col items-center justify-center text-center h-[400px]">
      <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-space-md text-primary">
      <Inbox  style={{fontVariationSettings: "'wght' 300"}} className="text-4xl" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">No tasks yet</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg max-w-[200px]">
                          Your workspace is clear. Start by creating a task to track your operations.
                      </p>
      <button className="h-8 bg-primary text-on-primary px-space-md items-center justify-center rounded-lg font-label-md text-label-md hover:bg-primary-fixed-variant transition-colors shadow-sm flex" type="button" data-action-id="create-first-task-5" onClick={actions?.["create-first-task-5"]}>
                          Create First Task
                      </button>
      </div>
      {/* State 2: Error State */}
      <div className="bg-error-container border border-error/20 rounded-xl p-space-lg flex flex-col items-center justify-center text-center h-[400px]">
      <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mb-space-md text-error">
      <CloudOff  style={{fontVariationSettings: "'wght' 300"}} className="text-4xl" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-error-container mb-2">Failed to load tasks</h3>
      <p className="font-body-sm text-body-sm text-on-error-container/80 mb-space-lg max-w-[240px]">
                          We couldn't connect to the server. Please check your connection and try again.
                          <br /><span className="text-[10px] opacity-70 mt-2 block font-mono">ERR_CONN_TIMEOUT_504</span>
      </p>
      <button className="h-8 bg-error text-on-error px-space-md items-center justify-center rounded-lg font-label-md text-label-md hover:bg-error/90 transition-colors shadow-sm flex" type="button" data-action-id="retry-6" onClick={actions?.["retry-6"]}>
      <RefreshCw className="text-[16px] mr-1" aria-hidden={true} focusable="false" />
                          Retry
                      </button>
      </div>
      {/* State 3: No Search Results */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-lg flex flex-col items-center justify-center text-center h-[400px]">
      <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-space-md text-secondary">
      <SearchX  style={{fontVariationSettings: "'wght' 300"}} className="text-4xl" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">No matches for 'XYZ'</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg max-w-[200px]">
                          We couldn't find any tasks matching your current search criteria or active filters.
                      </p>
      <button className="h-8 border border-outline text-on-surface px-space-md items-center justify-center rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors flex" type="button" data-action-id="clear-filters-7" onClick={actions?.["clear-filters-7"]}>
                          Clear Filters
                      </button>
      </div>
      </div>
      </main>
    </>
  );
}
