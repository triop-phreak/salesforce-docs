---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 173662084b9174ed571a689f0d432571b01a31007967ae171d7732ad28160480
title: Idioma y configuración regional
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 980917bfce8a826d109a1d16bc23e3f54395ce8375a1d4ec9483548b3ff92fcf
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Idioma y configuración regional

Tableau Desktop está localizado en varios idiomas.

Al ejecutar Tableau, reconoce la configuración regional del equipo y usa el idioma correspondiente, si es compatible.Si utiliza un idioma no admitido, el idioma predeterminado de la aplicación es el inglés.

## Establecer un idioma

Puede configurar Tableau para que muestre la interfaz de usuario (menús, mensajes, etc.) seleccionando Ayuda > Elegir idioma desde el menú superior.Después de cambiar esta configuración, tendrá que reiniciar la aplicación para que los cambios tengan efecto.No necesita cambiar esta configuración para cada libro de trabajo.

![Menú Ayuda para elegir la configuración del idioma.](/tableau/current/es-es/pro/desktop/es-es/Img/desktop_help_language_menu.png)

## Establecer una configuración regional

Para configurar el formato de fecha y números, elija Archivo > Configuración regional de libro de trabajo.De manera predeterminada, la configuración regional está configurada en Automático, lo cual significa que la configuración regional coincidirá con el local cuando el libro de trabajo se abra.Esto puede ser útil si está creando un libro de trabajo que se verá en muchos idiomas diferentes y desea que las fechas y los números de actualicen como corresponde.Cuando seleccione una configuración regional específica, el libro de trabajo no cambiará, independientemente de quién lo abre.

Tableau comprueba lo siguiente, en orden, para determinar la configuración regional del libro de trabajo:

1. Configuración regional de libro de trabajo (configuración explícita)
2. Configuración regional de Windows o idioma de Mac
3. Idioma de Tableau

Si no se ha configurado nada de lo anterior, la configuración regional predeterminada del libro de trabajo es el inglés.

## Ordenación por día de la semana

Debe establecer la configuración regional de su libro de trabajo para que Tableau pueda ordenar los días de la semana siguiendo el orden cronológico correcto.Si no lo hace, Tableau ordenará los nombres de los días alfabéticamente.Si las configuraciones regionales admitidas son adecuadas, puede ordenar manualmente los días de la semana.Consulte [Ordenar datos en una visualización](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_sorting_computed_howto.htm).