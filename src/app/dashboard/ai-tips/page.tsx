
"use client";

import { useState, useEffect } from "react";
import { useForm, useFormState } from "react-hook-form";
import { getFinancialTips, FinancialTipsInput } from "@/ai/flows/ai-powered-financial-tips";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Lightbulb, Sparkles, Loader2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useData } from "@/contexts/data-context";

const formSchema = z.object({
  transactionHistory: z.string().min(10, "Please provide more transaction history."),
  budgetGoals: z.string().min(10, "Please provide more budget goals."),
});

export default function AITipsPage() {
  const [tips, setTips] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { transactions, budgets, currency, formatCurrency } = useData();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      transactionHistory: "",
      budgetGoals: "",
    },
  });

  useEffect(() => {
    const transactionHistoryForAI = transactions.map(t => 
      `- ${t.date}, ${t.description}, ${formatCurrency(t.amount)}, ${t.category}`
    ).join('\n');

    const budgetGoalsForAI = budgets.map(b => 
      `- ${b.name}: ${formatCurrency(b.limit)}/month`
    ).join('\n');

    form.reset({
      transactionHistory: transactionHistoryForAI,
      budgetGoals: budgetGoalsForAI,
    });
  }, [transactions, budgets, currency, form, formatCurrency]);


  const { isSubmitting } = useFormState({ control: form.control });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTips("");
    try {
      const result = await getFinancialTips(values);
      setTips(result.tips);
    } catch (error) {
      console.error("Error getting financial tips:", error);
      setTips("Sorry, I couldn't generate tips at the moment. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-block bg-primary/10 rounded-full p-4">
            <Lightbulb className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold font-headline mt-4">AI-Powered Financial Tips</h1>
        <p className="text-muted-foreground mt-2">
          Let our AI analyze your spending habits and provide personalized tips to help you save.
        </p>
      </div>
      
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Your Financial Data</CardTitle>
              <CardDescription>
                This is your current financial data. The AI will use it to generate tips.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="transactionHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transaction History</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={10} className="font-mono text-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budgetGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget Goals</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={6} className="font-mono text-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSubmitting || isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Tips
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {(isLoading || tips) && (
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Your Personalized Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                {tips}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
