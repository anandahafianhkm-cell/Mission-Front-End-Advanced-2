import apiClient from "./apiClient";

export const getAllCourses = async () => (await apiClient.get("/courses")).data;
export const addCourse = async (courseData) => {
    const response = await apiClient.post("/courses", courseData);
    return response.data;
}
export const updateCourse = async (id, data) => (await apiClient.put(`/courses/${id}`, data)).data;
export const deleteCourse = async (id) => {
    console.log("Menghapus ID:", id);
    const response = await apiClient.delete(`/courses/${id}`);
    return response.data
}