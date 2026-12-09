import { PRODUCT_NAME } from "@/lib";

type Props = { className?: string; title?: string };

/** Silver greyhound logo (public/logo.svg), painted in currentColor via a mask: white on dark, dark on light. Aspect 1278:599. */
export function Mark({ className, title }: Props) {
  const mask = "url(/logo.svg) center / contain no-repeat";
  return (
    <span
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ display: "inline-block", aspectRatio: "1278 / 599", backgroundColor: "currentColor", WebkitMask: mask, mask }}
    />
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Mark className="h-5" />
      <span className="text-[15px] font-medium tracking-[-0.01em]">{PRODUCT_NAME}</span>
    </span>
  );
}
