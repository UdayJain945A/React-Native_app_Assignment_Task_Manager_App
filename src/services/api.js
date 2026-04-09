import { getRandomFutureDate, getRandomCategory } from '../utils/helpers';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

export const fetchTodos = async (limit = 15) => {
  try {
    const response = await fetch(`${API_URL}?_limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch todos');
    const data = await response.json();

    // Transform API data to match our Task schema
    return data.map((todo) => ({
      id: `api-${todo.id}`,
      title: todo.title.charAt(0).toUpperCase() + todo.title.slice(1),
      description: 'This task was fetched from the JSONPlaceholder API.',
      category: getRandomCategory(),
      dueDate: getRandomFutureDate(),
      completed: todo.completed,
      source: 'api',
      createdAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error fetching todos:', error);
    return [];
  }
};
