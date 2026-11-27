import api from "./client";

export async function listProjects(params = {}) {
  const { page = 0, size = 10, sort = "prazo,DESC" } = params;
  const { data } = await api.get(`/api/projects?page=${page}&size=${size}&sort=${encodeURIComponent(sort)}`);
  return data;
}

export async function createProject(payload) {
  const { data } = await api.post("/api/projects", payload);
  return data;
}
