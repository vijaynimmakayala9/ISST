import client from "../../api/axiosInstance";

export async function getAdminProfile(signal) {
  const { data } = await client.get("/api/admin/profile", { signal });
  if (data?.success === false || !data?.admin) {
    throw new Error(data?.message || "Admin profile is unavailable.");
  }
  return data.admin;
}
