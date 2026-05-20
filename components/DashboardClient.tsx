"use client";

import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardClient({
  initialLogs,
}: {
  initialLogs: any[];
}) {
  const [logs, setLogs] = useState(initialLogs);

  useEffect(() => {
    const socket = io();

    socket.on("new-trash-log", (log) => {
      setLogs((prev) => [log, ...prev].slice(0, 50));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const chartData = useMemo(() => {
    const map: Record<string, number> = {};

    logs.forEach((log) => {
      map[log.className] = (map[log.className] || 0) + 1;
    });

    return Object.entries(map).map(([name, count]) => ({
      name,
      count,
    }));
  }, [logs]);

  return (
    <main className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Smart Trash Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">จำนวนข้อมูล</p>
          <h2 className="text-3xl font-bold">{logs.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">ระดับถังล่าสุด</p>
          <h2 className="text-3xl font-bold">
            {logs[0]?.fillLevel ?? 0}%
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">ประเภทล่าสุด</p>
          <h2 className="text-3xl font-bold">
            {logs[0]?.className ?? "-"}
          </h2>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h2 className="text-xl font-bold mb-4">
          จำนวนขยะแยกตามประเภท
        </h2>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">ข้อมูลล่าสุด</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ประเภท</th>
              <th className="border p-2">ความมั่นใจ</th>
              <th className="border p-2">น้ำหนัก</th>
              <th className="border p-2">ระดับถัง</th>
              <th className="border p-2">เวลา</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log._id}>
                <td className="border p-2">{log.className}</td>
                <td className="border p-2">{log.confidence}</td>
                <td className="border p-2">{log.weight}</td>
                <td className="border p-2">{log.fillLevel}%</td>
                <td className="border p-2">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
