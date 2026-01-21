import api from "./axios";

export const getCourses = () => api.get("courses/");
export const getCourseDetail = (id) => api.get(`courses/${id}/`);