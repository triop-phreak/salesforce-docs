---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b41a8983939eeb9fa2fa86943c45aaa1a334ca76d3b20b6162f4e58724e2b7ee
title: Crear o abrir libros de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b345f5cf8039390d6416599d0ccf51ce05f872686b57e944f17c8c99d931210
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear o abrir libros de trabajo

Un libro de trabajo contiene una o varias hojas, que pueden ser hojas de trabajo, dashboards o historias. Los libros de trabajo se pueden usar para organizar, guardar, compartir y publicar los resultados.

- [Crear o abrir un libro de trabajo](#open-workbook-windows)
- [Abrir un libro de trabajo que tiene una conexión de datos incompatible en el equipo Mac](#open-workbook-mac)

## Crear o abrir un libro de trabajo

Al abrir Tableau, automáticamente se abre un libro de trabajo nuevo en blanco.

**Para crear un libro de trabajo nuevo**, seleccione Archivo > Nuevo.

**Para abrir un libro de trabajo existente**, haga clic en la imagen en miniatura del libro de trabajo en la página de inicio.

Puede abrir varios libros de trabajo al mismo tiempo. Cada libro de trabajo aparece en su propia ventana.

**Nota:** Cuando se abren varios libros de trabajo en Tableau Desktop en el Mac, se crean varias instancias de la aplicación, cada una con su propio icono en el Dock. Este es un comportamiento distinto del comportamiento típico de las aplicaciones en Mac, en el que una única instancia de la aplicación controla todos los documentos abiertos.

## Abrir un libro de trabajo que tiene una conexión de datos incompatible en el equipo Mac

Al trabajar en Tableau Desktop en un Mac, puede que necesitemos abrir un libro de trabajo de Windows que contenga fuentes de datos no compatibles con Tableau Desktop en Mac. Para hacerlo, siga los pasos siguientes:

1. En Tableau Desktop en equipos Windows, guarde el libro de trabajo como extracto. Para crear y guardar un extracto, en el menú Datos, seleccione una fuente de datos y, luego, seleccione Extraer datos.

![Ruta de datos de extracción en Mac OS.](/tableau/current/es-es/public/desktop/es-es/Img/extract_data_macQSG.png)

3. Abra el archivo de extracción (.hyper) que guardó en Tableau Desktop en el Mac.