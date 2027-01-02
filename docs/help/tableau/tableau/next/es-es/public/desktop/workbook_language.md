---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6532ee8669e882b454d110412406a581538a3dc46c5c9ab2e1faef9b2d0813c5
title: Idioma y configuración regional
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c23a2c0275a1de8fd69915ac852fbb03f58ecbad0e535edcd663df0084fba3c0
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Idioma y configuración regional

Para configurar el formato de fecha y números, elija Archivo > Configuración regional de libro de trabajo.De manera predeterminada, la configuración regional está configurada en Automático, lo cual significa que la configuración regional coincidirá con el local cuando el libro de trabajo se abra.Esto puede ser útil si está creando un libro de trabajo que se verá en muchos idiomas diferentes y desea que las fechas y los números de actualicen como corresponde.Cuando seleccione una configuración regional específica, el libro de trabajo no cambiará, independientemente de quién lo abre.

Tableau comprueba lo siguiente, en orden, para determinar la configuración regional del libro de trabajo:

1. Configuración regional de libro de trabajo (configuración explícita)
2. Configuración regional de Windows o idioma de Mac
3. Idioma de Tableau

Si no se ha configurado nada de lo anterior, la configuración regional predeterminada del libro de trabajo es el inglés.

## Ordenación por día de la semana

Debe establecer la configuración regional de su libro de trabajo para que Tableau pueda ordenar los días de la semana siguiendo el orden cronológico correcto.Si no lo hace, Tableau ordenará los nombres de los días alfabéticamente.Si las configuraciones regionales admitidas son adecuadas, puede ordenar manualmente los días de la semana.Consulte [Ordenar datos en una visualización](https://help.tableau.com/v0.0/public/desktop/es-es/sortgroup_sorting_computed_howto.htm).