/* async function getTrashLogs() {
  const res = await fetch("http://localhost:3000/api/trash-logs", {
    cache: "no-store",
  });

  return res.json();
}

export default async function HomePage() {
  const logs = await getTrashLogs();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Smart Trash Dashboard
      </h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ประเภทขยะ</th>
            <th className="border p-2">ความมั่นใจ</th>
            <th className="border p-2">น้ำหนัก</th>
            <th className="border p-2">ระดับถัง</th>
            <th className="border p-2">เวลา</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log: any) => (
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
    </main>
  );
} */

import DashboardClient from "@/components/DashboardClient";

async function getLogs() {
  const res = await fetch("http://localhost:3000/api/trash-logs", {
    cache: "no-store",
  });

  return res.json();
}

export default async function HomePage() {
  const logs = await getLogs();

  return <DashboardClient initialLogs={logs} />;
}