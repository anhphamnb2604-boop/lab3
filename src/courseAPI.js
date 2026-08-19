import axios from "axios";

const API_URL= 'http://localhost:9000/courses';

export const fetchCourse = async () => {
    const response = await axios.get(API_URL);
    return response.data;
}
export const addCourseAPI = async (newClass) =>{
    const response = await axios.post(API_URL, newClass);
    return response.data;
}
export const updateCourse = async (id, updatedCourseData) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedCourseData);
  return response.data;
}
export const deleteClassAPI = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
}
export const fetchCourseById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
}
;
