'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered financial tips based on user's financial data.
 *
 * - `getFinancialTips`: A function that takes user's transaction history and budget goals to provide personalized financial advice.
 * - `FinancialTipsInput`: The input type for the `getFinancialTips` function, including transaction history and budget goals.
 * - `FinancialTipsOutput`: The output type for the `getFinancialTips` function, representing the AI-generated financial tips.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialTipsInputSchema = z.object({
  transactionHistory: z.string().describe('A detailed record of the user\'s past financial transactions, including dates, amounts, and categories.'),
  budgetGoals: z.string().describe('The user\'s specified budget goals for various categories, such as dining, shopping, and utilities.'),
});
export type FinancialTipsInput = z.infer<typeof FinancialTipsInputSchema>;

const FinancialTipsOutputSchema = z.object({
  tips: z.string().describe('AI-generated financial tips tailored to the user\'s spending habits and budget goals.'),
});
export type FinancialTipsOutput = z.infer<typeof FinancialTipsOutputSchema>;

export async function getFinancialTips(input: FinancialTipsInput): Promise<FinancialTipsOutput> {
  return financialTipsFlow(input);
}

const financialTipsPrompt = ai.definePrompt({
  name: 'financialTipsPrompt',
  input: {schema: FinancialTipsInputSchema},
  output: {schema: FinancialTipsOutputSchema},
  prompt: `You are an AI financial advisor. Analyze the following transaction history and budget goals to provide personalized financial tips to the user.

Transaction History: {{{transactionHistory}}}
Budget Goals: {{{budgetGoals}}}

Based on this information, provide concise and actionable financial tips to help the user optimize their budget and make informed financial decisions.`,
});

const financialTipsFlow = ai.defineFlow(
  {
    name: 'financialTipsFlow',
    inputSchema: FinancialTipsInputSchema,
    outputSchema: FinancialTipsOutputSchema,
  },
  async input => {
    const {output} = await financialTipsPrompt(input);
    return output!;
  }
);
