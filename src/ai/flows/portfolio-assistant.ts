'use server';

/**
 * @fileOverview AI-Powered Portfolio Assistant flow that provides suggestions for improving a portfolio based on content analysis and design trends.
 *
 * - portfolioAssistant - A function that handles the portfolio improvement suggestion process.
 * - PortfolioAssistantInput - The input type for the portfolioAssistant function.
 * - PortfolioAssistantOutput - The return type for the portfolioAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioAssistantInputSchema = z.object({
  portfolioContent: z
    .string()
    .describe('The content of the portfolio, including project descriptions, about me section, and skills.'),
  designTrends: z
    .string()
    .optional()
    .describe('Optional: Current design trends to consider.'),
});

export type PortfolioAssistantInput = z.infer<typeof PortfolioAssistantInputSchema>;

const PortfolioAssistantOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('AI-powered suggestions for improving the portfolio.'),
});

export type PortfolioAssistantOutput = z.infer<typeof PortfolioAssistantOutputSchema>;

export async function portfolioAssistant(input: PortfolioAssistantInput): Promise<PortfolioAssistantOutput> {
  return portfolioAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioAssistantPrompt',
  input: {schema: PortfolioAssistantInputSchema},
  output: {schema: PortfolioAssistantOutputSchema},
  prompt: `You are an AI portfolio assistant. Analyze the provided portfolio content and suggest improvements based on content quality, completeness, and current design trends.

Portfolio Content: {{{portfolioContent}}}

Design Trends: {{{designTrends}}}

Provide specific, actionable suggestions for improvement to enhance the portfolio's overall effectiveness and appeal. Focus on content enhancements, layout improvements, and highlighting key skills and projects effectively. Return the suggestions in a concise and easy-to-understand format.
`, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  }
});

const portfolioAssistantFlow = ai.defineFlow(
  {
    name: 'portfolioAssistantFlow',
    inputSchema: PortfolioAssistantInputSchema,
    outputSchema: PortfolioAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
