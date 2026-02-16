type Props = {
  label: string;
  "aria-label"?: string;
};

export default function HashtagButton({
  label,
  "aria-label": ariaLabel,
}: Props) {
  return (
    <button
      type="button"
      className="rounded-full px-3 py-1 bg-white border border-gray2 font-outfit font-normal text-black text-base hover:border-primary hover:text-primary transition-colors cursor-pointer"
      aria-label={ariaLabel ?? label}
    >
      {label}
    </button>
  );
}
