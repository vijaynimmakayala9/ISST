import client from "../../api/axiosInstance";
export const jobApi = {
  listCategories: async () =>
    (await client.get("/api/admin/job-categories/all")).data.categories || [],
  createCategory: (payload) =>
    client.post("/api/admin/job-categories/create", payload),
  updateCategory: (payload) =>
    client.patch("/api/admin/job-categories/update", payload),
  deleteCategory: (categoryId) =>
    client.delete("/api/admin/job-categories/delete", {
      data: { categoryId },
    }),
  list: async (params) => {
    const { data } = await client.get("/api/admin/jobs/all", { params });
    return { rows: data.jobs || [], total: data.total || 0 };
  },
  get: async (id) =>
    (await client.get(`/api/admin/jobs/${encodeURIComponent(id)}`)).data.job,
  create: (payload) => client.post("/api/admin/jobs/create", payload),
  update: (payload) => client.patch("/api/admin/jobs/update", payload),
  remove: (jobId) =>
    client.delete("/api/admin/jobs/delete", { data: { jobId } }),
};
