import axiosClient from "./axiosClient";

const contactsApi = {
  getAll: () => axiosClient.get("/contacts"),
  getById: (id) => axiosClient.get(`/contacts/${id}`),
  create: (data) => axiosClient.post("/contacts", data),
  update: (id, data) => axiosClient.put(`/contacts/${id}`, data),
  remove: (id) => axiosClient.delete(`/contacts/${id}`)
};

export default contactsApi;
