import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import { cn } from "@/lib/utils";

const assetVariants = cva("flex items-center gap-2 [&_svg]:shrink-0", {
  variants: {
    size: {
      md: "label-m-mono [&_svg]:size-6",
      sm: "label-s-regular-mono [&_svg]:size-5",
    },
  },
});

type AssetProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof assetVariants>;

export const Asset = ({ className, size, ...props }: AssetProps) => {
  return (
    <div
      className={cn(assetVariants({ size }), className)}
      data-slot="asset"
      {...props}
    />
  );
};
