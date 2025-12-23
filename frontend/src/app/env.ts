const API_URL = process.env.NEXT_PUBLIC_API_URL
if (!API_URL) {
	throw "NEXT_PUBLIC_API_URL is required";
}

export const LOGIN_WITH_GOOGLE_URL = `${API_URL}/auth/login/google`;
export const GET_USER_PROFILE_URL = `${API_URL}/user/profile`;
export const PUT_USER_PROFILE_URL = `${API_URL}/user/profile`;

