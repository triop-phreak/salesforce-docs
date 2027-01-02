---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5eb2d10240eeafbaf1b438dc9555375defed1854dd05af0371b121a12f7f4bf
title: Apache Drill
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5281432631dcfd8086b7e307fb9f7f3ee804a22d17968d70b0b5f5ac1740a160
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Apache Drill

En este artículo se describe cómo conectar Tableau a los datos de Apache Drill y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Tipo de conexión:
    
    - Directa: nombre del servidor
    - Zookeeper: cuórum e ID de clúster
- Autenticación:
    
    - Sin autenticación
    - Nombre de usuario y contraseña

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Apache Drill. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Seleccione el método de conexión:
        
        - Directa: escriba el nombre del servidor.
        - Zookeeper: indique el cuórum y el ID de clúster.
    2. Seleccione el método de autenticación:
        
        - Sin autenticación
        - Nombre de usuario y contraseña: escriba el nombre de usuario y la contraseña.
    3. Seleccione Iniciar sesión.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Esquema, seleccione un esquema de la lista desplegable.
    3. En Tabla, seleccione una tabla y arrástrela al lienzo.
        
        Para obtener información sobre cómo conectar con varias tablas, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm).
    4. Seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.