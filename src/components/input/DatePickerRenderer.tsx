import { useState } from "react";
import { format, parseISO, isValid } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { getGridItemProps } from "./grid-span";

interface DatePickerRendererProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  error?: string;
  colSpan?: number;
  rowSpan?: number;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export function DatePickerRenderer({
  label,
  name,
  placeholder = "Select date",
  required = false,
  disabled = false,
  value = "",
  error,
  colSpan = 1,
  rowSpan = 1,
  onChange,
  onBlur,
}: DatePickerRendererProps) {
  const [open, setOpen] = useState(false);
  const selectedDate =
    value && isValid(parseISO(value)) ? parseISO(value) : undefined;

  return (
    <div {...getGridItemProps(colSpan, rowSpan, "space-y-2")}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </Label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={name}
              type="button"
              variant="outline"
              disabled={disabled}
              aria-invalid={!!error}
              className="w-full justify-between font-normal"
            >
              {selectedDate ? (
                format(selectedDate, "dd MMMM yyyy")
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}

              <CalendarIcon className="size-4 text-muted-foreground" />
            </Button>
          }
        />

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            captionLayout="dropdown"
            startMonth={new Date(1940, 0)}
            endMonth={new Date()}
            disabled={{ after: new Date() }}
            selected={selectedDate}
            onSelect={(date) => {
              onChange?.(date ? format(date, "yyyy-MM-dd") : "");
              onBlur?.();
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
