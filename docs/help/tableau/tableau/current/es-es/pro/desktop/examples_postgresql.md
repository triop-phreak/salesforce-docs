---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cfba27d40c0ccf84bfa1c7576f217f26e0461008ba0f835fce23b2fae2c435d
title: Conector de PostgreSQL - Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b929e9949ffd3d25abab6413754088f6c73dd877596dcdc269f668f5ea3c736
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# PostgreSQL

En este artículo se describe cómo conectar Tableau a una base de datos de PostgreSQL y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que aloja la base de datos a la que desea conectarse
- Nombre de la base de datos
- Método de autenticación: autenticación integrada o nombre de usuario y contraseña
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione PostgreSQL. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor donde se hospeda la base de datos a la que desea conectarse.
    2. Escriba el nombre de la base de datos.
    3. Seleccione cómo desea iniciar sesión en el servidor. Especifique si desea utilizar Autenticación integrada o Nombre de usuario y contraseña. Si el servidor está protegido mediante contraseña y no se encuentra en un entorno Kerberos, deberá especificar el nombre de usuario y la contraseña.
        
        **Nota:** Si utiliza un equipo Mac que no está conectado correctamente al dominio, el equipo no sabrá que se está utilizando Kerberos en el dominio, por lo que la lista desplegable Autenticación no estará disponible.
        
        Seleccione la casilla de verificación SSL requerido si se conecta a un servidor SSL.
    4. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    5. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
        
        A partir de la versión 2019.2 de Tableau, puede conectarse a columnas espaciales. Para obtener más información, consulte [Conectarse a datos espaciales en una base de datos](https://help.tableau.com/current/pro/desktop/es-es/maps_spatial_sql.htm).
    3. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

**Nota:** No recomendamos usar [pgBouncer](https://www.pgbouncer.org/config.html) ya que Tableau se basa en conexiones con estado. Si necesita usar pgBouncer con Tableau, debe configurarlo de la siguiente manera.

server\_reset\_query=DISCARD ALL (el valor predeterminado)

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.