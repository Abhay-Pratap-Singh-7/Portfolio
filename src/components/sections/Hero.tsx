import { personalData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import CollisionAnimation from "./CollisionAnimation";

export default function Hero() {
  return (
    <section id="hero-content" className="w-full h-full flex justify-center items-center relative">
       <CollisionAnimation />
      <div className="text-center z-10">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            {personalData.name}
          </h1>
          <p className="max-w-[700px] text-foreground/80 md:text-xl">
            {personalData.title}
          </p>
          <Button asChild size="lg">
            <Link href="#contact">
              Get in Touch <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
