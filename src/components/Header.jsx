import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Globe, Sun, Moon, User, LogOut, Settings, MessageCircle } from "lucide-react";
import { useClayTheme } from "../config/clayTheme";

const Header = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useClayTheme();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="bg-zinc-900 text-white sticky top-0 z-50">
    </header>
  );
};

export default Header;
