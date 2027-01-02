---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d982ef649450ae0a1ff842591c6196db23796d519659f811f1a46295d899349
title: Presto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e83ee876b376b55dd5c876ac59acdb0f4c4bfddede6a3843a6d9cbdd59b124c3
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Presto

En este artículo se describe cómo conectar Tableau a una base de datos de Presto y cómo configurar la fuente de datos.

Tableau se conecta a Presto 141t desde Teradata y a las instancias de Presto local y Amazon EMR Presto en la versión 0.148 de Presto.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Catálogo
- Método de autenticación:
    
    - Nombre de usuario
    - LDAP
        
        Nota: La autenticación LDAP está disponible a partir de la versión 10.3.2 de Tableau Desktop.
- Credenciales de inicio de sesión. Las elecciones dependen del método de autenticación que elija y pueden incluir los datos siguientes:
    
    - Nombre de usuario
    - Contraseña
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

**Nota:** si se está conectando a PrestoDB, descargue el controlador apropiado de la página de PrestoDB. Si se está conectando a Trino (anteriormente PrestoSQL), descargue el controlador apropiado de la página de Trino. El controlador Trino solo funciona en las versiones de Tableau 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 y posteriores.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Presto. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor al que desea conectarse.
    2. Escriba el nombre del catálogo.
    3. Seleccione el método de autenticación: Nombre de usuario o LDAP, y escriba las credenciales cuando se le soliciten.
        
        Active la casilla de verificación Requerir SSL al conectarse a un servidor SSL.
    4. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    5. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione el icono de búsqueda o bien escriba el nombre del esquema en el cuadro de texto, seleccione el icono de búsqueda y, luego, seleccione el esquema.
    3. En el cuadro de texto Tabla, seleccione el icono de búsqueda, o bien escriba el nombre de la tabla, seleccione el icono de búsqueda y, luego, seleccione la tabla.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [SSL unidireccional para conexiones JDBC](https://help.tableau.com/current/pro/desktop/es-es/jdbc_ssl_config.htm): configurar la confianza de un certificado autofirmado o un certificado de CA cuando utilice un SSL unidireccional con un conector JDBC.