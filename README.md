# Sistema de Gestión Académica - Módulo de Autenticación (FrontEnd 1)

## Descripción
Este repositorio contiene la implementación del módulo de inicio de sesión para el sistema de gestión de notas y asistencias institucionales. El proyecto simula el proceso de autenticación de un usuario aplicando control de intentos y validación de seguridad mediante JavaScript.

## Integrantes
* Gustavo Andrés Cadena Méndez
* Cristian Alejandro Gómez Hincapié
* Jheferson Estiven Solano Gómez

## Tecnologías Utilizadas
* **HTML5:** Estructura base para la integración del script[cite: 5].
* **JavaScript (ES6):** Lógica del proceso de autenticación y control de acceso[cite: 5].

## Conceptos de Programación Aplicados (S1 - S6)
El código desarrollado en `login.js` evidencia el uso de los contenidos fundamentales vistos en clase[cite: 5]:
* **Variables y Constantes (`let`, `const`):** Declaración de credenciales fijas (`userF`, `passF`, `limit`) y control dinámico de estado (`attemps`, `approved`, `userI`, `passI`)[cite: 5].
* **Estructuras Repetitivas (`while`):** Control del flujo para iterar mientras no se superen los 3 intentos permitidos y la sesión no haya sido aprobada[cite: 5].
* **Condicionales (`if / else`):** Comparación estricta de credenciales e identificación de acceso concedido o bloqueo de cuenta[cite: 5].
* **Interacción con el usuario:** Entrada de datos mediante `prompt()`, alertas informativas con `alert()` y renderizado directo en pantalla con `document.write()`[cite: 5].

## Instrucciones de Ejecución
1. Clona o descarga los archivos `index.html` y `login.js` en una misma carpeta.
2. Abre el archivo `index.html` en cualquier navegador web.
3. Ingresa los datos solicitados en las ventanas emergentes.

## Credenciales de Prueba
* **Usuario:** alumno
* **Contraseña:** 1234