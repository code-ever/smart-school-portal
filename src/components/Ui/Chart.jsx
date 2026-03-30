import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Chart = () => {
  const data = [
    { name: "Nursery", totalStudent: 50 },
    { name: "Primary 1", totalStudent: 80 },
    { name: "Primary 2", totalStudent: 65 },
    { name: "Primary 3", totalStudent: 70 },
    { name: "Primary 4", totalStudent: 55 },
    { name: "Primary 5", totalStudent: 60 },
    { name: "Primary 6", totalStudent: 45 },
  ];

  const COLORS = ["#3B82F6", "#22C55E", "#A855F7", "#F59E0B", "#EF4444", "#14B8A6", "#6366F1"];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border mt-6 m-4">
      <p className="text-lg font-semibold mb-4 text-gray-700">
        Student Enrollment by Level
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="totalStudent"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;