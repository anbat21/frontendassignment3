import axiosClient from "./axiosClient";

const servicesApi = {
  getAll: () => axiosClient.get("/services"),
  getById: (id) => axiosClient.get(`/services/${id}`),
  create: (data) => axiosClient.post("/services", data),
  update: (id, data) => axiosClient.put(`/services/${id}`, data),
  remove: (id) => axiosClient.delete(`/services/${id}`)
};

export default servicesApi;
