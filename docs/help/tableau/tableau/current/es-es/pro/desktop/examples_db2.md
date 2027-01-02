---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41d7e39f8d6faa7f5a97e832eafb2ce3efb5b087b466a209e954d9c5e9a394bc
title: IBM DB2
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa2f2b6b516c9cd19068b2276a8d51c4448d2cc1d8e43ef093980005a3f5bd2b
description: En este artículo se describe cómo conectar Tableau a una base de datos de IBM DB2 y cómo configurar la fuente de datos
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# IBM DB2

En este artículo se describe cómo conectar Tableau a una base de datos de IBM DB2 y cómo configurar la fuente de datos. También puede usar este conector para conectarse a una base de datos IBM DB2 para z/OS. Consulte [Especificaciones técnicas](http://www.tableau.com/es-es/products/techspecs) para ver qué bases de datos de DB2 son compatibles.

**Nota:** Tableau admite todas las versiones de las plataformas del sistema operativo IBM excepto la serie "i".

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor donde se hospeda la base de datos a la que desea conectarse (Nombre de host) y número de puerto
- Nombre de la base de datos
- Nombre de usuario (ID de usuario) y contraseña
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Use este conector con Tableau Desktop en un equipo Windows.

### Configuración de puertos

El número de puerto depende del tipo de servidor al que se conecta y de si se conecta a un puerto cifrado. Por lo general debe usar el puerto 50 000 si no está cifrado o el puerto 60 000 si está cifrado. Es posible que su servidor esté configurado para usar un puerto no estándar. Póngase en contacto con su administrador si no sabe a qué puerto conectarse.

### Requisitos de SSL

Este conector le permite conectarse al servidor mediante la autenticación SSL. Si trabaja en un entorno de SSL, es probable que el equipo ya esté configurado para admitir SSL. Si tiene problemas para establecer una conexión SSL con Tableau, asegúrese de tener instalado en el equipo el siguiente software de IBM:

- IBM Data Server Runtime Client 10.5fp3 o superior

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione IBM DB2. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que hospeda la base de datos (Nombre de host), el número de puerto y el nombre de la base de datos a la que desea conectarse.
    2. Escriba su nombre de usuario (ID de usuario) y contraseña.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
    3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    4. Seleccione Iniciar sesión.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

**Nota:** Tableau no admite el tipo de datos DECFLOAT.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

[Conexión de Tableau a una base de datos Db2](https://www.ibm.com/support/knowledgecenter/es/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - Consulte las instrucciones sobre la conexión en el sitio web de IBM.