import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


export default function SalesVsTargetChart({data}) {
  return (
    <div className="sm:w-[500px] w-[100%] sm:h-[500px] h-[400px] flex flex-col justify-center items-center mb-30 sm:mb-0">
      <h2 className="text-center xl:text-2xl text-lg xl:p-3 p-2 font-bold sm:mt-10 mt-15">
        MONTHLY SALES VS TARGET
      </h2>
      <div className=" w-[90%] h-full mt-10 ml-[-20px] sm:ml-0  font-custom2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
          // margin={{ top: 20, right: 0, left: 0, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month"
              padding={{ left: 30, right: 30 }}
              angle={-20}
              tickMargin={15}
              tick={{ fontSize: "13px" }}
              interval={0}
            />
            <YAxis tick={{ fontSize: "13px" }}
            />
            <Tooltip />
            <Legend wrapperStyle={{ marginBottom: -40 }} />
            {/* Actual Revenue Line */}
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#22C55E" // indigo-600
              strokeWidth={2}
              name="Revenue"
            />
            {/* Target Line */}
            <Line
              type="monotone"
              dataKey="target"
              stroke="#B05CFF" // orange-500
              strokeWidth={2}
              name="Target"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
