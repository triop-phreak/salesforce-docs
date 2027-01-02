---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fb73dad965e72a46371ee8e0df036d62c2f91ca26f508548f2b92e2ddb2285a
title: Apache Impala
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb00ab67316b786400a6ba2947d26a9d87c0677863ab0d4d38ec9613dd998494
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Apache Impala

En este artículo se describe cómo conectar Tableau para abrir la fuente Apache Impala y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor donde se hospeda la base de datos a la que desea conectarse y número de puerto
- Autenticación:
    
    - Ninguno
    - LDAP
    - Integrado (Kerberos)
- El nombre de usuario y la contraseña, según el método de autenticación que elija
- Modo de transporte
- Base de datos
- Versión del protocolo de Thrift
- ¿Va a conectarse a un servidor SSL?

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Apache Impala. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre de **Servidor** y el **Puerto**.
    2. Seleccione un método de **autenticación** e introduzca un nombre de usuario y una contraseña si se le solicita.
    3. Seleccione un **Modo de transporte**
    4. (Opcional) Escriba una **base de datos** a la que conectarse.
    5. Establezca **Usar SSL** en **True** si se requiere SSL.
    6. (Opcional) Especifique el certificado del servidor SSL en formato PEM completo o proporcione una ruta de archivo local al certificado. Si no se especifica, se acepta cualquier certificado de confianza del equipo.
    7. Seleccione una **versión del protocolo** de Thrift.
    8. Seleccione **Iniciar sesión**.
        
        **Nota:** Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si aún no puede conectarse, póngase en contacto con el administrador de red o con el administrador de la base de datos.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre de la fuente de datos en la parte superior de la página y luego escriba un nombre único para la fuente de datos.
    2. Seleccione una base de datos en la lista desplegable Base de datos.
    3. En Tabla, seleccione una tabla o use el campo de búsqueda para buscar una tabla por el nombre.
    4. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.