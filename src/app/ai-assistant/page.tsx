"use client";

import { useState } from "react";
import { portfolioAssistant } from "@/ai/flows/portfolio-assistant";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2 } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function AiAssistantPage() {
  const [portfolioContent, setPortfolioContent] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestions("");
    setError("");

    try {
      const result = await portfolioAssistant({ portfolioContent });
      setSuggestions(result.suggestions);
    } catch (err) {
      setError("An error occurred while generating suggestions. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-dvh pl-16">
      <Header />
      <main className="flex-1">
        <section className="container">
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <Wand2 className="mx-auto h-12 w-12 text-primary" />
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">AI Portfolio Assistant</h1>
              <p className="text-foreground/80 md:text-xl">
                Get AI-powered suggestions to improve your portfolio. Paste your content below.
              </p>
            </div>
            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="portfolio-content">Your Portfolio Content</Label>
                    <Textarea
                      id="portfolio-content"
                      value={portfolioContent}
                      onChange={(e) => setPortfolioContent(e.target.value)}
                      placeholder="Paste your 'About Me' section, project descriptions, skills, etc."
                      rows={10}
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" disabled={isLoading || !portfolioContent} className="w-full">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Get Suggestions"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {error && (
              <Card className="border-destructive">
                <CardHeader>
                  <CardTitle className="text-destructive">Error</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{error}</p>
                </CardContent>
              </Card>
            )}

            {suggestions && (
              <Card>
                <CardHeader>
                  <CardTitle>Suggestions for Improvement</CardTitle>
                  <CardDescription>
                    Here are some AI-generated ideas to enhance your portfolio.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                    {suggestions}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
