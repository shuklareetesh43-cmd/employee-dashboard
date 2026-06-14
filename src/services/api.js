import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://backend.jotish.in",
  timeout: 12000,
  headers: {
    "Content-Type": "application/json",
  },
});

const EMPLOYEE_CACHE_KEY = "employees_cache";
const EMPLOYEE_CACHE_TIME_KEY = "employees_cache_time";
const CACHE_TTL_MS = 1000 * 60 * 10;

const normalizeSalary = (value) => {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;
  const numeric = value.replace(/[^0-9.]/g, "");
  return Number(numeric || 0);
};

const normalizeEmployees = (payload) => {
  if (!payload) return [];

  if (payload.TABLE_DATA && Array.isArray(payload.TABLE_DATA.data)) {
    return payload.TABLE_DATA.data.map((row, index) => ({
      id: row[3] ?? index + 1,
      name: row[0] ?? "Unknown",
      salary: normalizeSalary(row[5]),
      age: Number(row[3]) || 0,
      city: row[2] ?? "Unknown",
    }));
  }

  const dataArray = Array.isArray(payload)
    ? payload
    : Array.isArray(payload.data)
      ? payload.data
      : Array.isArray(payload.result)
        ? payload.result
        : [];

  return dataArray.map((item, index) => ({
    id: item.id ?? item.emp_id ?? index + 1,
    name: item.employee_name ?? item.name ?? item.emp_name ?? "Unknown",
    salary: normalizeSalary(item.employee_salary ?? item.salary ?? item.emp_salary),
    age: Number(item.employee_age ?? item.age ?? item.emp_age ?? 0),
    city: item.employee_city ?? item.city ?? item.emp_city ?? "Unknown",
  }));
};

export const getCachedEmployees = () => {
  const raw = localStorage.getItem(EMPLOYEE_CACHE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const setCachedEmployees = (employees) => {
  localStorage.setItem(EMPLOYEE_CACHE_KEY, JSON.stringify(employees));
  localStorage.setItem(EMPLOYEE_CACHE_TIME_KEY, String(Date.now()));
};

const isCacheFresh = () => {
  const time = Number(localStorage.getItem(EMPLOYEE_CACHE_TIME_KEY) || 0);
  return Date.now() - time < CACHE_TTL_MS;
};

const fetchFrom = async (clientBaseUrl) => {
  const client = axios.create({
    baseURL: clientBaseUrl,
    timeout: 12000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const response = await client.post("/backend_dev/gettabledata.php", {
    username: "test",
    password: "123456",
  });
  return normalizeEmployees(response.data);
};

export const fetchEmployees = async () => {
  if (isCacheFresh()) {
    const cached = getCachedEmployees();
    if (cached.length) return cached;
  }

  let employees = [];
  try {
    employees = await fetchFrom("https://backend.jotish.in");
  } catch (error) {
    if (import.meta.env.DEV) {
      employees = await fetchFrom("");
    } else {
      throw error;
    }
  }

  if (employees.length) setCachedEmployees(employees);
  return employees;
};

export default apiClient;
