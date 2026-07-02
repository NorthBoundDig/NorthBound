export function BrowserChrome({
  url,
  bg,
  border,
  urlColor,
}: {
  url: string;
  bg: string;
  border: string;
  urlColor: string;
}) {
  return (
    <div
      className="flex h-8 items-center gap-1.75 border-b px-3.25"
      style={{ background: bg, borderColor: border }}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-[#e0664f]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#e6b450]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#5fb866]" />
      <span
        className="ml-3 flex h-4.25 flex-1 items-center rounded-full border bg-white px-2.5 text-[9px]"
        style={{ borderColor: border, color: urlColor }}
      >
        {url}
      </span>
    </div>
  );
}
