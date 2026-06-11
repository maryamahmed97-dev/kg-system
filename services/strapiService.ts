import axios, { AxiosInstance, AxiosError } from "axios";
import Cookies from "js-cookie";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

class StrapiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_BASE_URL}/api`,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = Cookies.get("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          Cookies.remove("auth_token");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      },
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    try {
      const response = await this.client.post("/auth/local", {
        identifier: email,
        password,
      });
      const { jwt, user } = response.data;
      Cookies.set("auth_token", jwt, { expires: 7 });
      return { token: jwt, user };
    } catch (error) {
      throw error;
    }
  }

  async register(email: string, username: string, password: string) {
    try {
      const response = await this.client.post("/auth/local/register", {
        email,
        username,
        password,
      });
      const { jwt, user } = response.data;
      Cookies.set("auth_token", jwt, { expires: 7 });
      return { token: jwt, user };
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    Cookies.remove("auth_token");
  }

  // Applications endpoints
  async getApplications() {
    const response = await this.client.get("/applications?populate=*");
    return response.data;
  }

  async getApplicationById(id: string) {
    const response = await this.client.get(`/applications/${id}?populate=*`);
    return response.data;
  }

  async createApplication(data: any) {
    const response = await this.client.post("/applications", { data });
    return response.data;
  }

  async updateApplicationStatus(id: string, status: string, notes?: string) {
    const response = await this.client.put(`/applications/${id}`, {
      data: { status, adminNotes: notes },
    });
    return response.data;
  }

  // Activities endpoints
  async getActivities(ageGroup?: string) {
    let url = "/activities";
    if (ageGroup) {
      url += `?filters[ageGroup][$eq]=${ageGroup}`;
    }
    const response = await this.client.get(url);
    return response.data;
  }

  // Programs endpoints
  async getPrograms(ageGroup?: string) {
    let url = "/educational-programs";
    if (ageGroup) {
      url += `?filters[ageGroup][$eq]=${ageGroup}`;
    }
    const response = await this.client.get(url);
    return response.data;
  }

  // Admission Conditions
  async getAdmissionConditions() {
    const response = await this.client.get("/admission-conditions");
    return response.data;
  }

  // Feedback
  async getFeedback() {
    const response = await this.client.get("/feedbacks?populate=*");
    return response.data;
  }

  async createFeedback(data: any) {
    const response = await this.client.post("/feedbacks", { data });
    return response.data;
  }

  // Parents
  async createParent(data: any) {
    const response = await this.client.post("/parents", {
      data,
    });

    return response.data;
  }

  // Child
  async createChild(data: any) {
    const response = await this.client.post("/many-children", {
      data,
    });

    return response.data;
  }

  // Dashboard Stats
  async getDashboardStats() {
    const response = await this.client.get("/applications/stats");
    return response.data;
  }
}

export const strapiService = new StrapiService();
