import * as React from "react";
import * as Tooltip from "@radix-ui/react-tooltip";

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <Tooltip.Provider>{children}</Tooltip.Provider>;
}

export const TooltipTrigger = Tooltip.Trigger;
export const TooltipContent = Tooltip.Content;
