const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function requestJson(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export function fetchUsers(options = {}) {
  return requestJson('/users', options);
}

export function fetchUserById(id, options = {}) {
  return requestJson(`/users/${id}`, options);
}

export function fetchPostsByUserId(userId, options = {}) {
  return requestJson(`/users/${userId}/posts`, options);
}

