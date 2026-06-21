# language: es
Característica: Pruebas de Regresión sobre los Servicios REST (API)
  Como un sistema automatizado de pruebas
  Quiero consumir los endpoints de la API de contactos
  Para validar la integridad del CRUD y la lógica de negocio

  Antecedentes:
    Dado que el usuario cuenta con un token de autenticación válido

  Escenario: Crear un nuevo contacto exitosamente a través de la API
    Cuando se envía una petición POST a "/contacts" con los datos del contacto:
      | firstName | Nigel               |
      | lastName  | Hernandez           |
      | birthdate | 1990-01-01          |
      | email     | nigel_qa@fake.com   |
      | phone     | 3229705222          |
    Entonces la API debe responder con un código de estado 201
    Y la respuesta debe contener un campo "_id" asignado al nuevo contacto

  Escenario: Consultar la lista completa de contactos
    Cuando se envía una petición GET a "/contacts"
    Entonces la API debe responder con un código de estado 200
    Y la respuesta debe ser una lista de contactos en formato JSON

  Escenario: Actualizar un contacto existente a través de la API
    Dado que ya existe un contacto creado por el usuario
    Cuando se envía una petición PUT a "/contacts/{id}" con los datos actualizados del contacto:
      | firstName | NigelActualizado     |
      | lastName  | HernandezQA          |
      | birthdate | 1990-01-01           |
      | email     | nigel_qa_v2@fake.com |
      | phone     | 3001112222           |
    Entonces la API debe responder con un código de estado 200
    Y la respuesta debe contener un campo "firstName" asignado al nuevo contacto

  Escenario: Eliminar un contacto existente a través de la API
    Dado que ya existe un contacto creado por el usuario
    Cuando se envía una petición DELETE a "/contacts/{id}"
    Entonces la API debe responder con un código de estado 200