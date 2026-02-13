"use client";

import { DayPlan, Activity } from "@/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sunrise, Sun, Moon, Hotel, DollarSign, Clock, MapPin } from "lucide-react";

function ActivityItem({ activity }: { activity: Activity }) {
  const typeColors: Record<string, string> = {
    attraction: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    restaurant: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    activity: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    transport: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    hotel: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  };

  return (
    <div className="flex gap-4 rounded-lg border p-3 transition-colors hover:bg-muted/50">
      <div className="flex w-20 shrink-0 flex-col items-center justify-center text-center">
        <span className="text-sm font-semibold">{activity.time}</span>
        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {activity.duration}
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-medium">{activity.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{activity.description}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="outline" className={typeColors[activity.type] || ""}>
              {activity.type}
            </Badge>
            {activity.cost !== undefined && activity.cost > 0 && (
              <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                <DollarSign className="h-3 w-3" />
                {activity.cost}
              </span>
            )}
          </div>
        </div>
        {activity.coordinates && (
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{activity.coordinates[0].toFixed(4)}, {activity.coordinates[1].toFixed(4)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function TimeSection({ title, icon: Icon, activities }: { title: string; icon: React.ElementType; activities: Activity[] }) {
  if (activities.length === 0) return null;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
        <Icon className="h-4 w-4" />
        {title}
      </div>
      {activities.map((activity, idx) => (
        <ActivityItem key={idx} activity={activity} />
      ))}
    </div>
  );
}

export function DayCard({ dayPlan }: { dayPlan: DayPlan }) {
  return (
    <Accordion type="single" collapsible defaultValue={dayPlan.day === 1 ? "day" : undefined}>
      <AccordionItem value="day" className="border rounded-lg">
        <AccordionTrigger className="px-4 py-3 hover:no-underline">
          <div className="flex w-full items-center justify-between pr-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {dayPlan.day}
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Day {dayPlan.day}{dayPlan.city ? ` — ${dayPlan.city}` : ""}</h3>
                <p className="text-xs text-muted-foreground">
                  {dayPlan.morning.length + dayPlan.afternoon.length + dayPlan.evening.length} activities
                </p>
              </div>
            </div>
            <Badge variant="outline" className="gap-1">
              <DollarSign className="h-3 w-3" />
              ${dayPlan.estimatedCost}
            </Badge>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 pt-2">
              <TimeSection title="Morning" icon={Sunrise} activities={dayPlan.morning} />
              <TimeSection title="Afternoon" icon={Sun} activities={dayPlan.afternoon} />
              <TimeSection title="Evening" icon={Moon} activities={dayPlan.evening} />
              {dayPlan.hotel && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <Hotel className="h-4 w-4" />
                    Accommodation
                  </div>
                  <ActivityItem activity={dayPlan.hotel} />
                </div>
              )}
            </CardContent>
          </Card>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
