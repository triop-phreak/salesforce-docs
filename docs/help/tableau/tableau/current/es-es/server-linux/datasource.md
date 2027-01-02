---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46692f3f617d129eb1af9338961ef16036ac9222c99d21eddd6437eb85491d4e
title: Fuentes de datos de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29be4449ab5a665979ad215bb197f7e886ded21839562a3ff7e83417d2900e89
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[Saltar al contenido principal](#main-content)

# Fuentes de datos de Tableau Server

Cuando sus usuarios de Tableau desean compartir conexiones de datos que han definido, pueden publicar las fuentes de datos en Tableau Server. Cuando se publica una fuente de datos en el servidor, los otros usuarios pueden conectarse a ella desde su propio libro de trabajo. Cuando se actualizan los datos en la fuente de datos de Tableau, todos los libros de trabajo conectados aplican los cambios.

¿Busca Tableau Server en Windows? Consulte [Fuentes de datos de Tableau Server](https://help.tableau.com/current/server/es-es/datasource.htm "Abre el tema en una nueva pestaña del navegador").

Una fuente de datos de Tableau Server se compone de metadatos que describen lo siguiente:

- **Información de conexión**: define si los datos se encuentran en una base de datos en tiempo real o en una extracción y cuáles de dichos datos deben llevarse a Tableau.
- **Personalización y limpieza**: incluye información que facilita el uso eficiente de los datos. Por ejemplo, cálculos, conjuntos, grupos, agrupaciones, parámetros, formato de campo personalizado, etc.
- **Instrucciones de actualización y acceso de datos**: incluye la ubicación del servidor de base de datos subyacente (ya sea de forma local o en la nube), rutas de red para datos basados en archivos, información de seguridad como credenciales o tokens de acceso y otra información relacionada.

Además de ayudar a los usuarios a crear datos coherentes y fiables, las fuentes de datos de Tableau ofrecen ventajas como administrador. Dado que varios libros de trabajo se pueden conectar a una fuente de datos, puede reducir la proliferación de fuentes de datos y ahorrar espacio de almacenamiento y tiempo de procesamiento. Cuando se descarga un libro de trabajo que se conecta a una fuente de datos de Tableau con una conexión de extracción, la extracción permanece en el servidor, por lo que se reduce el tráfico de red. Por último, si una conexión necesita un controlador de base de datos, solo es necesario instalar y mantener el controlador en el servidor, en lugar de tener que hacerlo en el equipo de cada usuario. Si usa Tableau Cloud, todos los controladores compatibles están disponibles para las fuentes publicadas en su sitio.

## Administración de fuentes de datos

Puede realizar algunas o todas las tareas de administración en una fuente de datos si tiene uno de los siguientes niveles de acceso:

- Administrador de sitio o de servidor
- Líder de proyecto o propietario del proyecto donde se ha publicado la fuente de datos
    
    El acceso completo de líder de proyecto solo está disponible con algunos roles en el sitio. Para obtener información, consulte [Administración a nivel de proyecto](https://help.tableau.com/current/server-linux/es-es/projects.htm#project-admin).
- Propietario de fuente de datos

A menos que sea un administrador de sitio o de servidor, es posible que no tenga acceso a todas las tareas de administración. Por ejemplo, si el menú Permisos no está disponible, lo más probable es que los permisos del proyecto estén bloqueados, lo que impide establecer permisos en libros de trabajo y fuentes de datos individuales.

**Consejo:** una práctica recomendada consiste en designar a una persona o equipo para que administre todas las fuentes de datos publicadas en un proyecto o en todo el sitio, de modo que todas las fuentes de datos se puedan mantener bajo las mismas directrices.

Para realizar las tareas de administración a las que tiene acceso, siga estos pasos:

1. Inicie sesión en el sitio y, en la pestaña Contenido, seleccione Explorar > Fuentes de datos.
2. En una fuente de datos, seleccione el menú Acciones (…).
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/data_source_actions_server.png)

- Nuevo libro de trabajo o Descargar: cree un nuevo libro de trabajo en el entorno del navegador que se conecta a esta fuente de datos. También puede descargar la fuente de datos para utilizarla de forma local.
- **Categoría:** añada o elimine categorías de palabra clave. Las categorías pueden contener una sola palabra o varias palabras delimitadas por comas.
- Mover: mover una fuente de datos de un proyecto a otro. Para ello es necesario aplicar una configuración específica en cada proyecto. Para obtener más información, consulte [Requisitos para mover recursos](https://help.tableau.com/current/server-linux/es-es/projects_add.htm#move-perms)
- **Permisos:** vea o actualice los permisos que especifican qué usuarios o grupos pueden conectarse a la fuentes de datos, modificarla o descargarla. Si esta acción no está disponible, los permisos del proyecto podrían estar bloqueados y solo el administrador o el líder del proyecto pueden cambiar los permisos.
- **Cambiar propietario:** asignar a un usuario como propietario le proporciona acceso completo.
- **Actualizar extractos**: si una fuente de datos incluye un extracto, puede asignar el extracto a un programa de actualización.
    
    Para obtener información, consulte [Actualizar los datos de un programa](https://help.tableau.com/current/server-linux/es-es/schedule_add.htm).
- **Consultar el historial de revisión de la fuente de datos**
- **Eliminar:** Eliminar una fuente de datos afecta a los libros de trabajo que se conectan a ella. Antes de eliminar una fuente de datos, asegúrese de que no haya ningún libro de trabajo conectado a ella o edite los libros de trabajo relevantes para que usen otra fuente de datos.

En el caso de las fuentes de datos que son conexiones proxy, los administradores pueden estar al tanto de la forma en que los usuarios que se autentican en la base de datos y si se han instalado los controladores adecuados. Para obtener más información, consulte [Controladores de bases de datos](https://help.tableau.com/current/server-linux/es-es/dbdriver.htm) y [Seguridad de datos](https://help.tableau.com/current/server-linux/es-es/security_data.htm).

## Restricciones

Las fuentes de datos publicadas a menudo funcionan como fuentes de datos seleccionadas y confiables. Por tanto, hay restricciones sobre cómo se pueden modificar y utilizar.

Los alias y cálculos no se pueden editar.

- Tampoco se pueden crear nuevos alias. Los campos se pueden duplicar y la copia se puede nombrar.
- Se pueden crear nuevos cálculos. El cálculo existente también se puede copiar y se puede editar la copia.

Las relaciones y las combinaciones no se pueden editar.

Las fuentes de datos publicadas no pueden utilizarse en las uniones o las relaciones.

- Utilice combinaciones para combinar fuentes de datos publicadas.