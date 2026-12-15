const endpoints = {
  login: '/api/Auth/login',
  forgotPassword: '/api/Auth/forgot-password',
  resetPassword: '/api/Auth/reset-password',
};

async function postJson(url, payload) {
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(`Could not reach ${url}. Check that the API is running and the Vite proxy is active.`);
    }
    throw error;
  }
  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok || data?.success === false || data?.isSuccess === false) {
    const message = typeof data === 'string'
      ? data
      : data?.message || data?.title || `Request failed (${response.status}).`;
    throw new Error(message);
  }

  return data;
}

export function login(mobileNumber, password) {
  return postJson(endpoints.login, { mobileNumber, password });
}

export function sendPasswordResetOtp(mobileNumber) {
  return postJson(endpoints.forgotPassword, { mobileNumber });
}

export function resetPassword(mobileNumber, otp, newPassword) {
  return postJson(endpoints.resetPassword, { mobileNumber, otp, newPassword });
}
