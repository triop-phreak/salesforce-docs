---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 773ca48b6878e48fcb62c24a37a1f2c1f3314d755be0a0bece93d65b5e29d8e2
title: Idioma y configuración regional
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d107c44bc6ca1254d0c74bb7d809ffab781043332e36273ba397e687cbe5b02e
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

Debe establecer la configuración regional de su libro de trabajo para que Tableau pueda ordenar los días de la semana siguiendo el orden cronológico correcto.Si no lo hace, Tableau ordenará los nombres de los días alfabéticamente.Si las configuraciones regionales admitidas son adecuadas, puede ordenar manualmente los días de la semana.Consulte [Ordenar datos en una visualización](https://help.tableau.com/current/public/desktop/es-es/sortgroup_sorting_computed_howto.htm).