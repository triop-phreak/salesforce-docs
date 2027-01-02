---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7a831d0a933c75a3fcf627d3c1300cb235cca8143566d00afab5d950a7824fc
title: Virtualización de datos TIBCO
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e7e689da44bd6d392caf4ab6b2415adecfe08e610e08dd2ea41969a12292b22
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Virtualización de datos TIBCO

En este artículo, se describe cómo conectar Tableau a una base de datos virtual de Virtualización de datos TIBCO (anteriormente denominado Cisco Information Server) y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos al que desea conectarse
- (Opcional) Nombre de dominio
- Nombre de la fuente de datos
- Método de autenticación: autenticación de Windows, Kerberos o nombre de usuario y contraseña
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Use este conector con Tableau Desktop en un equipo Windows.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Virtualización de datos TIBCO. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor donde se hospedan los datos a los que desea conectarse.
    2. (Opcional) Escriba el nombre del dominio.
    3. Escriba el nombre de la Fuente de datos a la que desea conectarse.
    4. Seleccione cómo desea iniciar sesión en el servidor. Especifique si desea usar la Autenticación de Windows, Kerberos o un nombre de usuario y una contraseña.
        
        Active la casilla de verificación Requerir SSL al conectarse a un servidor SSL.
    5. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    6. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Catálogo escriba el nombre del catálogo en el cuadro de texto o seleccione el catálogo de la lista.
    3. En la lista desplegable Esquema escriba el nombre del esquema en el cuadro de texto o seleccione el esquema de la lista.
    4. En Tabla, escriba el nombre de la tabla en el cuadro de texto o seleccione la tabla de la lista.
    5. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.