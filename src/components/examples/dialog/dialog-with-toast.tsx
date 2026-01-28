import { DialogTrigger } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function DialogWithToast() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent
        onInteractOutside={(e) => {
          if ((e.target as HTMLElement).closest("[data-sonner-toast]")) {
            e.preventDefault();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
        </DialogHeader>

        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={() => toast("Message")}>Click</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
