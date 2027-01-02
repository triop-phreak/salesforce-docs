---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cee5f08409e46b7d6d981be523c646bba2677e0b2cd7e84bc981278cb3bf397f
title: IBM Informix
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 996a2c8edcd35bfe77dedff2ca8fc93b255246ef9f8cbef938cc4a57185a8335
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# IBM Informix

En este artículo se describe cómo conectar Tableau a una base de datos de IBM Informix y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor donde se hospeda la base de datos a la que desea conectarse (Nombre de host) y número de puerto
- Nombre de la base de datos
- Nombre de usuario (ID de usuario) y contraseña
- ¿Va a conectarse a un servidor SSL?

### Configuración de puertos

El número de puerto depende del tipo de servidor al que se conecta y de si se conecta a un puerto cifrado. Por lo general debe usar el puerto 50 000 si no está cifrado o el puerto 60 000 si está cifrado. Es posible que su servidor esté configurado para usar un puerto no estándar. Póngase en contacto con su administrador si no sabe a qué puerto conectarse.

### Requisitos de SSL

Este conector le permite conectarse al servidor mediante la autenticación SSL. Si trabaja en un entorno de SSL, es probable que el equipo ya esté configurado para admitir SSL. Si tiene problemas para establecer una conexión SSL con Tableau, asegúrese de tener instalado en el equipo el siguiente software de IBM:

- IBM Data Server Runtime Client 10.5fp3 o superior
- Biblioteca GSK8 SSL

**Nota:** Tenga en cuenta que IBM Data Server Runtime Client y GSK8 Library deben tener la misma versión de bits. Por ejemplo, ambos deben ser de 32 o de 64 bits. Para obtener más información, consulte [Installation of the GSK8 SSL Library](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) (Instalación de la biblioteca GSK8 SSL) en el sitio web de IBM.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en su equipo, vaya a la página de [descarga de controladores](https://www.tableau.com/es-es/support/drivers) para obtener instrucciones.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Informix. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que hospeda la base de datos (Nombre de host), el número de puerto y el nombre de la base de datos a la que desea conectarse.
    2. Escriba su nombre de usuario (ID de usuario) y contraseña.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
    3. Seleccione Iniciar sesión.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.