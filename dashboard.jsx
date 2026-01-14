import { useEffect, useState } from "react";
import { apiClient } from "../api/apiClient";
import StatsCard from "../components/StatsCard";
import UserTable from "../components/UserTable";
import ProgressChart from "../components/ProgressChart";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);

  useEffect(() => {
    apiClient.getStats().then(setStats);
    apiClient.getUsers().then(setUsers);
  }, []);

  const approveUser = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: "Approved" } : u
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <StatsCard title="Total Users" value={stats.total} />
        <StatsCard title="Approved" value={stats.approved} />
        <StatsCard title="Pending" value={stats.pending} />
      </div>

      <ProgressChart approved={stats.approved || 0} total={stats.total || 1} />

      <UserTable users={users} onApprove={approveUser} />
    </div>
  );
}
