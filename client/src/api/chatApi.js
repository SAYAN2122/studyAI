import api from "../services/api";

export const getChats = () => {
  return api.get("/chats");
};

export const createChat = () => {
  return api.post("/chats");
};

export const getChat = (id) => {
  return api.get(`/chats/${id}`);
};

export const deleteChat = (id) => {
  return api.delete(`/chats/${id}`);
};