
export const isAdminAuthenticated = () => {
  return !!localStorage.getItem("admin-token");
};
