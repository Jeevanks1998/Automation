export default function ApprovalModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-80">
        <h3 className="font-semibold mb-4">Confirm Approval</h3>
        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Cancel</button>
          <button
            onClick={onConfirm}
            className="bg-green-600 text-white px-4 py-1 rounded"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}
