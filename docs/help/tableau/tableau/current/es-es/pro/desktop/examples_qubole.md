---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a930398cf602d4bf252bd46fbaf21163ffc7a504412504680f527c1ca2cb5cde
title: Qubole Presto (obsoleto)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8c3cd190afb0677cdcf63c6a5ce75783f7f73738dad0f90f31c86c9363e7fb4
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Qubole Presto (obsoleto)

En este artículo, se describe cómo conectar Tableau a Qubole Presto y cómo configurar la fuente de datos.

**Importante:** A partir de la versión 2026.2, el conector Qubole Presto ha quedado obsoleto y se retirará en una versión futura.Puede usar el conector hasta que se retire.Una vez que se retira el conector, se elimina de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba.Por lo general, un conector obsoleto se retirará 1 o 2 versiones después de que esté obsoleto.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Punto del extremo: URL del punto del extremo basado en la región donde tiene la cuenta de Qubole
- Nombre de Catalog ('hive' es el valor por defecto)
- Etiqueta del clúster
- Contraseña (token de la API)
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Qubole Presto.Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor.A continuación, siga estos pasos:
    
    1. Introduzca el Punto del extremo.
        
        **Nota:** Un usuario avanzado puede utilizar las propiedades adicionales en el campo del **Punto del extremo**; por ejemplo: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Para obtener más información, consulte la sección "Propiedades adicionales (opcional)" del tema [Establecer la cadena de conexión JDBC](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) en el sitio web de Qubole.
    2. Introduzca el nombre de Catalog.
    3. Introduzca la Etiqueta del clúster.
    4. Introduzca la Contraseña, que es un token de la API.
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

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.