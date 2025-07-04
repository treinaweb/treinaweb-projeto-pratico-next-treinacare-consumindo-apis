/* eslint-disable @next/next/no-img-element */
"use client";	

import { Calendar, Home, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useEffect, useState } from "react";
import { User } from "@/types/types";
import { Button } from "./ui/button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch("/api/user", {
          credentials: "include",
        });

        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    }

    fetchUser();
  }, []);

  const menuItems = [
    {icon: Home, label: "Home", href: "/"},
    {icon: Calendar, label: "Consultas", href: "/appointments"},
  ]

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST"});
    setUser(null);
    window.location.href = "/";
  }

  return (
     <div className="flex justify-between items-center mb-6">
      <h1 className="text-h1 font-extrabold selected-none drop-shadow-sm">
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl
       shadow bg-[#e6f7f1] text-[#2b6f71] font-bold text-lg
       tracking-tight">
        <Link href="/">TreinaCare</Link>
        <svg className="w-5 h-5 ml-1 text-[#2b6f71]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18s-6-4.35-6-9.14C4 5.61 6.24 4 8.09 4c1.13 0 2.13.62 2.66 1.57C11.78 4.62 12.78 4 13.91 4 15.76 4 18 5.61 18 8.86 18 13.65 10 18 10 18z"/></svg>
      </span>
      </h1>
      <div className="bg-white p-3 rounded-full">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
          <button className="flex items-center justify-center">
              <Menu className="h-6 w-6 text-primary" />
            </button>
          </SheetTrigger>
          <SheetContent className="border-l-accent px-6">
            <SheetHeader>
              <SheetTitle className="text-primary text-center">
                Menu
              </SheetTitle>
            </SheetHeader>
           {user ? (
            <>
               <div className="flex items-center gap-4 mt-2 border-b border-border pb-6">
              <div className="h-14 w-14 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover"
                  />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground">{user.name}</span>
                <span className="text-sm text-muted-foreground">{user.email}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-5">
              {menuItems.map((item) => (
                <a key={item.label}
                   href={item.href}
                   onClick={() => setOpen(false)}
                   className="flex items-center gap-3 text-lg text-primary hover:text-accent transition-colors duration-200"
                   >
                  <item.icon className="h-5 w-5 text-accent" />
                  {item.label}
                </a>
              ))}
              <button 
                   onClick={handleLogout}
                   className="flex cursor-pointer items-center gap-3 text-lg text-red-500 hover:text-red-600 transition-colors"
                   >
                  <LogOut className="h-5 w-5 text-red-500" />
                  Sair
              </button>
            </div>
            </>
           ) : (
            <div className="flex flex-col gap-4 mt-6">
              <Button asChild>
                <Link href="/login">Entrar</Link>
              </Button>
            </div>
           )} 
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}