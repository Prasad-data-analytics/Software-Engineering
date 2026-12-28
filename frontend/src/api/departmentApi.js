import api from "./client";

export const getDepartments = async () => {
  const response = await api.get("/departments");
  return response.data;
};

export const createDepartment = async (department) => {
  const response = await api.post(
    "/departments",
    department
  );

  return response.data;
};