export async function httpAppRequest(
  request,
  path,
  method = "GET",
  body = null,
  isNeedAuth = true,
  isFormData = false
) {
  try {
    const baseURL = process.env.NEXT_PUBLIC_API_URL;
    console.log("BASE URL =>", baseURL);
    console.log("PATH =>", path);

    if (!baseURL) {
      throw new Error(
        "Backend API URL not found! Check your environment variables."
      );
    }

    const token = request.cookies.get("access_token") || {};
    if (!token?.value) {
      throw new Error("Token is missing");
    }

    const headers = {};

    if (isNeedAuth) {
      headers.Authorization = `Bearer ${token.value}`; // Add Bearer token
    }

    if (!isFormData) {
      headers["Content-Type"] = "application/json"; // Set Content-Type to JSON
    }

    // Prepare the body for the request, serialized as JSON if it's not FormData
    const bodyData = isFormData ? body : body ? JSON.stringify(body) : null;

    // Request options setup
    const opt = {
      method: method,
      body: bodyData,
      headers: headers,
      cache: "no-store",
      credentials: "include",
    };

    const url = baseURL + path;

    console.log(url, "FINAL URLLL");
    const response = await fetch(url, opt);

    if (!response.ok) {
      const errorResponse = await response.json();
      const errorMessage =
        errorResponse.message || errorResponse.error || "Something went wrong";
      const status = errorResponse.statusCode || response.status;

      const error = new Error(errorMessage);

      error.status = status;
      throw error;
    }

    // Try to parse JSON if response is OK
    const contentType = response.headers.get("Content-Type");

    if (contentType && contentType.includes("application/json")) {
      return await response.json(); // If JSON, parse and return it
    } else {
      // If not JSON, handle accordingly (maybe HTML)
      const text = await response.text();
      console.error("Unexpected response format:", text); // Log the unexpected response format
      throw new Error("Expected JSON response, but got something else.");
    }
  } catch (error) {
    throw error;
  }
}

export default httpAppRequest;
