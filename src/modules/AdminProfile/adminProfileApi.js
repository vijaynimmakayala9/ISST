import client from "../../api/axiosInstance";

export async function getAdminProfile(signal) {
  const { data } = await client.get("/api/admin/profile", { signal });
  if (data?.success === false || !data?.admin) {
    throw new Error(data?.message || "Admin profile is unavailable.");
  }
  return data.admin;
}

export async function updateAdminProfile(name) {
  const { data } = await client.put("/api/admin/updateprofile", { name });
  if (!data?.success || !data.admin) {
    throw new Error(data?.message || "Failed to update profile.");
  }
  return data.admin;
}

export async function changeAdminPassword(currentPassword, newPassword) {
  const { data } = await client.patch("/api/admin/change-password", {
    currentPassword,
    newPassword,
  });
  if (!data?.success) {
    throw new Error(data?.message || "Failed to change password.");
  }
  return data.message || "Password changed successfully.";
}