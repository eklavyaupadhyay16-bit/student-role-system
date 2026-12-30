// All calls to the REST API live here
async function request(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.message || 'Cannot reach the server');
  return data;
}

export const getRoles = () => request('/api/roles');
export const getStudents = () => request('/api/students');
export const addStudent = (student) => request('/api/students', 'POST', student);
export const updateStudent = (id, student) => request(`/api/students/${id}`, 'PUT', student);
export const deleteStudent = (id) => request(`/api/students/${id}`, 'DELETE');
