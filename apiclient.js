export const apiClient = {
  getUsers: async () => {
    return [
      { id: 1, name: "Rahul", status: "Pending" },
      { id: 2, name: "Sneha", status: "Approved" },
    ];
  },

  getStats: async () => {
    return {
      total: 20,
      approved: 14,
      pending: 6,
    };
  },
};
