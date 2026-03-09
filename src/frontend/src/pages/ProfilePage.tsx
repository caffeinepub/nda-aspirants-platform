import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { Separator } from "@/components/ui/separator";
import { Edit2, Save, Shield, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { type GuestGender, useGuestUser } from "../hooks/useGuestUser";

export default function ProfilePage() {
  const { name, gender, hasName, setName, setGender } = useGuestUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedGender, setEditedGender] = useState<GuestGender>("male");

  const handleEdit = () => {
    setEditedName(name);
    setEditedGender(gender);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    const trimmed = editedName.trim();
    if (!trimmed) {
      toast.error("Name cannot be empty.");
      return;
    }
    setName(trimmed);
    setGender(editedGender);
    setIsEditing(false);
    toast.success("Profile updated! JAI HIND 🎖️");
  };

  const getGenderDisplay = (g: GuestGender): string => {
    switch (g) {
      case "male":
        return "Male";
      case "female":
        return "Female";
      case "other":
        return "Other";
      default:
        return "Not specified";
    }
  };

  const getGenderTitle = (g: GuestGender) => {
    if (g === "male") return "Mr.";
    if (g === "female") return "Ms.";
    return "";
  };

  const avatarLetter = hasName ? name.charAt(0).toUpperCase() : "?";
  const displayTitle = hasName
    ? `${getGenderTitle(gender)} ${name}`.trim()
    : "";

  if (!hasName) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="metallic-edge border-bronze/30">
          <CardContent className="py-16 text-center space-y-4">
            <div className="inline-flex p-4 rounded-full bg-bronze/10 border border-bronze/30 mb-2">
              <User className="h-12 w-12 text-gold" />
            </div>
            <h2 className="text-xl font-bold text-gold">No Profile Found</h2>
            <p className="text-bronze-light">
              Enter your name to create your warrior profile.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      {/* Profile Header */}
      <Card className="metallic-edge bg-gradient-to-br from-card to-navy-dark/5 border-bronze/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-gold">My Profile</CardTitle>
              <CardDescription className="text-bronze-light">
                Manage your warrior identity
              </CardDescription>
            </div>
            {!isEditing && (
              <Button
                data-ocid="profile.edit_button"
                onClick={handleEdit}
                variant="outline"
                className="border-bronze/40 text-bronze-light hover:text-gold hover:border-gold/60"
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar and Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative">
              <Avatar className="h-28 w-28 border-4 border-bronze/30">
                <AvatarFallback className="bg-bronze/20 text-gold text-4xl font-bold">
                  {avatarLetter}
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1 space-y-4 w-full">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label
                      htmlFor="edit-name"
                      className="text-bronze-light font-medium"
                    >
                      Name
                    </Label>
                    <Input
                      id="edit-name"
                      data-ocid="profile.input"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      placeholder="Enter your name"
                      className="bg-navy-dark/40 border-bronze/40 text-foreground focus:border-gold/60"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="edit-gender"
                      className="text-bronze-light font-medium"
                    >
                      Gender
                    </Label>
                    <Select
                      value={editedGender}
                      onValueChange={(v) => setEditedGender(v as GuestGender)}
                    >
                      <SelectTrigger
                        id="edit-gender"
                        data-ocid="profile.select"
                        className="bg-navy-dark/40 border-bronze/40 text-foreground focus:border-gold/60"
                      >
                        <SelectValue />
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
                  <div className="flex gap-2">
                    <Button
                      data-ocid="profile.save_button"
                      onClick={handleSave}
                      disabled={!editedName.trim()}
                      className="metallic-button text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button
                      data-ocid="profile.cancel_button"
                      onClick={handleCancel}
                      variant="outline"
                      className="border-bronze/40 text-bronze-light hover:text-gold"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-2xl font-bold text-gold">
                      {displayTitle}
                    </h3>
                    <p className="text-bronze-light">
                      {getGenderDisplay(gender)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bronze-accent text-white border-bronze/50 flex items-center gap-1"
                    >
                      <User className="h-3 w-3" />
                      NDA Warrior
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="border-bronze/30 text-bronze-light flex items-center gap-1"
                    >
                      <Shield className="h-3 w-3" />
                      Defense Aspirant
                    </Badge>
                  </div>
                </>
              )}
            </div>
          </div>

          <Separator className="bg-bronze/20" />

          {/* Motivational Banner */}
          <div className="p-4 rounded-lg bg-gradient-to-r from-gold/10 via-bronze/10 to-gold/10 border border-gold/30 text-center space-y-1">
            <p className="text-lg font-bold text-gold">JAI HIND 🎖️</p>
            <p className="text-bronze-light text-sm">
              How's The Josh! Warrior 💯
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info Card */}
      <Card className="metallic-edge border-bronze/30">
        <CardHeader>
          <CardTitle className="text-gold">About Your Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-bronze-light">
          <p>
            Your profile helps us personalise your experience on UpcomingChat
            🔴. Your name is stored locally on your device — no account or login
            required.
          </p>
          <p>
            Earn Uccoins by staying active on the platform and use them to
            unlock exclusive content and features in the future.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
