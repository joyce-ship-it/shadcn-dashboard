"use client";
import React from "react";
import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: "username must be atleast 2 characters." })
    .max(50, { message: "username must not exceed 50 characters." }),

  email: z.string().email({ message: "please enter a valid email !" }),
  phone: z
    .string()
    .min(10, { message: "Phone number should be 10 digits long" })
    .max(10, { message: "Phone number should be 10 digits long" }),

  role: z.enum(["admin", "user"]),
  location: z
    .string()
    .min(2, { message: "location should be at least 2 characters" }),
});

export default function EditUser() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "John Maine",
      email: "JohnMaine@mail.com",
      role: "admin",
      location: "new york",
      phone: "234677876",
    },
  });
  return (
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Are you absolutely sure?</SheetTitle>
        <SheetDescription>
          <Form {...form}>
            <form className="space-y-8">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => {
                  return (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input placeholder="shadcn" {...field} />
                      </FormControl>
                      <FormDescription>
                        This is your public display name.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              ></FormField>
            </form>
          </Form>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  );
}
