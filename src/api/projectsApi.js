import axiosClient from "./axiosClient";

const projectsApi = {
  getAll: () => axiosClient.get("/projects"),
  getById: (id) => axiosClient.get(`/projects/${id}`),
  create: (data) => axiosClient.post("/projects", data),
  update: (id, data) => axiosClient.put(`/projects/${id}`, data),
  remove: (id) => axiosClient.delete(`/projects/${id}`)
};

export default projectsApi;
