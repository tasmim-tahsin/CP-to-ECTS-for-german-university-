type Props = {
  title: string;
  subtitle: string;
  // note: string;
  onClear: () => void;
  onExample: () => void;
  /** True when any field has a value. The example button is disabled then, so it cannot overwrite typed data. */
  hasInput: boolean;
  children: React.ReactNode;
};

export default function CalcShell({ title, subtitle, onClear, onExample, hasInput, children }: Props) {
  return (
    <div className="mx-auto mt-2 w-full max-w-[440px] mb-10">
      <h1 className="mt-2 mb-1 text-[1.4rem] font-bold tracking-tight">{title}</h1>
      <p className="mb-5 text-[.95rem] text-muted">{subtitle}</p>
      <div className="rounded-[14px] border border-line bg-surface p-5">
        {children}
        <ActionButtons onClear={onClear} onExample={onExample} hasInput={hasInput} className="mt-4" />
      </div>
      {/* <p className="mx-1 mt-4 mb-8 text-center text-[.8rem] text-muted">{note}</p> */}
    </div>
  );
}

export function ErrorMessage({ children }: { children?: React.ReactNode }) {
  return (
    <p role="alert" className="mb-2 min-h-[1.2em] text-[.85rem] text-danger">
      {children}
    </p>
  );
}

export function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div aria-live="polite" className="mt-2 rounded-xl bg-tint p-[18px] text-center">
      {children}
    </div>
  );
}

export function BigNumber({ value, label }: { value: string; label: string }) {
  return (
    <>
      <div className="text-[2.6rem] leading-[1.1] font-bold text-accent tabular-nums">{value}</div>
      <div className="text-[.9rem] text-muted">{label}</div>
    </>
  );
}

/** Clear + Use example. "Use example" only works on empty fields, so a stray tap can never wipe someone's input. */
export function ActionButtons({
  onClear,
  onExample,
  hasInput,
  className = "",
}: {
  onClear: () => void;
  onExample: () => void;
  hasInput: boolean;
  className?: string;
}) {
  return (
    <div className={`flex gap-2.5 ${className}`}>
      <button
        type="button"
        onClick={onClear}
        className="flex-1 cursor-pointer rounded-[10px] border border-line bg-surface p-3 font-semibold hover:border-ink/40"
      >
        Clear
      </button>
      <button
        type="button"
        onClick={onExample}
        disabled={hasInput}
        title={hasInput ? "Clear the fields first to load the example" : "Fill the fields with example numbers"}
        className="flex-1 cursor-pointer rounded-[10px] border border-accent bg-surface p-3 font-semibold text-accent hover:bg-tint disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-muted disabled:opacity-50"
      >
        Use example
      </button>
    </div>
  );
}