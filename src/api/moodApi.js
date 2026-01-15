import axios from "axios";

const API = "http://127.0.0.1:8000";

/* ------------------------------
   FETCH MOOD DATA
-------------------------------- */
export const fetchMood = async (mood) => {
  try {
    const res = await axios.get(`${API}/mood/${mood}`);
    return res.data;
  } catch (err) {
    console.error("fetchMood error:", err);
    return null; // 👈 prevents UI crash
  }
};

/* ------------------------------
   FETCH MOOD HISTORY
-------------------------------- */
export const fetchMoodHistory = async () => {
  try {
    const res = await axios.get(`${API}/history`);
    return Array.isArray(res.data)
      ? res.data
      : res.data.history || [];
  } catch (err) {
    console.error("fetchMoodHistory error:", err);
    return []; // 👈 safe fallback
  }
};

/* ------------------------------
   FETCH ANALYTICS
-------------------------------- */
export const fetchAnalytics = async () => {
  try {
    const res = await axios.get(`${API}/analytics`);
    return res.data || {};
  } catch (err) {
    console.error("fetchAnalytics error:", err);
    return {}; // 👈 prevents chart crash
  }
};
