// ✅ Save data
export const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error saving data:", error);
  }
};

// ✅ Get data
export const getData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error getting data:", error);
    return null;
  }
};

// ✅ Remove data
export const removeData = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing data:", error);
  }
};

// ✅ Today's key (important for daily tracking)
export const getTodayKey = () => {
  return new Date().toDateString();
};

// ✅ Calculate percentage
export const calculatePercent = (data, total) => {
  if (!data || total === 0) return 0;

  const completed = Object.values(data).filter(Boolean).length;
  return Math.round((completed / total) * 100);
};