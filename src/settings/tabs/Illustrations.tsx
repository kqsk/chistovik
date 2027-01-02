// Decorative mini-mockups of the General settings options. CSS animations only; the base
// styles are the static end state shown under prefers-reduced-motion.
import type { ReactNode } from "react";
import type {
  BusyPosition,
  PalettePosition,
  ResultMode,
} from "../../shared/ipc";

function Screen({ children }: { children: ReactNode }) {
  return (
    <div className="illu-screen">
      <div className="illu-window">
        <i className="illu-line" />
        <i className="illu-line" />
        <i className="illu-line" />
      </div>
      {children}
    </div>
  );
}

const Pointer = () => (
  <svg
    className="illu-pointer"
    aria-hidden="true"
    viewBox="0 0 10 14"
    width="10"
    height="14"
  >
    <path d="M1 1v10l2.7-2.4L5.5 13l2-.8-1.8-4.1H9z" />
  </svg>
);

const Pill = ({ className = "" }) => (
  <span className={`illu-pill ${className}`}>
    <b />
    <i />
  </span>
);

const Palette = ({ className = "" }) => (
  <span className={`illu-palette ${className}`}>
    <i />
    <i />
    <i />
  </span>
);

const Preview = ({ className = "" }) => (
  <span className={`illu-preview ${className}`}>
    <i />
    <i />
    <b />
  </span>
);

/** Selected line and the text that replaces it. */
const Swap = ({ at }: { at: "now" | "later" | "never" }) => (
  <>
    <span className={`illu-old illu-old-${at}`} />
    {at !== "never" && <span className={`illu-new illu-new-${at}`} />}
  </>
);

// Hotkey: replaced at once.
const Instant = ({ keys }: { keys?: boolean }) => (
  <Screen>
    <Swap at="now" />
    <Pill className="illu-pill-now" />
    {keys && (
      <span className="illu-keys">
        <kbd>Ctrl</kbd>
        <kbd>Alt</kbd>
        <kbd>F</kbd>
      </span>
    )}
  </Screen>
);

export function ModeIllustration({ mode }: { mode: ResultMode }) {
  return (
    <div className="illu" aria-hidden="true" key={mode}>
      {mode === "immediate" && <Instant />}
      {mode === "preview" && (
        <Screen>
          <Swap at="never" />
          <Preview />
        </Screen>
      )}
      {mode === "combo" && (
        <>
          <Instant keys />
          <Screen>
            <Swap at="never" />
            <Palette className="illu-palette-pick" />
            <Preview />
          </Screen>
        </>
      )}
    </div>
  );
}

export function PaletteIllustration({ pos }: { pos: PalettePosition }) {
  return (
    <div className="illu" aria-hidden="true" key={pos}>
      <Screen>
        <span className="illu-old" />
        <span className="illu-caret" />
        <span className="illu-at-rest">
          <Pointer />
        </span>
        <Palette className={`illu-palette-${pos}`} />
      </Screen>
    </div>
  );
}

export function BusyIllustration({ pos }: { pos: BusyPosition }) {
  return (
    <div className="illu" aria-hidden="true" key={pos}>
      <Screen>
        <span className="illu-old" />
        {pos !== "follow" && <Pill className={`illu-pill-${pos}`} />}
        <span className="illu-mover">
          <Pointer />
          {pos === "follow" && <Pill className="illu-pill-follow" />}
        </span>
      </Screen>
    </div>
  );
}
