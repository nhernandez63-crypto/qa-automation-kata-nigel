# language: es
Característica: Gestión de Autenticación y Contactos en la Plataforma Web
  Como un usuario registrado de la aplicación de contactos
  Quiero iniciar sesión con mis credenciales
  Para poder administrar mi lista de contactos de forma segura

  Antecedentes:
    Dado que el usuario navega a la página de inicio de sesión

  Escenario: Inicio de sesión exitoso con credenciales válidas
    Cuando el usuario ingresa el correo electrónico "nigel_test@fake.com" y la contraseña "Password123"
    Y hace clic en el botón de ingresar
    Entonces el usuario debe ser redirigido a la pantalla principal de la lista de contactos

  Escenario: Intento de inicio de sesión fallido con contraseña incorrecta
    Cuando el usuario ingresa el correo electrónico "nigel_test@fake.com" y la contraseña "Incorrrecta1"
    Y hace clic en el botón de ingresar
    Entonces el sistema debe mostrar un mensaje de error indicando "Incorrect username or password"
    