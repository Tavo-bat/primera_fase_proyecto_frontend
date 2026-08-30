# Sistema de Gestión Académica - Módulo de Autenticación (FrontEnd I)

## Descripción
Este repositorio contiene la implementación del módulo de inicio de sesión para el sistema de gestión de notas y asistencias institucionales. El proyecto simula el proceso de autenticación de un usuario aplicando control de intentos y validación de seguridad mediante JavaScript.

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

=============================== DISEÑO Y MOCKUPS ==========================


# 🗡️ Tech Academy - Aplicación Web

Una plataforma web diseñada con una estética medieval tipo RPG 
---

Link de acceso Figma: [URL](https://www.figma.com/design/H4Pc4n9EyMk4iNu8SWVIIE/Instituci%C3%B3n?node-id=0-1&t=yass3gXKu14E1zXu-1)
PDF file: [PDF URL](https://github.com/Tavo-bat/primera_fase_proyecto_frontend/blob/main/MockUp.pdf)

## 🛠️ Tecnologías utilizadas

* **Diseño e imágenes:** Figma, Arte de línea RPG
* **Control de versiones:** Git, GitHub

## ✨ Funcionalidades

- [x] **Página de inicio:** Presentación de programas académicos y llamadas a la acción.
- [x] **Autenticación:** Formulario de ingreso para usuarios y docentes.
- [x] **Registro:** Formulario interactivo para nuevos usuarios.
- [x] **Panel de control:** Vista de cursos activos y metodologías para docentes y estudiantes.
- [X] **Panel del Docente:** Visualización clara de "Cursos Activos" y "Próxima Clase".
- [x] **Seguimiento detallado:** Tabla de calificaciones con filtros, estados, NOTAS y ASISTENCIAS (78%, 92%).

## Integrantes
* Gustavo Andrés Cadena Méndez
* Cristian Alejandro Gómez Hincapié
* Jheferson Estiven Solano Gómez


