// Uses fetch so no extra dependency
const BASE_URL = "http://localhost:5000";

export async function verifyGst(gstin) {
  console.log("[frontend] verifyGst called for:", gstin);

  try {
    const res = await fetch(`${BASE_URL}/api/gst/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gstin })
    });

    const data = await res.json();
    console.log("[frontend] verifyGst response:", data);
    return data;
  } catch (err) {
    console.log("[frontend] verifyGst network error:", err);
    return { success: false, error: "Network error" };
  }
}
