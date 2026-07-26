import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { Search, Inbox, Settings as SettingsIcon, LogOut, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileLayout({ children, title, showNav = true }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const homePath = user?.role === "provider" ? "/provider" : "/seeker";

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    cn(
      "flex flex-col items-center gap-0.5 rounded-xl px-4 py-2 text-xs font-medium transition-colors",
      isActive ? "text-primary" : "text-muted-foreground"
    );

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-lg flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-primary">UstaBul</p>
            {title && <h1 className="text-base font-bold leading-tight">{title}</h1>}
          </div>
          {user && (
            <div className="flex items-center gap-1">
              <span className="max-w-[120px] truncate text-xs text-muted-foreground">{user.full_name}</span>
              <button
                onClick={handleLogout}
                className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                aria-label="Çıkış yap"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 pb-24">{children}</main>

      {showNav && user && (
        <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-lg -translate-x-1/2 border-t bg-background/95 px-4 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur">
          <div className="flex items-center justify-around">
            <NavLink to={homePath} className={navLinkClass}>
              {user.role === "provider" ? <Inbox className="h-5 w-5" /> : <Search className="h-5 w-5" />}
              {user.role === "provider" ? "Talepler" : "Keşfet"}
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <User className="h-5 w-5" />
              Profil
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              <SettingsIcon className="h-5 w-5" />
              Ayarlar
            </NavLink>
          </div>
        </nav>
      )}
    </div>
  );
}
