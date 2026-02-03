import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Icons } from "@/components/icons";
import { budgets } from "@/lib/data";
import { cn } from "@/lib/utils";
import { PlusCircle } from "lucide-react";

export default function BudgetsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Budgets</h1>
          <p className="text-muted-foreground">
            Manage your monthly budgets and track your spending.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Budget
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const percentage = (budget.spent / budget.limit) * 100;
          const remaining = budget.limit - budget.spent;
          const Icon = Icons[budget.icon];

          let progressColorClass = "bg-primary";
          if (percentage > 90) {
            progressColorClass = "bg-destructive";
          } else if (percentage > 75) {
            progressColorClass = "bg-yellow-500";
          }

          return (
            <Card key={budget.id} className="flex flex-col">
              <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                <div className="p-3 rounded-full bg-primary/10">
                   {Icon && <Icon className="h-6 w-6 text-primary" />}
                </div>
                <div className="flex-1">
                  <CardTitle>{budget.name}</CardTitle>
                  <CardDescription>
                    Spent {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(budget.spent)} of {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(budget.limit)}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <Progress value={percentage} className="h-2" indicatorClassName={progressColorClass} />
              </CardContent>
              <CardFooter className="pt-4">
                <p className={cn("text-sm font-medium", remaining < 0 ? "text-destructive" : "text-muted-foreground")}>
                  {remaining >= 0
                    ? `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(remaining)} left`
                    : `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(remaining))} over budget`}
                </p>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
