import { ChevronDownIcon } from "lucide-react";
import { UsdcIcon } from "@/components/icons/usdc-icon";
import { Asset } from "@/components/ui/custom/asset";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export const TokenInput = () => {
  return (
    <InputGroup>
      <InputGroupInput placeholder="1000.00" />
      <InputGroupAddon align="inline-start">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <InputGroupButton className="pr-1.5! text-xs" variant="ghost">
              <Asset>
                <UsdcIcon /> USDC
              </Asset>
              <ChevronDownIcon className="size-3" />
            </InputGroupButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start">
            <DropdownMenuItem>
              <Asset>
                <UsdcIcon /> USDC
              </Asset>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Asset>
                <UsdcIcon /> USDC
              </Asset>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Asset>
                <UsdcIcon /> USDC
              </Asset>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </InputGroupAddon>

      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary">Max</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
};
