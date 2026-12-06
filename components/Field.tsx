import type { Ref } from "react";

type Props = {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  invalid?: boolean;
  inputRef?: Ref<HTMLInputElement>;
};

export default function Field({ id, label, hint, value, onChange, placeholder, invalid, inputRef }: Props) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-[.92rem] font-semibold">
        {label}
        {hint && <span className="ml-1 text-[.82rem] font-normal text-muted">{hint}</span>}
      </label>
      <input
        id={id}
        ref={inputRef}
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        className="w-full rounded-[10px] border border-line bg-page px-3.5 py-3 text-[1.05rem] aria-[invalid=true]:border-danger"
      />
    </div>
  );
}
