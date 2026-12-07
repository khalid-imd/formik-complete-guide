import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { getGridItemProps } from "./grid-span";

interface SwitchRendererProps {
  label: string;
  name: string;
  description?: string;
  disabled?: boolean;
  value?: boolean;
  error?: string;
  colSpan?: number;
  rowSpan?: number;
  onChange?: (value: boolean) => void;
  onBlur?: () => void;
}

export function SwitchRenderer({
  label,
  name,
  description,
  disabled = false,
  value = false,
  error,
  colSpan = 1,
  rowSpan = 1,
  onChange,
  onBlur,
}: SwitchRendererProps) {
  return (
    <div {...getGridItemProps(colSpan, rowSpan, "space-y-2")}>
      <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor={name}>{label}</Label>

          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        <Switch
          id={name}
          name={name}
          checked={value}
          disabled={disabled}
          onCheckedChange={onChange}
          onBlur={onBlur}
        />
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
