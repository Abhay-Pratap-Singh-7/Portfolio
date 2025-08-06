import Image from "next/image";
import { personalData, skills } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import FallingDotsAnimation from "./FallingDotsAnimation";

export default function About() {
  return (
    <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pl-32 relative">
       <FallingDotsAnimation />
      <div className="space-y-6 z-10">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">About Me</h2>
          <p className="text-foreground/80 leading-relaxed">
            {personalData.bio}
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-tighter font-headline">My Skills</h3>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <Card key={skill.name} className="flex items-center gap-3 p-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-secondary/50 backdrop-blur-sm">
                <CardContent className="p-0">
                  <skill.icon className="w-6 h-6 text-primary" />
                </CardContent>
                <span className="font-medium">{skill.name}</span>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-center z-10">
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-lg border-4 border-primary">
          <Image
            src={personalData.image}
            alt={personalData.name}
            data-ai-hint={personalData.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
