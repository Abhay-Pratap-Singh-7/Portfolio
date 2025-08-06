import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Code } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">Portfolio Pro</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
           <Button asChild>
              <Link href="/ai-assistant">AI Assistant</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
