
"use client"

import { useState, useRef, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { expenseCategories } from "@/lib/data"
import type { Transaction } from "@/lib/data"
import { useData } from "@/contexts/data-context"

const formSchema = z.object({
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  amount: z.coerce.number().positive({
    message: "Amount must be a positive number.",
  }),
  category: z.string().min(1, { message: "Please select a category." }),
  date: z.date(),
  notes: z.string().optional(),
})

type TransactionSheetProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    transaction: Transaction | null;
}

export function AddExpenseSheet({ open, onOpenChange, transaction: transactionToEdit }: TransactionSheetProps) {
  const { toast } = useToast()
  const { addTransaction, editTransaction, currency, convertFromUSD } = useData()
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const datePickerRef = useRef<HTMLDivElement>(null);
  
  const isEditMode = !!transactionToEdit;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      amount: 0,
      category: "",
      date: new Date(),
      notes: "",
    },
  })
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setDatePickerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [datePickerRef]);

  useEffect(() => {
    if (open) {
        if (isEditMode) {
            const categoryValue = expenseCategories.find(c => c.label === transactionToEdit.category)?.value || '';
            form.reset({
                description: transactionToEdit.description,
                amount: Math.abs(convertFromUSD(transactionToEdit.amount)),
                category: categoryValue,
                date: new Date(transactionToEdit.date),
                notes: transactionToEdit.notes || "",
            });
        } else {
            form.reset({
                description: "",
                amount: 0,
                category: "",
                date: new Date(),
                notes: "",
            });
        }
    }
  }, [open, transactionToEdit, isEditMode, form, currency, convertFromUSD]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    const transactionData = { ...values, id: transactionToEdit?.id };

    if (isEditMode && transactionToEdit) {
        editTransaction({ ...values, id: transactionToEdit.id });
        toast({ title: "Transaction Updated", description: `${values.description} has been successfully updated.` });
    } else {
        addTransaction(values);
        toast({ title: "Transaction Added", description: `${values.description} has been successfully added.` });
    }
    
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{isEditMode ? 'Edit Transaction' : 'Add a New Transaction'}</SheetTitle>
          <SheetDescription>
            {isEditMode ? 'Update the details of your transaction.' : "Fill in the details of your income or expense. Click save when you're done."}
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-6">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Coffee with a friend" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0.00" {...field} step="0.01"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {expenseCategories.map(category => (
                         <SelectItem key={category.value} value={category.value}>
                            <div className="flex items-center gap-2">
                               {category.icon && <category.icon className="h-4 w-4 text-muted-foreground"/>}
                               <span>{category.label}</span>
                            </div>
                         </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date</FormLabel>
                  <div className="relative" ref={datePickerRef}>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                          onClick={() => setDatePickerOpen(!datePickerOpen)}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                      {datePickerOpen && (
                         <div className="absolute z-10 mt-1 w-auto rounded-md border bg-card p-0 shadow-lg">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={(date) => {
                                if (date) field.onChange(date)
                                setDatePickerOpen(false)
                                }}
                                disabled={(date) =>
                                date > new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                            />
                         </div>
                      )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Add any relevant notes..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2 pt-4">
                 <Button variant="ghost" type="button" onClick={() => onOpenChange(false)}>Cancel</Button>
                 <Button type="submit">{isEditMode ? 'Save Changes' : 'Save'}</Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}
