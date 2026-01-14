export default function UserTable({ users, onApprove }) {
  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">User</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-t">
            <td className="p-3">{u.name}</td>
            <td>{u.status}</td>
            <td>
              {u.status === "Pending" && (
                <button
                  onClick={() => onApprove(u.id)}
                  className="text-green-600"
                >
                  Approve
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
