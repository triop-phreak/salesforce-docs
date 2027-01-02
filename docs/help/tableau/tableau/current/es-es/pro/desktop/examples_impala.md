---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f2289303b3a89baff3b7026e9ca62f84f44cb37ee5376cec55f047080cc5592
title: Impala
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8a652b12e32e2f42e295de93ae4d716150f97c4d4df98cadedacf3ee83a0657
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Impala

En este artículo se describe cómo conectar Tableau a una base de datos de Impala y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre y puerto del servidor que hospeda la base de datos a la que desea conectarse
- Método de autenticación:
    
    - Sin autenticación
    - Kerberos
    - Nombre de usuario
    - Nombre de usuario y contraseña
    - OAuth 2.0/OIDC
- Tipo de transporte (solo autenticación de nombre de usuario y contraseña): 
    
    - Binario
    - SASL
- Las credenciales de inicio de sesión dependen del método de autenticación que elija y pueden incluir los datos siguientes:
    
    - Nombre de usuario
    - Contraseña
    - Dominio
    - FQDN de host
    - Nombre del servicio
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

Nota: Asegúrese de que utiliza los controladores más recientes. Para obtener los controladores más recientes, consulte [Impala](http://www.tableau.com/es-es/support/drivers) en la página Descarga de controladores de Tableau.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Impala. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que hospeda la base de datos y el número de puerto que desea usar. El puerto 21050 es el valor predeterminado.
    2. En la lista desplegable **Autenticación**, seleccione el método de autenticación que quiera utilizar:
        
        - Seleccione **Sin autenticación** si el servidor no requiere credenciales para acceder
        - Seleccione **Kerberos** si su entorno requiere Kerberos
        - Seleccione **Nombre de usuario** si el servidor solo requiere un nombre de usuario
        - Seleccione **Nombre de usuario y contraseña** si el servidor está protegido por contraseña
        - Seleccione **Iniciar sesión con OAuth** para usar OAuth 2.0/OIDC para federar la identidad de un IdP externo a Impala y seleccione la opción **Proveedor de OAuth** que usted configuró. Para obtener más información sobre cómo configurar esto, consulte [Configurar OAuth externo para Impala](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_impala.htm).
    3. Escriba la información que se le solicite. Esta información depende del método de autenticación que elija.
    4. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    5. Seleccione Iniciar sesión.
        
        Seleccione la opción Requerir SSL al conectarse a un servidor SSL.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente: 
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione el icono de búsqueda o bien escriba el nombre del esquema en el cuadro de texto, seleccione el icono de búsqueda y, luego, seleccione el esquema.
    3. En el cuadro de texto Tabla, seleccione el icono de búsqueda, o bien escriba el nombre de la tabla, seleccione el icono de búsqueda y, luego, seleccione la tabla.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).
        
        **Nota:** Este tipo de base de datos solo admite las operaciones de unión de igual (=).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

## Otros artículos de esta sección