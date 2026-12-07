import { cn } from "@/lib/utils";

const COL_SPAN_CLASSES: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-1 md:col-span-2",
  3: "col-span-1 md:col-span-2 lg:col-span-3",
  4: "col-span-1 md:col-span-2 lg:col-span-4",
};

export function getGridItemProps(
  colSpan = 1,
  rowSpan = 1,
  extraClassName?: string,
) {
  return {
    className: cn(
      "min-w-0",
      COL_SPAN_CLASSES[colSpan] ?? "col-span-1",
      extraClassName,
    ),
    style: rowSpan > 1 ? { gridRow: `span ${rowSpan}` } : undefined,
  };
}
