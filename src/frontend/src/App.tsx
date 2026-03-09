import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProfileSetupDialog from "./components/ProfileSetupDialog";
import { useGuestUser } from "./hooks/useGuestUser";
import { useUccoinsTracker } from "./hooks/useUccoinsTracker";
import AboutUsPage from "./pages/AboutUsPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminPanel from "./pages/AdminPanel";
import AspirantLoginPage from "./pages/AspirantLoginPage";
import CurrentAffairsPage from "./pages/CurrentAffairsPage";
import CustomerSupportPage from "./pages/CustomerSupportPage";
import DefenseNewsPage from "./pages/DefenseNewsPage";
import HomePage from "./pages/HomePage";
import PYQsPage from "./pages/PYQsPage";
import ProfilePage from "./pages/ProfilePage";
import QuizPage from "./pages/QuizPage";
import ReviewsPage from "./pages/ReviewsPage";
import SSBPreparationPage from "./pages/SSBPreparationPage";
import UccoinsDashboardPage from "./pages/UccoinsDashboardPage";

export type PageType =
  | "home"
  | "current-affairs"
  | "defense-news"
  | "ssb"
  | "quiz"
  | "admin"
  | "about"
  | "admin-login"
  | "aspirant-login"
  | "reviews"
  | "support"
  | "uccoins"
  | "profile"
  | "pyqs";

export default function App() {
  const { hasName } = useGuestUser();
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  // Initialize Uccoins tracker
  useUccoinsTracker();

  const isAdminPage = currentPage === "admin" || currentPage === "admin-login";
  const isAspirantLoginPage = currentPage === "aspirant-login";
  // Show profile setup dialog only when user has no name and is not on admin/aspirant-login pages
  const showProfileSetup = !hasName && !isAdminPage && !isAspirantLoginPage;

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col bg-background">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />

        <main className="flex-1">
          {currentPage === "home" && <HomePage onNavigate={setCurrentPage} />}
          {currentPage === "current-affairs" && <CurrentAffairsPage />}
          {currentPage === "defense-news" && <DefenseNewsPage />}
          {currentPage === "ssb" && <SSBPreparationPage />}
          {currentPage === "quiz" && <QuizPage />}
          {currentPage === "admin" && <AdminPanel />}
          {currentPage === "about" && <AboutUsPage />}
          {currentPage === "admin-login" && (
            <AdminLoginPage onNavigate={setCurrentPage} />
          )}
          {currentPage === "aspirant-login" && (
            <AspirantLoginPage onNavigate={setCurrentPage} />
          )}
          {currentPage === "reviews" && <ReviewsPage />}
          {currentPage === "support" && <CustomerSupportPage />}
          {currentPage === "uccoins" && <UccoinsDashboardPage />}
          {currentPage === "profile" && <ProfilePage />}
          {currentPage === "pyqs" && <PYQsPage />}
        </main>

        <Footer onNavigate={setCurrentPage} />

        {showProfileSetup && (
          <ProfileSetupDialog
            onClose={() => {
              // After setup, the hook re-reads localStorage automatically
              // Forcing a re-render via navigating to home if needed
            }}
          />
        )}
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
