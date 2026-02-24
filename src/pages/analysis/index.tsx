import { Bar, BarChart, CartesianGrid, Legend, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useLocation } from "react-router";
import NotFound from "../not-found";

const chartConfig = {
  value: {
    label: "Salary",
    color: "var(--hero-bg)",
  },
} satisfies ChartConfig;

export default function Analysis() {
  const { state } = useLocation();
  if (!state) return <NotFound />;
  const { chartData } = state;
  console.log(chartData);
  return (
    <>
      <section className="min-h-[calc(100vh-10rem)] w-full">
        <h1 className="text-4xl font-extrabold mb-2">
            Salaries of Employees
        </h1>
        <ChartContainer config={chartConfig} className="bg-highlight px-4 py-2 rounded-2xl">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
              formatter={(value) => `Salary : \$${value}`}
            />
            <Bar dataKey="value" fill="var(--chart-5)" radius={8} />
            <YAxis dataKey={"value"}/>
            <Legend align="left" verticalAlign="top" fontSize={28}/>
          </BarChart>
        </ChartContainer>
      </section>
    </>
  );
}
