import React from "react";
import { motion } from "framer-motion";
import { Home, Settings, Bell, User, LogIn, UserPlus, Heart, MessageCircle, Languages, Building, Plus, List, Shield } from "lucide-react";
import { useClayTheme } from "../config/clayTheme";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/Badge";
import { useLanguage } from "../contexts/LanguageContext";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useState, useEffect } from "react";

const menuItems = [{
  icon: <Home className="h-5 w-5" />,
  label: "Home",
  href: "/",
  gradient: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)",
  iconColor: "text-blue-500"
}];

const itemVariants = {
  initial: {
    rotateX: 0,
    opacity: 1
  },
  hover: {
    rotateX: -90,
    opacity: 0
  }
};

const backVariants = {
  initial: {
    rotateX: 90,
    opacity: 0
  },
  hover: {
    rotateX: 0,
    opacity: 1
  }
};

const glowVariants = {
  initial: {
    opacity: 0,
    scale: 0.8
  },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: {
        duration: 0.5,
        ease: "easeInOut"
      },
      scale: {
        duration: 0.5,
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    }
  }
};

const navGlowVariants = {
  initial: {
    opacity: 0
  },
  hover: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  }
};

const sharedTransition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  duration: 0.5
};

export function MenuBar() {
  const { theme } = useClayTheme();
  const { user, profile, signOut } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const isDarkTheme = theme === "dark";
  
  // KYC status state
  const [kycStatus, setKycStatus] = useState('none');
  const [canCreateListings, setCanCreateListings] = useState(false);

  // Check KYC status when user/profile changes
  useEffect(() => {
    const checkKycStatus = async () => {
      if (!user || !profile) {
        setKycStatus('none');
        setCanCreateListings(false);
        return;
      }

      try {
        // Mock implementation - replace with Firebase queries
        console.log('Mock KYC status check for user:', profile.id);
        setKycStatus('none');
        setCanCreateListings(false);
      } catch (error) {
        console.error('Error checking KYC status:', error);
      }
    };

    checkKycStatus();
  }, [user, profile]);

  return (
    <motion.nav 
      initial="initial" 
      whileHover="hover" 
      className="w-full max-w-6xl mx-auto px-6 py-2 rounded-2xl bg-gray-800/70 backdrop-blur-md border border-border/40 shadow-lg relative overflow-hidden"
    >
      <motion.div 
        className={`absolute -inset-2 bg-gradient-radial from-transparent ${isDarkTheme ? "via-blue-400/30 via-30% via-purple-400/30 via-60% via-red-400/30 via-90%" : "via-blue-400/20 via-30% via-purple-400/20 via-60% via-red-400/20 via-90%"} to-transparent rounded-3xl z-0 pointer-events-none`} 
        variants={navGlowVariants} 
      />
      <ul className="flex items-center justify-between relative z-10">
        {menuItems.map((item, index) => (
          <motion.li key={item.label} className="relative">
            <motion.div 
              className="block rounded-xl overflow-visible group relative" 
              style={{ perspective: "600px" }} 
              whileHover="hover" 
              initial="initial"
            >
              <motion.div 
                className="absolute inset-0 z-0 pointer-events-none" 
                variants={glowVariants} 
                style={{
                  background: item.gradient,
                  opacity: 0,
                  borderRadius: "16px"
                }} 
              />
              <motion.div 
                className="flex items-center gap-2 px-4 py-2 relative z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl" 
                variants={itemVariants} 
                transition={sharedTransition} 
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "center bottom"
                }}
              >
                <Link to={item.href} className="flex items-center gap-2">
                  <span className={`transition-colors duration-300 group-hover:${item.iconColor} text-foreground`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              </motion.div>
              <motion.div 
                className="flex items-center gap-2 px-4 py-2 absolute inset-0 z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl" 
                variants={backVariants} 
                transition={sharedTransition} 
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "center top",
                  rotateX: 90
                }}
              >
                <Link to={item.href} className="flex items-center gap-2">
                  <span className={`transition-colors duration-300 group-hover:${item.iconColor} text-foreground`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.li>
        ))}
        
        {/* Language Toggle */}
        <motion.li className="relative">
          <motion.div 
            className="block rounded-xl overflow-visible group relative" 
            style={{ perspective: "600px" }} 
            whileHover="hover" 
            initial="initial"
          >
            <motion.div 
              className="absolute inset-0 z-0 pointer-events-none" 
              variants={glowVariants} 
              style={{
                background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(22,163,74,0.06) 50%, rgba(21,128,61,0) 100%)",
                opacity: 0,
                borderRadius: "16px"
              }} 
            />
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 relative z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl cursor-pointer" 
              variants={itemVariants} 
              transition={sharedTransition} 
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "center bottom"
              }} 
              onClick={toggleLanguage}
            >
              <Languages className="h-4 w-4 transition-colors duration-300 group-hover:text-green-500" />
              <span className="text-xs font-medium">{language.toUpperCase()}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 absolute inset-0 z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl cursor-pointer" 
              variants={backVariants} 
              transition={sharedTransition} 
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "center top",
                rotateX: 90
              }} 
              onClick={toggleLanguage}
            >
              <Languages className="h-4 w-4 transition-colors duration-300 group-hover:text-green-500" />
              <span className="text-xs font-medium">{language.toUpperCase()}</span>
            </motion.div>
          </motion.div>
        </motion.li>
        
        {/* User Avatar Dropdown */}
        <motion.li className="relative ml-2">
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <motion.div 
                className="block rounded-xl overflow-visible group relative" 
                style={{ perspective: "600px" }} 
                whileHover="hover" 
                initial="initial"
              >
                <motion.div 
                  className="absolute inset-0 z-0 pointer-events-none" 
                  variants={glowVariants} 
                  style={{
                    background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(147,51,234,0.06) 50%, rgba(126,34,206,0) 100%)",
                    opacity: 0,
                    borderRadius: "16px"
                  }} 
                />
                <motion.div 
                  className="flex items-center gap-2 px-4 py-2 relative z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl" 
                  variants={itemVariants} 
                  transition={sharedTransition} 
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "center bottom"
                  }}
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="text-xs">
                      {user ? profile?.full_name?.[0] || user.email?.[0]?.toUpperCase() : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <span>{user ? "Account" : "Account"}</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2 px-4 py-2 absolute inset-0 z-10 bg-transparent text-muted-foreground group-hover:text-foreground transition-colors rounded-xl" 
                  variants={backVariants} 
                  transition={sharedTransition} 
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "center top",
                    rotateX: 90
                  }}
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="text-xs">
                      {user ? profile?.full_name?.[0] || user.email?.[0]?.toUpperCase() : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <span>{user ? "Account" : "Account"}</span>
                </motion.div>
              </motion.div>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent className="w-56 bg-gray-800/70 backdrop-blur-md border border-border/40" align="end">
              {!user ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link to="/auth/login" className="flex items-center gap-2 cursor-pointer">
                      <LogIn className="h-4 w-4" />
                      Sign In
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/auth/register" className="flex items-center gap-2 cursor-pointer">
                      <UserPlus className="h-4 w-4" />
                      Sign Up
                    </Link>
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  
                  {/* Dashboard Options */}
                  {profile?.role === 'admin' && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="flex items-center gap-2 cursor-pointer">
                        <Shield className="h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  
                  {(profile?.role === 'buyer' || profile?.role === 'owner' || profile?.role === 'agent') && (
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <User className="h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  
                  {(profile?.role === 'owner' || profile?.role === 'agent') && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard/seller/listings" className="flex items-center gap-2 cursor-pointer">
                          <List className="h-4 w-4" />
                          My Listings
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/dashboard/seller/reservations" className="flex items-center gap-2 cursor-pointer">
                          <Bell className="h-4 w-4" />
                          Reservations
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/inbox" className="flex items-center gap-2 cursor-pointer">
                      <MessageCircle className="h-4 w-4" />
                      Messages
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/favorites" className="flex items-center gap-2 cursor-pointer">
                      <Heart className="h-4 w-4" />
                      My Favorites
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/kyc" className="flex items-center gap-2 cursor-pointer">
                      <Shield className="h-4 w-4" />
                      <span>ID Verification</span>
                      <Badge 
                        variant={
                          kycStatus === 'approved' ? 'default' :
                          kycStatus === 'pending' ? 'secondary' :
                          kycStatus === 'rejected' ? 'destructive' : 'outline'
                        } 
                        className="ml-auto text-xs"
                      >
                        {kycStatus === 'approved' ? 'Verified' :
                         kycStatus === 'pending' ? 'Pending' :
                         kycStatus === 'rejected' ? 'Rejected' : 'Required'}
                      </Badge>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link 
                      to="/properties" 
                      className={`flex items-center gap-2 cursor-pointer ${!canCreateListings ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      <Building className="h-4 w-4" />
                      My Properties
                      {!canCreateListings && (
                        <Badge variant="outline" className="ml-auto text-xs">
                          KYC Required
                        </Badge>
                      )}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link 
                      to="/wizard" 
                      className={`flex items-center gap-2 cursor-pointer ${!canCreateListings ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      <Plus className="h-4 w-4" />
                      Add Property
                      {!canCreateListings && (
                        <Badge variant="outline" className="ml-auto text-xs">
                          KYC Required
                        </Badge>
                      )}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log("Sign out clicked - starting process");
                      
                      const handleSignOut = async () => {
                        try {
                          console.log("Calling signOut function...");
                          await signOut();
                          console.log("Sign out successful - user should be logged out");
                          // Force a page refresh to ensure clean state
                          window.location.href = "/";
                        } catch (error) {
                          console.error("Sign out failed:", error);
                        }
                      };
                      
                      handleSignOut();
                    }} 
                    className="flex items-center gap-2 cursor-pointer text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/20 transition-colors"
                  >
                    <LogIn className="h-4 w-4 rotate-180" />
                    Sign Out
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.li>
      </ul>
    </motion.nav>
  );
}