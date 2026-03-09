import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Shield } from "lucide-react";
import { useState } from "react";
import { type GuestGender, useGuestUser } from "../hooks/useGuestUser";

interface ProfileSetupDialogProps {
  onClose?: () => void;
}

export default function ProfileSetupDialog({
  onClose,
}: ProfileSetupDialogProps) {
  const { setName, setGender } = useGuestUser();
  const [inputName, setInputName] = useState("");
  const [inputGender, setInputGender] = useState<GuestGender>("male");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputName.trim();
    if (!trimmed) {
      setError("Please enter your name to continue!");
      return;
    }
    if (trimmed.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    setName(trimmed);
    setGender(inputGender);
    onClose?.();
  };

  return (
    <Dialog open={true}>
      <DialogContent
        data-ocid="profile_setup.dialog"
        className="sm:max-w-md metallic-edge bg-gradient-to-br from-card to-navy-dark/10 border-bronze/40"
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex justify-center mb-3">
            <img
              src="/assets/IMG_20260127_204955_580.jpg"
              alt="UpcomingChat"
              className="h-14 w-14 rounded-full object-cover border-2 border-bronze shadow-metallic-lg"
            />
          </div>
          <DialogTitle className="text-center text-xl text-gold">
            Welcome to UpcomingChat 🔴
          </DialogTitle>
          <DialogDescription className="text-center text-bronze-light">
            Enter your name to personalise your experience
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Name */}
          <div className="space-y-2">
            <Label
              htmlFor="setup-name"
              className="text-bronze-light font-medium"
            >
              Your Name *
            </Label>
            <Input
              id="setup-name"
              data-ocid="profile_setup.input"
              placeholder="e.g. Arjun Singh"
              value={inputName}
              onChange={(e) => {
                setInputName(e.target.value);
                if (error) setError("");
              }}
              autoFocus
              className="bg-navy-dark/40 border-bronze/40 text-foreground placeholder:text-bronze-light/50 focus:border-gold/60"
            />
            {error && (
              <p
                data-ocid="profile_setup.error_state"
                className="text-sm text-red-400"
              >
                {error}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <Label
              htmlFor="setup-gender"
              className="text-bronze-light font-medium"
            >
              Gender
            </Label>
            <Select
              value={inputGender}
              onValueChange={(val) => setInputGender(val as GuestGender)}
            >
              <SelectTrigger
                id="setup-gender"
                data-ocid="profile_setup.select"
                className="bg-navy-dark/40 border-bronze/40 text-foreground focus:border-gold/60"
              >
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent className="bg-navy-dark border-bronze/40">
                <SelectItem value="male" className="text-foreground">
                  Male
                </SelectItem>
                <SelectItem value="female" className="text-foreground">
                  Female
                </SelectItem>
                <SelectItem value="other" className="text-foreground">
                  Other
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            data-ocid="profile_setup.submit_button"
            className="w-full metallic-button text-white font-bold"
            disabled={!inputName.trim()}
          >
            <Shield className="h-4 w-4 mr-2" />
            Start Your Journey — JAI HIND! 🇮🇳
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
