const BASE_URL = "http://localhost:5000";

export async function saveClient(clientData) {
  console.log("[frontend] saveClient called:", clientData);
  try {
    const res = await fetch(`${BASE_URL}/api/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientData)
    });
    const data = await res.json();
    console.log("[frontend] saveClient response:", data);
    return data;
  } catch (err) {
    console.log("[frontend] saveClient error:", err);
    return { success: false, error: "Network error" };
  }
}
