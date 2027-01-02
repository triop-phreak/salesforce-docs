---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef4f4ad8c599def0eaec6dd27da690d9965c1983323609df3b5ec4e85ba819a7
title: Databricks
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd062a0ed82aa91e2acbf1933167c64f965fca5a02c9156726a59c851c55444e
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Databricks

En este artículo se describe cómo conectar Tableau a una base de datos Databricks y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Ruta HTTP a la fuente de datos
- Método de autenticación:
    - Inicio de sesión en Databricks (recomendado)
    - Tokens de acceso personal
    - Entidad de servicio
- Inicie sesión en las credenciales que va a usar con el método de autenticación elegido:
    - Datos de inicio de sesión de Databricks (OAuth)
    - Contraseña del token de acceso personal
    - ID de cliente y secreto de entidad de servicio
- Obtenga detalles de conexión para un recurso computacional de Databricks.
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Databricks. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Introduzca el Nombre de host del servidor.
    2. Introduzca la Ruta HTTP a la fuente de datos.
    3. Seleccione el método de autenticación: Inicio de sesión en Databricks(recomendado) o Token de acceso personal o Principal de servicio.
        
        Nota: La autenticación básica mediante un nombre de usuario y una contraseña de Databricks quedó obsoleta en julio de 2024. Para obtener más información, consulte [Fin de la vida útil de las contraseñas administradas por Databricks](https://docs.databricks.com/en/security/auth/password-deprecation.html).
    4. Escriba las credenciales de inicio de sesión para el método de autenticación que ha elegido:
        
        - Para iniciar sesión en Databricks, inicie sesión con su aplicación OAuth configurada. Para obtener más información, consulte [Configurar inicio de sesión de Databricks desde Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html).
        - Para el token de acceso personal, escriba la **contraseña** correspondiente. (Consulte [Tokens de acceso personal](https://docs.databricks.com/aws/en/dev-tools/auth/pat) en el sitio web de Databricks para obtener información sobre los tokens de acceso).
        - Para la entidad de servicio, proporcione un ID de cliente y un secreto. (Para obtener más información sobre la administración de entidades de servicio de Databricks, consulte [Administrar entidades de servicio](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) en el sitio web de Databricks).
    5. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    6. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Recomendaciones y resolución de problemas de Databricks

Para obtener más información sobre cómo optimizar sus libros de trabajo, conexiones y el rendimiento general de Tableau, hay una gran cantidad de consejos disponibles en [Optimizar el rendimiento de los libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/performance_tips.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- Para obtener información sobre las recomendaciones y la resolución de problemas al usar Tableau con clústeres de Databricks, consulte [Conectar Tableau y Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) en la documentación de Databricks.