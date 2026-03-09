import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Award, Shield, Star, Sword } from "lucide-react";
import { useState } from "react";
import type { PageType } from "../App";
import { type GuestGender, useGuestUser } from "../hooks/useGuestUser";

interface AspirantLoginPageProps {
  onNavigate: (page: PageType) => void;
}

export default function AspirantLoginPage({
  onNavigate,
}: AspirantLoginPageProps) {
  const { setName, setGender } = useGuestUser();
  const [inputName, setInputName] = useState("");
  const [inputGender, setInputGender] = useState<GuestGender>("male");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputName.trim();
    if (!trimmed) {
      setError("Please enter your name, Warrior!");
      return;
    }
    if (trimmed.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    setName(trimmed);
    setGender(inputGender);
    onNavigate("home");
  };

  const benefits = [
    { icon: Shield, text: "Access all current affairs & defense news" },
    { icon: Star, text: "Practice NDA quizzes and PYQs" },
    { icon: Award, text: "Earn Uccoins by staying active" },
    { icon: Sword, text: "Personalized JAI HIND greeting" },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-4">
            <img
              src="/assets/IMG_20260127_204955_580.jpg"
              alt="UpcomingChat Emblem"
              className="h-20 w-20 rounded-full object-cover border-4 border-bronze shadow-metallic-lg animate-emblem-pulse"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gold">
            Welcome, Warrior! 🎖️
          </h1>
          <p className="text-bronze-light text-base">
            Enter your name to begin your preparation journey
          </p>
        </div>

        {/* Name Entry Card */}
        <Card className="metallic-edge bg-gradient-to-br from-card to-navy-dark/5 border-bronze/40 shadow-metallic-lg">
          <CardHeader>
            <CardTitle className="text-gold">Enter Your Details</CardTitle>
            <CardDescription className="text-bronze-light">
              No login required — just your name to personalise the experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="warrior-name"
                  className="text-bronze-light font-medium"
                >
                  Your Name *
                </Label>
                <Input
                  id="warrior-name"
                  data-ocid="aspirant.input"
                  placeholder="e.g. Arjun Singh"
                  value={inputName}
                  onChange={(e) => {
                    setInputName(e.target.value);
                    if (error) setError("");
                  }}
                  autoFocus
                  className="bg-navy-dark/50 border-bronze/40 text-foreground placeholder:text-bronze-light/50 focus:border-gold/60 focus:ring-gold/30"
                />
                {error && (
                  <p
                    data-ocid="aspirant.error_state"
                    className="text-sm text-red-400"
                  >
                    {error}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label
                  htmlFor="warrior-gender"
                  className="text-bronze-light font-medium"
                >
                  Gender
                </Label>
                <Select
                  value={inputGender}
                  onValueChange={(val) => setInputGender(val as GuestGender)}
                >
                  <SelectTrigger
                    id="warrior-gender"
                    data-ocid="aspirant.select"
                    className="bg-navy-dark/50 border-bronze/40 text-foreground focus:border-gold/60 focus:ring-gold/30"
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="bg-navy-dark border-bronze/40">
                    <SelectItem
                      value="male"
                      className="text-foreground hover:text-gold"
                    >
                      Male
                    </SelectItem>
                    <SelectItem
                      value="female"
                      className="text-foreground hover:text-gold"
                    >
                      Female
                    </SelectItem>
                    <SelectItem
                      value="other"
                      className="text-foreground hover:text-gold"
                    >
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                data-ocid="aspirant.submit_button"
                size="lg"
                className="w-full metallic-button text-white font-bold text-base tracking-wide"
                disabled={!inputName.trim()}
              >
                <Shield className="h-5 w-5 mr-2" />
                Enter — JAI HIND! 🇮🇳
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Benefits */}
        <Card className="metallic-edge border-bronze/30 bg-navy-dark/30">
          <CardContent className="pt-5 pb-5 space-y-3">
            <p className="text-sm font-semibold text-gold mb-2">
              What you get:
            </p>
            {benefits.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="p-1.5 rounded-full bg-bronze/20 border border-bronze/30">
                  <Icon className="h-3.5 w-3.5 text-gold" />
                </div>
                <span className="text-sm text-bronze-light">{text}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Button
            variant="ghost"
            data-ocid="aspirant.cancel_button"
            onClick={() => onNavigate("home")}
            className="text-bronze-light hover:text-gold"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
