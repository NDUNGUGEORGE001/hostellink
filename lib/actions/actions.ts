// lib/actions/actions.ts
const fetchJSON = async (url: string) => {
  try {
    const res = await fetch(url);

    // Check if request succeeded
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} - ${res.statusText} for ${url}`);
    }

    // Check that content is actually JSON
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await res.text();
      console.error("❌ Non-JSON response from:", url);
      console.error("Response preview:", text.slice(0, 200)); // log first 200 chars
      throw new Error("Expected JSON, got something else (probably HTML)");
    }

    return await res.json();
  } catch (error) {
    console.error("❌ Fetch failed:", error);
    // Option 1: return empty array/object so UI doesn't crash
    return [];
    // Option 2 (for debugging): rethrow to see full error in dev
    // throw error;
  }
};

// --- API helper functions ---

export const getCollections = async () =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/collections`);

export const getCollectionDetails = async (collectionId: string) =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/collections/${collectionId}`);

export const getProducts = async () =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/products`);

export const getProductDetails = async (productId: string) =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`);

export const getSearchedProducts = async (query: string) =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/search/${query}`);

export const getOrders = async (customerId: string) =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/orders/customers/${customerId}`);

export const getRelatedProducts = async (productId: string) =>
  fetchJSON(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}/related`);
