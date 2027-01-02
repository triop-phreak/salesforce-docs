---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 849ae5b9a6b1953378385270e495d65cb0fb51538612f0e26bea60455decbcc0
title: Firebird 3
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d8cd0f870fca2f873882c7cb8fca634efd394550463f5ad6eefa21e01d399a5
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Firebird 3

En este artículo se describe cómo conectar Tableau a una base de datos de Firebird y cómo configurar la fuente de datos.

**Nota:** en la versión 2020.1, el conector Firebird 3 reemplazó al conector Firebird. Si usa una versión anterior de Tableau, vaya a la página de [Ayuda de Tableau](https://www.tableau.com/es-es/support/help) y seleccione la versión que necesite de la lista desplegable de la izquierda. Entonces busque "Firebird" para encontrar información sobre ese conector.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Ubicación de la base de datos
- Nombre de usuario y contraseña

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Firebird 3. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que aloja la base de datos.
    2. Escriba la base de datos o vaya hasta la ubicación de la base de datos.
    3. Escriba el nombre de usuario y la contraseña y, luego, seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione una tabla, arrástrela al lienzo y seleccione la pestaña de la hoja para iniciar el análisis.

A partir de 2019.2, el conector Firebird ya no admite conexiones SQL personalizadas.

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Actualizar una extracción de Firebird

A partir de la versión 10.5, Tableau ha cambiado el formato de las extracciones al formato .hyper. Este cambio de formato requiere que las extracciones de Firebird se abran y guarden utilizando una versión anterior de Tableau antes de poder utilizarlas en la versión actual de Tableau o antes de que puedan actualizarse al formato .hyper. Cuando abra y guarde la extracción de Firebird en una versión anterior de Tableau, la extracción de Firebird se actualiza al formato .tde. Para actualizar una extracción de Firebird, siga los pasos indicados a continuación.

1. Obtener una versión anterior de Tableau Desktop. Para obtener una versión anterior de Tableau Desktop, consulte la página del [sitio alternativo de descarga](https://www.tableau.com/es-es/support/esdalt) de Tableau.
2. Instale la versión anterior de Tableau Desktop y, a continuación, utilícela para abrir la extracción de Firebird.
3. Guarde la extracción.
4. Abra la extracción actualizada de Firebird utilizando la versión actual de Tableau Desktop. La extracción debería funcionar de la forma esperada.

**Nota:** A partir de la versión 10.5, Tableau utiliza el formato .hyper. Puede actualizar la extracción del formato .tde al formato .hyper seleccionando Datos > Extracción > Actualización. Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/current/pro/desktop/es-es/extracting_upgrade.htm). Para las versiones 2024.3 y posteriores de Tableau, ya no puede usar ni actualizar archivos .tde.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.