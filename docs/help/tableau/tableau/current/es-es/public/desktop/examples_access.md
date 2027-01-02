---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b484234827901775c75c857b6577a62487a4c023f189da0c690539af9b704f7a
title: Microsoft Access
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30d0bc688ac78b79b22b4a98d34d60b627614ff17edf8015878c842a368b827b
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Microsoft Access

En este artículo se describe cómo conectar Tableau a un archivo de Microsoft Access (\*.mdb o \*.accdb) y cómo configurar la fuente de datos. Tableau admite todos los tipos de datos de Access, salvo objeto e hipervínculo OLE.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del archivo de Access.
- Si el archivo está protegido con contraseña, necesitará la contraseña de la base de datos.
- Si el archivo tiene establecida la seguridad de grupo de trabajo, necesitará credenciales de seguridad de grupo de trabajo:
    
    - Nombre del archivo de grupo de trabajo
    - Usuario
    - Contraseña

Use este conector con Tableau Desktop en un equipo Windows.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Microsoft Access. Seleccione el archivo de Access al que quiera conectarse y, luego, seleccione Iniciar sesión.
    
    - Protegido con contraseña: si el archivo de Access está protegido con contraseña, seleccione Contraseña de la base de datos y escriba la contraseña.
    - Seguridad del grupo de trabajo: si el archivo de Access está protegido por la configuración de seguridad del grupo de trabajo, seleccione Seguridad de grupo de trabajo y escriba el nombre del archivo de grupo de trabajo, el usuario y la contraseña en los campos de texto correspondientes.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse. El nombre predeterminado se genera automáticamente según el nombre de archivo.
    2. Arrastre una tabla al lienzo. Puede arrastrar una tabla o una consulta.
    3. Seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/public/desktop/es-es/customsql.htm).

**Nota:** Si el archivo de Access contiene columnas de más de 254 caracteres de ancho, Tableau no podrá usar estos campos. Elimine las columnas de la tabla o modifíquelas para que se ajusten a 254 caracteres antes de conectarse con Tableau.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.