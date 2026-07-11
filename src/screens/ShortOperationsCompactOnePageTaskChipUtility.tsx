// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Short Operations - Compact One Page Task Chip Utility
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, Bolt, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, CircleUserRound, Pencil, Plus, Search, Settings, TriangleAlert, X } from "lucide-react";


export type ShortOperationsCompactOnePageTaskChipUtilityActionId = "new-task-1" | "notifications-2" | "account-circle-3" | "active-4" | "done-5" | "archive-6" | "edit-7" | "close-8" | "edit-9" | "close-10" | "edit-11" | "close-12" | "restore-13" | "chevron-left-14" | "chevron-right-15" | "operations-1" | "settings-2" | "editor-3" | "support-4" | "archive-5";

export interface ShortOperationsCompactOnePageTaskChipUtilityProps {
  actions?: Partial<Record<ShortOperationsCompactOnePageTaskChipUtilityActionId, () => void>>;

}

export function ShortOperationsCompactOnePageTaskChipUtility({ actions }: ShortOperationsCompactOnePageTaskChipUtilityProps) {
  return (
    <>
      {/* TopNavBar (Shared Component) */}
      <header className="bg-surface-container-lowest fixed top-0 left-0 w-full z-50 flex justify-between items-center px-layout-margin h-12 border-b border-outline-variant transition-colors duration-200 pl-[calc(240px+1.25rem)]">
      {/* Left: Branding & Search */}
      <div className="flex items-center gap-space-md">
      <span className="font-headline-sm text-headline-sm font-bold text-primary mr-space-xs hidden md:block">TaskChip Utility</span>
      {/* Search Bar */}
      <div className="relative flex items-center group">
      <Search className="absolute left-2 text-[18px] text-on-surface-variant group-focus-within:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <input className="pl-8 pr-3 py-1 h-8 bg-surface-container-low hover:bg-surface-container focus:bg-surface-container-lowest border border-transparent focus:border-primary rounded-lg text-body-sm font-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary w-48 md:w-64 transition-colors placeholder:text-on-surface-variant/70" placeholder="Search operations..." type="text" />
      </div>
      </div>
      {/* Right: Actions */}
      <div className="flex items-center gap-space-md">
      {/* Trailing Primary Action */}
      <button className="bg-primary hover:bg-primary-fixed-variant text-on-primary font-label-md text-label-md px-3 py-1.5 h-8 rounded-lg transition-colors flex items-center gap-1 shadow-sm" type="button" data-action-id="new-task-1" onClick={actions?.["new-task-1"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                      New Task
                  </button>
      {/* Trailing Icon Actions */}
      <div className="flex items-center gap-1 text-on-surface-variant border-l border-outline-variant pl-space-md">
      <button aria-label="notifications" className="hover:bg-surface-container-high p-1.5 rounded-full transition-colors flex items-center justify-center relative" type="button" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface-container-lowest"></span>
      </button>
      <button aria-label="account_circle" className="hover:bg-surface-container-high p-1.5 rounded-full transition-colors flex items-center justify-center" type="button" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </header>
      {/* SideNavBar (Shared Component) */}
      <nav className="bg-surface-container-low border-r border-outline-variant fixed left-0 top-0 h-full w-sidebar-width flex flex-col p-space-md z-40">
      {/* Header / Identity */}
      <div className="mb-space-lg flex flex-col">
      <span className="font-headline-sm text-headline-sm font-bold text-primary">TaskChip</span>
      <span className="font-label-xs text-label-xs text-on-surface-variant uppercase tracking-widest mt-1">Management Suite</span>
      </div>
      {/* Main Navigation Tabs */}
      <div className="flex flex-col gap-1 flex-1">
      {/* Active Tab */}
      <a className="flex items-center gap-space-sm bg-secondary-container text-on-secondary-container rounded-xl px-space-sm py-space-xs border-l-2 border-primary transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      {/* Inactive Tabs */}
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out border-l-2 border-transparent" href="#" data-action-id="settings-2" onClick={(event) => { event.preventDefault(); actions?.["settings-2"]?.(); }}>
      <Settings className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out border-l-2 border-transparent" href="#" data-action-id="editor-3" onClick={(event) => { event.preventDefault(); actions?.["editor-3"]?.(); }}>
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Editor</span>
      </a>
      </div>
      {/* Footer Tabs & User Context */}
      <div className="flex flex-col gap-1 mt-auto pt-space-md border-t border-outline-variant">
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out border-l-2 border-transparent" href="#" data-action-id="support-4" onClick={(event) => { event.preventDefault(); actions?.["support-4"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Support</span>
      </a>
      <a className="flex items-center gap-space-sm text-on-surface-variant hover:bg-surface-container-high rounded-xl px-space-sm py-space-xs transition-colors duration-150 ease-in-out border-l-2 border-transparent" href="#" data-action-id="archive-5" onClick={(event) => { event.preventDefault(); actions?.["archive-5"]?.(); }}>
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Archive</span>
      </a>
      {/* Context Avatar */}
      <div className="mt-space-sm flex items-center gap-space-sm px-space-sm py-space-xs bg-surface-container-lowest rounded-lg border border-outline-variant/50">
      <div className="w-6 h-6 rounded-md bg-secondary text-on-secondary flex items-center justify-center font-label-xs text-label-xs font-bold">UW</div>
      <span className="font-label-md text-label-md text-on-surface truncate" title="User Workspace">User Workspace</span>
      </div>
      </div>
      </nav>
      {/* Main Content Canvas (SURF_SHORT_OPERATIONS) */}
      <main className="ml-sidebar-width pt-12 flex-1 p-layout-margin flex flex-col h-screen overflow-hidden bg-surface">
      {/* Canvas Container */}
      <div className="flex-1 flex flex-col gap-space-md max-w-[1400px] w-full mx-auto h-full overflow-hidden">
      {/* Top Controls Row (Metrics & Filters) */}
      <div className="flex justify-between items-end shrink-0 pt-space-xs">
      {/* Summary Metrics (Bento-style dense pills) */}
      <div className="flex gap-space-md">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-sm min-w-[120px] flex flex-col justify-center shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
      <span className="font-label-xs text-label-xs text-on-surface-variant uppercase pl-1">Active</span>
      <span className="font-headline-sm text-headline-sm text-primary pl-1 mt-0.5">12</span>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-sm min-w-[120px] flex flex-col justify-center shadow-sm">
      <span className="font-label-xs text-label-xs text-on-surface-variant uppercase">Done</span>
      <span className="font-headline-sm text-headline-sm text-on-surface mt-0.5">45</span>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-space-sm min-w-[120px] flex flex-col justify-center shadow-sm">
      <span className="font-label-xs text-label-xs text-on-surface-variant uppercase">Archived</span>
      <span className="font-headline-sm text-headline-sm text-on-surface-variant mt-0.5">8</span>
      </div>
      </div>
      {/* Filter Controls */}
      <div className="flex bg-surface-container p-1 rounded-lg border border-outline-variant shadow-sm h-8 items-center">
      <button className="px-3 h-6 rounded bg-surface-container-lowest shadow-sm border border-outline-variant font-label-md text-label-md text-on-surface flex items-center justify-center" type="button" data-action-id="active-4" onClick={actions?.["active-4"]}>Active</button>
      <button className="px-3 h-6 rounded hover:bg-surface-container-high font-label-md text-label-md text-on-surface-variant transition-colors flex items-center justify-center border border-transparent" type="button" data-action-id="done-5" onClick={actions?.["done-5"]}>Done</button>
      <button className="px-3 h-6 rounded hover:bg-surface-container-high font-label-md text-label-md text-on-surface-variant transition-colors flex items-center justify-center border border-transparent" type="button" data-action-id="archive-6" onClick={actions?.["archive-6"]}>Archive</button>
      </div>
      </div>
      {/* Primary Data List (High-density Grid) */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col overflow-hidden shadow-sm">
      {/* List Header */}
      <div className="grid grid-cols-[32px_minmax(200px,1fr)_100px_140px_100px_80px] gap-4 px-4 py-2.5 bg-surface-container-low border-b border-outline-variant font-label-xs text-label-xs text-on-surface-variant uppercase tracking-wider items-center shrink-0 select-none">
      <div className="w-full flex justify-center"><Bolt className="text-[14px]" aria-hidden={true} focusable="false" /></div>
      <div>Operation Title</div>
      <div>Chip ID</div>
      <div>Owner</div>
      <div>Target Date</div>
      <div className="text-right">Actions</div>
      </div>
      {/* Scrollable Rows Container */}
      <div className="flex-1 overflow-y-auto flex flex-col divide-y divide-outline-variant/50">
      {/* Row 1: High Priority / Active */}
      <div className="grid grid-cols-[32px_minmax(200px,1fr)_100px_140px_100px_80px] gap-4 px-4 h-10 hover:bg-surface-container-low transition-colors items-center group font-body-sm text-body-sm relative border-l-[3px] border-transparent hover:border-primary">
      {/* Status Indicator */}
      <div className="w-full flex justify-center">
      <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_0_2px_rgba(0,61,155,0.1)]"></div>
      </div>
      {/* Title */}
      <div className="font-label-md text-label-md text-on-surface truncate pr-4">Synchronize global authentication indices</div>
      {/* ID */}
      <div className="text-on-surface-variant font-mono text-[11px] tracking-tight bg-surface-container rounded px-1.5 py-0.5 inline-flex w-fit">OP-8921</div>
      {/* Assignee */}
      <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded bg-tertiary text-on-tertiary flex items-center justify-center font-label-xs text-[9px] font-bold">JD</div>
      <span className="text-on-surface-variant truncate text-[12px]">J. Doe</span>
      </div>
      {/* Due Date */}
      <div className="text-error font-label-md text-label-md flex items-center gap-1">
      <TriangleAlert className="text-[14px]" aria-hidden={true} focusable="false" />
                                  Today
                              </div>
      {/* Inline Actions */}
      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container" type="button" aria-label="Edit" data-action-id="edit-7" onClick={actions?.["edit-7"]}><Pencil className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      <button className="p-1 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-surface-container" type="button" aria-label="Close" data-action-id="close-8" onClick={actions?.["close-8"]}><X className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 2: Normal Priority */}
      <div className="grid grid-cols-[32px_minmax(200px,1fr)_100px_140px_100px_80px] gap-4 px-4 h-10 hover:bg-surface-container-low transition-colors items-center group font-body-sm text-body-sm border-l-[3px] border-transparent hover:border-primary">
      <div className="w-full flex justify-center">
      <div className="w-2.5 h-2.5 rounded-full bg-outline-variant"></div>
      </div>
      <div className="font-label-md text-label-md text-on-surface truncate pr-4">Provision secondary storage volumes</div>
      <div className="text-on-surface-variant font-mono text-[11px] tracking-tight bg-surface-container rounded px-1.5 py-0.5 inline-flex w-fit">OP-8919</div>
      <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded bg-secondary text-on-secondary flex items-center justify-center font-label-xs text-[9px] font-bold">AM</div>
      <span className="text-on-surface-variant truncate text-[12px]">A. Miller</span>
      </div>
      <div className="text-on-surface-variant font-body-sm text-body-sm">Tomorrow</div>
      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}><Pencil className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      <button className="p-1 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-surface-container" type="button" aria-label="Close" data-action-id="close-10" onClick={actions?.["close-10"]}><X className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 3: Normal Priority */}
      <div className="grid grid-cols-[32px_minmax(200px,1fr)_100px_140px_100px_80px] gap-4 px-4 h-10 hover:bg-surface-container-low transition-colors items-center group font-body-sm text-body-sm border-l-[3px] border-transparent hover:border-primary">
      <div className="w-full flex justify-center">
      <div className="w-2.5 h-2.5 rounded-full bg-outline-variant"></div>
      </div>
      <div className="font-label-md text-label-md text-on-surface truncate pr-4">Compile Q3 compliance reporting bundle</div>
      <div className="text-on-surface-variant font-mono text-[11px] tracking-tight bg-surface-container rounded px-1.5 py-0.5 inline-flex w-fit">OP-8890</div>
      <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded border border-outline-variant text-on-surface-variant flex items-center justify-center font-label-xs text-[9px] font-bold bg-surface-container-lowest">SYS</div>
      <span className="text-on-surface-variant truncate text-[12px]">Automated</span>
      </div>
      <div className="text-on-surface-variant font-body-sm text-body-sm">Oct 12</div>
      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container" type="button" aria-label="Edit" data-action-id="edit-11" onClick={actions?.["edit-11"]}><Pencil className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      <button className="p-1 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-surface-container" type="button" aria-label="Close" data-action-id="close-12" onClick={actions?.["close-12"]}><X className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 4: Done (Mocking filtering visually for demo context) */}
      <div className="grid grid-cols-[32px_minmax(200px,1fr)_100px_140px_100px_80px] gap-4 px-4 h-10 bg-surface/50 hover:bg-surface-container-low transition-colors items-center group font-body-sm text-body-sm border-l-[3px] border-transparent opacity-60">
      <div className="w-full flex justify-center">
      <CheckCircle2 className="text-[14px] text-primary" aria-hidden={true} focusable="false" />
      </div>
      <div className="font-body-sm text-body-sm text-on-surface-variant truncate pr-4 line-through decoration-outline-variant">Review infrastructure load balancing limits</div>
      <div className="text-outline font-mono text-[11px] tracking-tight bg-surface-container rounded px-1.5 py-0.5 inline-flex w-fit">OP-8882</div>
      <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded bg-secondary text-on-secondary flex items-center justify-center font-label-xs text-[9px] font-bold">JD</div>
      <span className="text-outline truncate text-[12px]">J. Doe</span>
      </div>
      <div className="text-outline font-body-sm text-body-sm">Oct 10</div>
      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-1 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container" title="Restore" type="button" data-action-id="restore-13" onClick={actions?.["restore-13"]}><BadgeHelp className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Empty State Spacer to push items up if list is short */}
      <div className="flex-1 min-h-[100px]"></div>
      {/* Dense Footer/Paginator embedded in list */}
      <div className="py-2 px-4 bg-surface-container-lowest border-t border-outline-variant flex justify-between items-center text-on-surface-variant text-[11px] font-label-xs uppercase tracking-wider shrink-0">
      <span>Showing 1-4 of 12 Active</span>
      <div className="flex items-center gap-2">
      <button className="hover:text-primary disabled:opacity-30 disabled:hover:text-inherit transition-colors" disabled={true} type="button" aria-label="Chevron Left" data-action-id="chevron-left-14" onClick={actions?.["chevron-left-14"]}><ChevronLeft className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      <span>1 / 3</span>
      <button className="hover:text-primary transition-colors" type="button" aria-label="Chevron Right" data-action-id="chevron-right-15" onClick={actions?.["chevron-right-15"]}><ChevronRight className="text-[16px] block" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
