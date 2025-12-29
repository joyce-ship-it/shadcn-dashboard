"use client";
import CardList from "@/components/CardList";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { Apple, BadgeCheck, Newspaper, Sun, TrendingUp } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import React from "react";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

export default function UserPage() {
  return (
    <div className="pb-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>userName</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* {CONTAINER} */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* USER-badge Container */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <h1 className="text-xl font-semibold">User Badges</h1>
            <div className="flex gap-4 mt-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={36}
                    className="p-2 bg-red-400/30 rounded-full border-red-400 border-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified User</h1>
                  <p className="text-muted-foreground text-sm">
                    This user has been verified
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Newspaper
                    size={36}
                    className="p-2 bg-green-400/30 rounded-full border-green-400 border-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Newspaper reader</h1>
                  <p className="text-muted-foreground text-sm">
                    This user is an avid reader
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Sun
                    size={36}
                    className="p-2 bg-yellow-400/30 rounded-full border-yellow-400 border-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Sunlight afficionado</h1>
                  <p className="text-muted-foreground text-sm">
                    This user likes the sun
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Apple
                    size={36}
                    className="p-2 bg-orange-400/30 rounded-full border-orange-400 border-1"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified Apple User</h1>
                  <p className="text-muted-foreground text-sm">
                    This user loves using apple products
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* info Container */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>
            </div>
            <div className="space-y-4 mt-4">
              <div className="flex mt-2 gap-2 flex-col">
                <p className="text-sm text-muted-foreground">
                  Profile Completion
                </p>
                <Progress value={88} className="" />
                <div className="flex items-center space-x-4 text-sm">
                  <span className="font-bold">User name:</span>
                  <span>John Maine</span>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="font-bold">Email:</span>
                  <span>JohnMaine@mail.com</span>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="font-bold">Role:</span>
                  <Badge>Admin</Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="font-bold">Phone no:</span>
                  <span>
                    <span>+</span>234677876
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Joined Jun 20, 2025
                </p>
              </div>
            </div>
          </div>
          {/* card list Container */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <CardList title="recent transaction" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* USER CARD CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <div className="flex gap-2 items-center">
              <Avatar className="size-11">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="John Maine"
                ></AvatarImage>
                <AvatarFallback>JM</AvatarFallback>
              </Avatar>
              <span className="text-lg font-semibold">John Maine</span>
            </div>
            <p className="text-sm text-muted-foreground p-2">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod
              dolorem hic reiciendis, distinctio mollitia ducimus, provident
              nemo necessitatibus eius impedit voluptates nam iste quis
              veritatis! Velit, laudantium commodi. Optio, cumque molestias
              ducimus consectetur consequatur nemo rem alias? Voluptatibus
              pariatur in ea cupiditate, alias nemo.
            </p>
          </div>
          {/* Chart CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <h1>Line Chart</h1>
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                  left: 12,
                  right: 12,
                }}
              >
                <CartesianGrid vertical={true} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <Line
                  dataKey="desktop"
                  type="monotone"
                  stroke="var(--color-desktop)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  dataKey="mobile"
                  type="monotone"
                  stroke="var(--color-mobile)"
                  strokeWidth={2}
                  dot={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
              </LineChart>
            </ChartContainer>
            <div className="text-lg mt-4">
              <div className="flex items-center gap-2 leading-none font-medium">
                Trending up by 5.2% this month{" "}
                <TrendingUp className="h-4 w-4" />
              </div>
              <div className="text-muted-foreground flex items-center gap-2 leading-none text-sm mt-2">
                Showing total visitors for the last 6 months
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// chart data and config

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;
