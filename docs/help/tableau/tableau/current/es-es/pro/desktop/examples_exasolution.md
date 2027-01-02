---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 623d9875182dfb79acad278d15918402fce081e53c5ff9b88f9054f2275379f7
title: Exasol
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_exasolution.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_exasolution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ed0466e5e1eb144e334237b4fc613595b8bfe4b85d9292a65510b17ef3fd26d
description: Connect Tableau to data in the Exasol platform and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Exasol

En este artículo, se explica cómo conectar Tableau a datos almacenados en la plataforma Exasol y cómo configurar la fuente de datos. Tableau se puede conectar a la versión 4.2 y posteriores de Exasol.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor al que desea conectarse
- Nombre de usuario y contraseña
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Exasol. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor al que desee conectarse.
    2. Escriba el nombre de usuario y la contraseña.
    3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    4. Seleccione Iniciar sesión.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.