import axios from "./axios";

export const getChats = () =>
  axios.get("/api/chats");

export const createChat = () =>
  axios.post("/api/chats");

export const getChat = (id) =>
  axios.get(`/api/chats/${id}`);

export const deleteChat = (id) =>
  axios.delete(`/api/chats/${id}`);