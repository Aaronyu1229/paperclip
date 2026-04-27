import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ShortcutEntry {
  keys: string[];
  label: string;
}

interface ShortcutSection {
  title: string;
  shortcuts: ShortcutEntry[];
}

function buildSections(t: TFunction): ShortcutSection[] {
  return [
    {
      title: t("sharedUi.keyboardShortcutsCheatsheet.sections.inbox"),
      shortcuts: [
        { keys: ["j"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.moveDown") },
        { keys: ["↓"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.moveDown") },
        { keys: ["k"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.moveUp") },
        { keys: ["↑"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.moveUp") },
        { keys: ["←"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.collapseSelectedGroup") },
        { keys: ["→"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.expandSelectedGroup") },
        { keys: ["Enter"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.openSelectedItem") },
        { keys: ["a"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.archiveItem") },
        { keys: ["y"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.archiveItem") },
        { keys: ["r"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.markAsRead") },
        { keys: ["U"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.markAsUnread") },
      ],
    },
    {
      title: t("sharedUi.keyboardShortcutsCheatsheet.sections.issueDetail"),
      shortcuts: [
        { keys: ["y"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.quickArchiveBackToInbox") },
        { keys: ["g", "i"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.goToInbox") },
        { keys: ["g", "c"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.focusCommentComposer") },
      ],
    },
    {
      title: t("sharedUi.keyboardShortcutsCheatsheet.sections.global"),
      shortcuts: [
        { keys: ["/"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.searchCurrentPage") },
        { keys: ["c"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.newIssue") },
        { keys: ["["], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.toggleSidebar") },
        { keys: ["]"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.togglePanel") },
        { keys: ["?"], label: t("sharedUi.keyboardShortcutsCheatsheet.labels.showKeyboardShortcuts") },
      ],
    },
  ];
}

function KeyCap({ children }: { children: string }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-xs font-medium text-foreground shadow-[0_1px_0_1px_hsl(var(--border))]">
      {children}
    </kbd>
  );
}

export function KeyboardShortcutsCheatsheetContent() {
  const { t } = useTranslation();
  const sections = buildSections(t);
  return (
    <>
      <div className="divide-y divide-border border-t border-border">
        {sections.map((section) => (
          <div key={section.title} className="px-5 py-3">
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </h3>
            <div className="space-y-1.5">
              {section.shortcuts.map((shortcut) => (
                <div
                  key={shortcut.label + shortcut.keys.join()}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-sm text-foreground/90">{shortcut.label}</span>
                  <div className="flex items-center gap-1">
                    {shortcut.keys.map((key, i) => (
                      <span key={key} className="flex items-center gap-1">
                        {i > 0 && <span className="text-xs text-muted-foreground">{t("sharedUi.keyboardShortcutsCheatsheet.then")}</span>}
                        <KeyCap>{key}</KeyCap>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-5 py-3">
        <p className="text-xs text-muted-foreground">
          {t("sharedUi.keyboardShortcutsCheatsheet.escToCloseBefore", { defaultValue: "Press " })}
          <KeyCap>Esc</KeyCap>
          {t("sharedUi.keyboardShortcutsCheatsheet.escToCloseAfter", { defaultValue: " to close · Shortcuts are disabled in text fields" })}
        </p>
      </div>
    </>
  );
}

export function KeyboardShortcutsCheatsheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md gap-0 p-0 overflow-hidden" showCloseButton={false}>
        <DialogHeader className="px-5 pt-5 pb-3">
          <DialogTitle className="text-base">{t("sharedUi.keyboardShortcutsCheatsheet.title")}</DialogTitle>
        </DialogHeader>
        <KeyboardShortcutsCheatsheetContent />
      </DialogContent>
    </Dialog>
  );
}
