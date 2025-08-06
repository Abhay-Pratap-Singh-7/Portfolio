"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Home, User, Briefcase, Mail } from "lucide-react";
import { personalData } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeSwitcher } from "./ThemeSwitcher";


const navItems = [
    { href: "#hero", icon: Home, label: "Home" },
    { href: "#about", icon: User, label: "About" },
    { href: "#projects", icon: Briefcase, label: "Projects" },
    { href: "#contact", icon: Mail, label: "Contact" },
]

export default function HorizontalNav() {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const targetElement = document.getElementById(targetId.substring(1));
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
        }
    };

    return (
        <TooltipProvider>
            <nav className="fixed top-0 left-0 h-screen w-16 bg-card border-r flex flex-col items-center justify-between py-4 z-50">
                <div className="flex flex-col items-center gap-4">
                     <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")}>
                        <Avatar>
                            <AvatarImage src={personalData.image} alt={personalData.name} />
                            <AvatarFallback>{personalData.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </a>
                </div>
                <div className="flex flex-col items-center gap-4">
                    {navItems.map((item) =>(
                        <Tooltip key={item.label}>
                            <TooltipTrigger asChild>
                                <Button asChild variant="ghost" size="icon">
                                    <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                                        <item.icon className="h-6 w-6" />
                                    </a>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                                <p>{item.label}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </div>
                <div className="flex flex-col items-center gap-4">
                   <ThemeSwitcher />
                 </div>
            </nav>
        </TooltipProvider>
    )
}
