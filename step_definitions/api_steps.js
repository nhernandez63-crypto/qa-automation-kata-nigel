const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { RestClient } = require('../api_client/rest_client');

const client = new RestClient();

Given('que el usuario cuenta con un token de autenticación válido', async function () {
  const loginData = {
    email: process.env.USER_EMAIL,
    password: process.env.USER_PASSWORD
  };

  const loginResponse = await client.post('/users/login', loginData, '');

  if (!loginResponse.ok()) {
    const errorText = await loginResponse.text();
    throw new Error(`Authentication failed. HTTP Status: ${loginResponse.status()}. Details: ${errorText}`);
  }

  const responseBody = await loginResponse.json();
  this.token = responseBody.token;

  expect(this.token).toBeDefined();
});

Given('que ya existe un contacto creado por el usuario', async function () {
  const data = {
    firstName: 'Contacto',
    lastName: 'Temporal',
    birthdate: '1990-01-01',
    email: `temp_${Date.now()}@fake.com`,
    phone: '3000000000'
  };

  const createResponse = await client.post('/contacts', data, this.token);
  
  if (!createResponse.ok()) {
    const errorText = await createResponse.text();
    throw new Error(`Failed to create pre-requisite contact. Details: ${errorText}`);
  }

  const body = await createResponse.json();
  this.contactId = body._id;
});

When('se envía una petición POST a {string} con los datos del contacto:', async function (endpoint, dataTable) {
  const data = dataTable.rowsHash();
  this.response = await client.post(endpoint, data, this.token);
});

When('se envía una petición GET a {string}', async function (endpoint) {
  this.response = await client.get(endpoint, this.token);
});

When('se envía una petición PUT a {string} con los datos actualizados del contacto:', async function (endpoint, dataTable) {
  const data = dataTable.rowsHash();
  const realEndpoint = endpoint.replace('{id}', this.contactId);
  this.response = await client.put(realEndpoint, data, this.token);
});

When('se envía una petición DELETE a {string}', async function (endpoint) {
  const realEndpoint = endpoint.replace('{id}', this.contactId);
  this.response = await client.delete(realEndpoint, this.token);
});

Then('la API debe responder con un código de estado {int}', async function (statusCode) {
  expect(this.response.status()).toBe(statusCode);
});

Then('la respuesta debe contener un campo {string} asignado al nuevo contacto', async function (campo) {
  const body = await this.response.json();
  expect(body[campo]).toBeDefined();
});

Then('la respuesta debe ser una lista de contactos en formato JSON', async function () {
  const body = await this.response.json();
  expect(Array.isArray(body)).toBeTruthy();
});