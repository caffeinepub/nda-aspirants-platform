import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Coins,
  Edit2,
  ExternalLink,
  FileText,
  Menu,
  MessageCircle,
  Shield,
  Star,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import type { PageType } from "../App";
import { UserRole } from "../backend";
import { useGuestUser } from "../hooks/useGuestUser";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserRole } from "../hooks/useQueries";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: PageType) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { identity } = useInternetIdentity();
  const { data: userRole } = useGetCallerUserRole();
  const { name, gender, hasName, clearName } = useGuestUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdminAuthenticated = !!identity;
  const isAdmin = userRole === UserRole.admin;
  const isSubAdmin = userRole === ("subAdmin" as UserRole);
  const hasAdminAccess = isAdmin || isSubAdmin;

  const handleApplyForNDA = () => {
    window.open(
      "https://upsc.gov.in/examinations/National%20Defence%20Academy%20and%20Naval%20Academy%20Examination",
      "_blank",
      "noopener,noreferrer",
    );
  };

  const getGenderTitle = () => {
    if (gender === "male") return "Mr.";
    if (gender === "female") return "Ms.";
    return "";
  };

  const displayName = hasName ? `${getGenderTitle()} ${name}`.trim() : "";
  const avatarLetter = hasName ? name.charAt(0).toUpperCase() : "?";

  const navItems = [
    { id: "home", label: "Home" },
    { id: "current-affairs", label: "Current Affairs" },
    { id: "defense-news", label: "Defense News" },
    { id: "ssb", label: "SSB Preparation" },
    { id: "quiz", label: "Quiz" },
    { id: "pyqs", label: "NDA PYQs", icon: FileText },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "support", label: "Customer Support", icon: MessageCircle },
    { id: "about", label: "About Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-bronze/30 bg-gradient-to-r from-navy-dark via-navy to-navy-dark backdrop-blur supports-[backdrop-filter]:bg-navy/95 shadow-metallic">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => onNavigate("home")}
            className="flex items-center space-x-3 hover:opacity-90 transition-all group"
          >
            <img
              src="/assets/IMG_20260127_204955_580.jpg"
              alt="UpcomingChat Logo"
              className="h-12 w-12 rounded-full emblem-glow object-cover border-2 border-bronze/50 group-hover:border-gold/70 transition-all"
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-gold">
                UpcomingChat 🔴
              </span>
              <span className="text-xs text-bronze-light">
                Excellence in Defense
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  data-ocid={`nav.${item.id}.link`}
                  variant={currentPage === item.id ? "default" : "ghost"}
                  onClick={() => onNavigate(item.id as PageType)}
                  size="sm"
                  className={
                    currentPage === item.id
                      ? "metallic-button text-white"
                      : "text-bronze-light hover:text-gold hover:bg-navy-light/50"
                  }
                >
                  {Icon && <Icon className="h-4 w-4 mr-1" />}
                  {item.label}
                </Button>
              );
            })}
            {hasAdminAccess && (
              <Button
                data-ocid="nav.admin.link"
                variant={currentPage === "admin" ? "default" : "ghost"}
                onClick={() => onNavigate("admin")}
                size="sm"
                className={
                  currentPage === "admin"
                    ? "metallic-button text-white"
                    : "text-bronze-light hover:text-gold hover:bg-navy-light/50"
                }
              >
                <Shield className="h-4 w-4 mr-2" />
                {isAdmin ? "Admin" : "Sub-Admin"}
              </Button>
            )}
            {/* Apply for NDA Exam Link */}
            <Button
              variant="outline"
              onClick={handleApplyForNDA}
              size="sm"
              className="gold-accent text-navy-dark border-gold/50 hover:border-gold font-semibold ml-2"
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              Apply NDA
            </Button>
          </nav>

          {/* User area + Mobile Menu */}
          <div className="flex items-center space-x-2">
            {hasName ? (
              <>
                {/* Uccoins shortcut */}
                <Button
                  data-ocid="nav.uccoins.button"
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate("uccoins")}
                  className="hidden sm:flex items-center gap-2 gold-accent text-navy-dark border-gold/50 hover:border-gold font-semibold"
                >
                  <img
                    src="/assets/generated/uccoin-icon-transparent.dim_64x64.png"
                    alt="Uccoin"
                    className="h-5 w-5"
                  />
                  <Coins className="h-3.5 w-3.5" />
                </Button>

                {/* Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      data-ocid="nav.profile.button"
                      variant="ghost"
                      className="relative h-10 w-10 rounded-full border-2 border-bronze/50 hover:border-gold/70 transition-all"
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-bronze/20 text-gold font-bold text-sm">
                          {avatarLetter}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56 metallic-edge bg-navy-dark border-bronze/30"
                    align="end"
                    forceMount
                  >
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none text-gold">
                          {displayName}
                        </p>
                        <p className="text-xs leading-none text-bronze-light">
                          UpcomingChat Warrior
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-bronze/20" />
                    <DropdownMenuItem
                      data-ocid="nav.profile.link"
                      onClick={() => onNavigate("profile")}
                      className="text-bronze-light hover:text-gold hover:bg-navy-light/50"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>My Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      data-ocid="nav.uccoins.link"
                      onClick={() => onNavigate("uccoins")}
                      className="text-bronze-light hover:text-gold hover:bg-navy-light/50"
                    >
                      <Coins className="mr-2 h-4 w-4" />
                      <span>Uccoins Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-bronze/20" />
                    <DropdownMenuItem
                      data-ocid="nav.change_name.button"
                      onClick={() => {
                        clearName();
                        onNavigate("aspirant-login");
                      }}
                      className="text-bronze-light hover:text-gold hover:bg-navy-light/50"
                    >
                      <Edit2 className="mr-2 h-4 w-4" />
                      <span>Change Name</span>
                    </DropdownMenuItem>
                    {!isAdminAuthenticated && (
                      <>
                        <DropdownMenuSeparator className="bg-bronze/20" />
                        <DropdownMenuItem
                          data-ocid="nav.admin_login.link"
                          onClick={() => onNavigate("admin-login")}
                          className="text-bronze-light hover:text-gold hover:bg-navy-light/50"
                        >
                          <Shield className="mr-2 h-4 w-4" />
                          <span>Admin Login</span>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {/* No name yet — show Enter Name button */}
                <Button
                  data-ocid="nav.enter_name.button"
                  onClick={() => onNavigate("aspirant-login")}
                  variant="default"
                  size="sm"
                  className="hidden sm:flex metallic-button text-white"
                >
                  <User className="h-4 w-4 mr-2" />
                  Enter Name
                </Button>
                <Button
                  data-ocid="nav.admin_login.button"
                  onClick={() => onNavigate("admin-login")}
                  variant="ghost"
                  size="sm"
                  className="hidden sm:flex text-bronze-light hover:text-gold hover:bg-navy-light/50"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Admin Login
                </Button>
              </>
            )}

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-bronze-light hover:text-gold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 space-y-2 border-t border-bronze/30">
            {/* Apply for NDA Exam - Mobile */}
            <Button
              variant="outline"
              className="w-full justify-start gold-accent text-navy-dark border-gold/50 font-semibold"
              onClick={() => {
                handleApplyForNDA();
                setMobileMenuOpen(false);
              }}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Apply for NDA Exam
            </Button>

            {hasName && (
              <>
                <Button
                  data-ocid="nav.mobile.uccoins.button"
                  variant="outline"
                  className="w-full justify-start gold-accent text-navy-dark border-gold/50 font-semibold"
                  onClick={() => {
                    onNavigate("uccoins");
                    setMobileMenuOpen(false);
                  }}
                >
                  <img
                    src="/assets/generated/uccoin-icon-transparent.dim_64x64.png"
                    alt="Uccoin"
                    className="h-5 w-5 mr-2"
                  />
                  Uccoins Dashboard
                </Button>
                <Button
                  data-ocid="nav.mobile.profile.button"
                  variant="ghost"
                  className="w-full justify-start text-bronze-light hover:text-gold hover:bg-navy-light/50"
                  onClick={() => {
                    onNavigate("profile");
                    setMobileMenuOpen(false);
                  }}
                >
                  <User className="h-4 w-4 mr-2" />
                  My Profile — {displayName}
                </Button>
              </>
            )}

            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  data-ocid={`nav.mobile.${item.id}.link`}
                  variant={currentPage === item.id ? "default" : "ghost"}
                  className={`w-full justify-start ${currentPage === item.id ? "metallic-button text-white" : "text-bronze-light hover:text-gold hover:bg-navy-light/50"}`}
                  onClick={() => {
                    onNavigate(item.id as PageType);
                    setMobileMenuOpen(false);
                  }}
                >
                  {Icon && <Icon className="h-4 w-4 mr-2" />}
                  {item.label}
                </Button>
              );
            })}

            {hasAdminAccess && (
              <Button
                data-ocid="nav.mobile.admin.link"
                variant={currentPage === "admin" ? "default" : "ghost"}
                className={`w-full justify-start ${currentPage === "admin" ? "metallic-button text-white" : "text-bronze-light hover:text-gold hover:bg-navy-light/50"}`}
                onClick={() => {
                  onNavigate("admin");
                  setMobileMenuOpen(false);
                }}
              >
                <Shield className="h-4 w-4 mr-2" />
                {isAdmin ? "Admin Panel" : "Sub-Admin Panel"}
              </Button>
            )}

            <div className="border-t border-bronze/30 pt-2 mt-2">
              {!hasName ? (
                <>
                  <Button
                    data-ocid="nav.mobile.enter_name.button"
                    variant="default"
                    className="w-full justify-start metallic-button text-white"
                    onClick={() => {
                      onNavigate("aspirant-login");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Enter Your Name
                  </Button>
                  <Button
                    data-ocid="nav.mobile.admin_login.button"
                    variant="ghost"
                    className="w-full justify-start mt-2 text-bronze-light hover:text-gold hover:bg-navy-light/50"
                    onClick={() => {
                      onNavigate("admin-login");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Admin Login
                  </Button>
                </>
              ) : (
                <Button
                  data-ocid="nav.mobile.change_name.button"
                  variant="ghost"
                  className="w-full justify-start text-bronze-light hover:text-gold hover:bg-navy-light/50"
                  onClick={() => {
                    clearName();
                    onNavigate("aspirant-login");
                    setMobileMenuOpen(false);
                  }}
                >
                  <Edit2 className="h-4 w-4 mr-2" />
                  Change Name
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
