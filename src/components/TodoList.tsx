"use client";
import React from "react";
import { ScrollArea } from "./ui/scroll-area";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";

export default function TodoList() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <h1 className="mb-3 font-medium text-lg">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger onClick={() => setOpen(true)} asChild>
          <Button className="w-full">
            <CalendarIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent sideOffset={5}>
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="rounded-lg border"
          />
        </PopoverContent>
      </Popover>
      <ScrollArea className="h-[400px]  mt-4 ">
        {/* LIST */}
        <div className="flex flex-col gap-4">
          {Array.from({ length: 8 }, (_, index) => index).map((item) => {
            return (
              <Card key={item} className="p-2 ">
                <div className="flex items-center gap-4 p-2">
                  <Checkbox id={`${item}`} />
                  <Label
                    htmlFor={`${item}`}
                    className="text-sm text-muted-foreground"
                  >
                    Accept terms and conditions
                  </Label>
                </div>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
