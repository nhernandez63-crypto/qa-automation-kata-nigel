const { request } = require('@playwright/test');

class RestClient {
  constructor() {
    const url = process.env.BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com';
    this.baseUrl = url.endsWith('/') ? url.slice(0, -1) : url;
  }

  async post(endpoint, data, token) {
    const context = await request.newContext();
    const headers = { 'Content-Type': 'application/json' };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await context.post(`${this.baseUrl}${endpoint}`, {
      headers,
      data,
      timeout: 120000
    });
    return response;
  }

  async get(endpoint, token) {
    const context = await request.newContext();
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await context.get(`${this.baseUrl}${endpoint}`, {
      headers,
      timeout: 120000
    });
    return response;
  }

  async put(endpoint, data, token) {
    const context = await request.newContext();
    const headers = { 'Content-Type': 'application/json' };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await context.put(`${this.baseUrl}${endpoint}`, {
      headers,
      data,
      timeout: 120000
    });
    return response;
  }

  async delete(endpoint, token) {
    const context = await request.newContext();
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await context.delete(`${this.baseUrl}${endpoint}`, {
      headers,
      timeout: 120000
    });
    return response;
  }
}

module.exports = { RestClient };