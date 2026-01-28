import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { usePersistedState } from "@/hooks/usePersistedState";

const mainAction = () => {
  console.log("Performing main logic...");
};

export function TermsOfUseDialog() {
  const [hasAgreedToTerms, setHasAgreedToTerms] = usePersistedState(
    "terms-accepted",
    false,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);

  const checkboxId = useId();

  const handleButtonClick = (action: () => void) => {
    if (hasAgreedToTerms) {
      action();
    } else {
      setIsDialogOpen(true);
    }
  };

  const handleContinue = (action: () => void) => {
    setHasAgreedToTerms(true);
    setIsDialogOpen(false);

    console.log("Terms of Use accepted!");
    action();
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setIsCheckboxChecked(false);
  };

  return (
    <div>
      <Button onClick={() => handleButtonClick(mainAction)}>
        Execute Action
      </Button>

      <Dialog onOpenChange={handleDialogClose} open={isDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Terms of Use</DialogTitle>
            <DialogDescription>
              Please read and accept our terms before continuing
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-start gap-2">
            <Checkbox
              checked={isCheckboxChecked}
              id={checkboxId}
              onCheckedChange={(checked) =>
                setIsCheckboxChecked(checked as boolean)
              }
            />
            <Label htmlFor={checkboxId}>
              I have read and agree to the Terms of Use
            </Label>
          </div>

          <DialogFooter>
            <Button onClick={handleDialogClose} variant="outline">
              Cancel
            </Button>
            <Button
              disabled={!isCheckboxChecked}
              onClick={() => handleContinue(mainAction)}
            >
              Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
