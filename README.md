# Bases de Datos · Sitio web del curso

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

![Portada del sitio web del curso Bases de Datos](https://raw.githubusercontent.com/Enrique213-VP/BasesDeDatos20261S/refs/heads/main/assets/images/bd20261S.png)

Sitio web del curso **Bases de Datos (2016353)** de la Facultad de Ingeniería de la **Universidad Nacional de Colombia, Sede Bogotá**. Diseñado y desarrollado como docente de la asignatura, para que los estudiantes tengan en un solo lugar el programa, la evaluación, el contenido por módulos y el registro de asistencia.

## Tabla de contenido

- [Sobre el curso](#sobre-el-curso)
- [Rol docente](#rol-docente)
- [Objetivos de aprendizaje](#objetivos-de-aprendizaje)
- [Sistema de evaluación](#sistema-de-evaluación)
- [Qué incluye el sitio](#qué-incluye-el-sitio)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Ejecución local](#ejecución-local)
- [Bibliografía del curso](#bibliografía-del-curso)
- [Autor](#autor)

## Sobre el curso

| | |
|---|---|
| **Asignatura** | Bases de Datos |
| **Código** | 2016353 |
| **Créditos** | 3 |
| **Intensidad** | 4 horas por semana |
| **Modalidad** | Clase práctica |
| **Institución** | Universidad Nacional de Colombia, Facultad de Ingeniería |
| **Departamento** | Ingeniería de Sistemas e Industrial, Sede Bogotá |

El horario, el salón y las fechas de cada semestre se publican en el propio sitio.

## Rol docente

He sido docente de esta asignatura en los siguientes periodos académicos:

| Periodo | Grupo |
|:---:|:---:|
| 2026-1S | 5 |

Este repositorio contiene el sitio que construí como punto central de información del curso: allí se publican los objetivos, el esquema de evaluación, los módulos de contenido y el acceso al registro de asistencia de cada clase.

## Objetivos de aprendizaje

**Objetivo general.** Capacitar al estudiante para diseñar, implementar, consultar y administrar bases de datos de forma correcta, eficiente y segura, comprendiendo los fundamentos matemáticos que sustentan cada decisión de diseño.

**Objetivos específicos.**

1. Modelar dominios del mundo real con el Modelo Entidad-Relación y traducirlos al Modelo Relacional.
2. Aplicar álgebra relacional como fundamento formal de las consultas SQL.
3. Normalizar esquemas de bases de datos hasta FNBC y 4FN.
4. Escribir consultas SQL de complejidad media-alta, incluyendo funciones de ventana.
5. Interpretar planes de ejecución y diseñar estrategias de indexación eficientes.
6. Comprender las propiedades ACID y los mecanismos de control de concurrencia.
7. Evaluar y seleccionar modelos NoSQL según los requerimientos del sistema.
8. Diseñar esquemas dimensionales para análisis OLAP.
9. Aplicar principios de calidad de datos en el ciclo de vida de la información.
10. Identificar vulnerabilidades de seguridad comunes en bases de datos y aplicar contramedidas.

## Sistema de evaluación

| Componente | Peso | Descripción |
|---|:---:|---|
| Parciales y exámenes breves | 40 % | Evaluaciones teóricas y prácticas sobre los módulos del curso |
| Proyecto final | 35 % | Diseño e implementación de una base de datos completa |
| Talleres | 25 % | Exposiciones, trabajos en grupo e individuales, actividades prácticas |

## Qué incluye el sitio

- **Portada del curso** con código, créditos, intensidad horaria y datos de contacto del docente.
- **Franja de horario** con periodo académico, hora, salón y tipo de actividad.
- **Objetivos** general y específicos, presentados en una cuadrícula numerada.
- **Control de asistencia**: el estudiante ingresa el código entregado en clase para acceder al documento compartido de registro.
- **Sistema de evaluación** con los tres componentes y su peso porcentual.
- **Módulos del curso** en una línea de tiempo generada dinámicamente con JavaScript.
- **Bibliografía** clasificada en referencias base, temas avanzados y seguridad.
- **Ventanas modales** para dar retroalimentación al usuario.

## Tecnologías

- **HTML5** semántico, sin frameworks.
- **CSS3** en una hoja de estilos propia.
- **JavaScript** puro para la línea de tiempo de módulos, la validación del código de asistencia y los modales.
- **Google Fonts**: [Sora](https://fonts.google.com/specimen/Sora) para el texto y [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) para los elementos de código.

El sitio es completamente estático: no requiere servidor de aplicaciones, base de datos ni proceso de compilación.

## Estructura del proyecto

```
.
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── icon.png
│       └── bd20261S.png
└── README.md
```

## Ejecución local

Clona el repositorio y abre `index.html` en el navegador, o sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Bibliografía del curso

- **Ramakrishnan, R. y Gehrke, J.** *Database Management Systems* (3.ª ed.).
- **Elmasri, R. y Navathe, S.** *Fundamentals of Database Systems* (7.ª ed.).
- **Date, C. J.** *An Introduction to Database Systems* (8.ª ed.).
- **Kleppmann, M.** *Designing Data-Intensive Applications* (temas avanzados y NoSQL).
- **OWASP.** *Database Security Cheat Sheet* (seguridad en bases de datos).

## Autor

**Sergio E. Vargas P.**
Docente de Bases de Datos
Departamento de Ingeniería de Sistemas e Industrial, Universidad Nacional de Colombia, Sede Bogotá
[sevargasp@unal.edu.co](mailto:sevargasp@unal.edu.co)
