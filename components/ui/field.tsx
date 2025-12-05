import * as React from "react";
import { cn } from "@/lib/utils";

export function Field(
  { className, ...props }: React.HTMLAttributes<HTMLDivElement>
) {
  return <div className={cn("flex flex-col gap-2", className)} {...props} />;
}

export function FieldGroup(
  { className, ...props }: React.HTMLAttributes<HTMLDivElement>
) {
  return <div className={cn("flex flex-col gap-4", className)} {...props} />;
}

export function FieldLabel(
  { className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>
) {
  return (
    <label className={cn("text-sm font-medium", className)} {...props} />
  );
}

export function FieldDescription(
  { className, ...props }: React.HTMLAttributes<HTMLParagraphElement>
) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)} {...props} />
  );
}

export function FieldSeparator({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative flex items-center gap-2", className)} {...props}>
      <div className="h-px flex-1 bg-border" />
      <span className="text-xs text-muted-foreground">{children}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
