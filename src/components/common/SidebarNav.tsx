import Link from "next/link";
import { personalData } from "@/lib/data";
import { SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, User, Briefcase, Mail } from "lucide-react";

export default function SidebarNav() {
    return (
        <>
            <SidebarHeader>
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={personalData.image} alt={personalData.name} />
                        <AvatarFallback>{personalData.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-semibold text-lg">{personalData.name}</span>
                        <span className="text-sm text-muted-foreground">{personalData.title}</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <Link href="/#hero" legacyBehavior passHref>
                            <SidebarMenuButton>
                                <Home />
                                <span>Home</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                         <Link href="/#about" legacyBehavior passHref>
                            <SidebarMenuButton>
                                <User />
                                <span>About</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                         <Link href="/#projects" legacyBehavior passHref>
                            <SidebarMenuButton>
                                <Briefcase />
                                <span>Projects</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                         <Link href="/#contact" legacyBehavior passHref>
                            <SidebarMenuButton>
                                <Mail />
                                <span>Contact</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
        </>
    )
}
