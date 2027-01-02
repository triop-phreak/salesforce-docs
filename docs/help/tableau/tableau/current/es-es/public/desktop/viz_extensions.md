---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b57f27c253e8da3e4013ddce2ac8ecb2a976fb154c9b82dd1cb475d9ad92560
title: Agregar extensiones de visualización a su hoja de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a098f27b8e9b90692bebc8b6697e21daae5534cb54bde4a35739bdab7446d61
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Agregar extensiones de visualización a su hoja de trabajo

Las extensiones de visualización son aplicaciones web que pueden ampliar las capacidades visuales nativas de Tableau.Las extensiones de visualización ofrecen a los usuarios la capacidad de interactuar con tipos de visualización personalizados en las hojas de trabajo.

Las extensiones de Tableau amplían la funcionalidad de las hojas de trabajo con la ayuda de aplicaciones web creadas por Tableau, por nuestros socios y por los desarrolladores de terceros de nuestra comunidad.Si es un desarrollador y quiere crear sus propias extensiones, consulte la documentación de la [API de extensiones de Tableau](https://tableau.github.io/extensions-api/) en GitHub.

Una extensión de visualización es similar a una [extensión de dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) en el sentido de que se trata de una aplicación web alojada en [Tableau Exchange.](https://exchange.tableau.com/es-es/)Se diferencia de una extensión de dashboard en que la agrega a una hoja de trabajo cuando crea la visualización en lugar de agregarla a un dashboard en forma de objeto.

## Agregar una extensión de visualización a una hoja de trabajo

Hay dos formas de agregar una extensión de visualización a su hoja de trabajo mediante la tarjeta Marcas.Si ya la ha descargado a través de Tableau Exchange, puede agregarla como un archivo local.También puede descargarla desde Tableau Exchange durante el flujo de creación de la visualización.

### Agregar una extensión de visualización como un archivo local

Si ya ha seleccionado y descargado una extensión de Viz de Tableau Exchange, se guardará en su equipo como un archivo .trex.

1. Abra un libro de trabajo de Tableau y conéctese a su fuente de datos.
2. En una hoja de trabajo, vaya a la tarjeta Marcas y expanda el menú desplegable Tipo de marca.
3. En Extensiones de visualización, seleccione Añadir extensión.  
      
    ![El menú desplegable de la tarjeta Marcas con la opción Extensiones de visualización.](/tableau/current/es-es/public/desktop/es-es/Img/viz_ext_marks_AddExt.png)
4. En el cuadro de diálogo Añadir una extensión que aparece, seleccione Acceder a extensiones de visualización locales.  
      
    ![El cuadro de diálogo Añadir una extensión con la opción de acceder a extensiones de visualización locales.](/tableau/current/es-es/public/desktop/es-es/Img/viz_ext_addlocal.png)
5. Navegue hasta el archivo .trex que ha guardado y ábralo.
6. Si se le solicita, permita o deniegue el acceso de la extensión de visualización a los datos del libro de trabajo.

La extensión de visualización se carga en la vista, y el tipo de marca cambia al nombre de la extensión.

### Agregar una extensión de visualización mientras crea la visualización

Si aún no ha seleccionado y descargado una extensión de visualización, puede hacerlo durante el flujo de creación de una visualización.

1. Abra un libro de trabajo de Tableau y conéctese a su fuente de datos.
2. En una hoja de trabajo, vaya a la tarjeta Marcas y expanda el menú desplegable Tipo de marca.
3. En Extensiones de visualización, seleccione Añadir extensión.  
      
    ![El menú desplegable de la tarjeta Marcas con la opción Extensiones de visualización.](/tableau/current/es-es/public/desktop/es-es/Img/viz_ext_marks_AddExt.png)
4. En el cuadro de diálogo Agregar una extensión que aparece, seleccione la extensión de visualización que desea cargar en la hoja de trabajo.En este ejemplo, vamos a cargar un diagrama de Sankey creado por Tableau.  
      
    ![El cuadro de diálogo Añadir una extensión para buscar y añadir una extensión desde Tableau Exchange.](/tableau/current/es-es/public/desktop/es-es/Img/viz_ext_addext.png)
5. Si se le solicita, permita o deniegue el acceso de la extensión de visualización a los datos del libro de trabajo.Para obtener más información, consulte Seguridad de datos, extensiones habilitadas por red y con Sandbox.
6. Seleccione Abrir.  
      
    ![La página de descripción de Tableau Exchange para el diagrama de Sankey, desarrollada por Tableau.\]](Img/viz_ext_exchange.png)

La extensión de visualización se carga en la vista, y el tipo de marca cambia al nombre de la extensión.  
  
![El menú desplegable de la tarjeta Marcas con la extensión Sankey ampliada en la sección Extensiones de visualización.](/tableau/current/es-es/public/desktop/es-es/Img/viz_ext_add_sankey.png)

## Utilizar la tarjeta Marcas para codificar sus marcas

Arrastre los campos a los cuadros de codificación de la tarjeta Marcas para crear la visualización. El desarrollador establece los cuadros de codificación de marcas y las opciones de formato.Consulte la descripción de la extensión en Tableau Exchange para obtener información sobre la extensión de visualización que está cargando.

Para continuar el ejemplo de la extensión Sankey, siga estas instrucciones de codificación:

La extensión Sankey está diseñada para utilizar la codificación específica de la extensión para los **Niveles** y los **Enlaces**.Estos se pueden usar con los cuadros de codificación de marcas integrados Descripción emergente y Detalles para crear el diagrama de Sankey en la hoja de trabajo.

- **Nivel**: los niveles de Sankey representan las dimensiones categóricas relacionadas por el diagrama de Sankey.En esta extensión, puede incluir hasta 5 dimensiones discretas como niveles.
- **Enlace**: los enlaces de Sankey conectan las categorías en el diagrama de Sankey.Esta codificación dimensionará el ancho de cada enlace en función de una medida numérica.

## Administrar extensiones de libros de trabajo

A partir de Tableau 2026.2, puede ver, eliminar o reemplazar todas las extensiones utilizadas en su libro de trabajo desde una ubicación.

Para administrar sus extensiones:

1. En la barra de herramientas, seleccione Análisis y, a continuación, Administrar extensiones de libro de trabajo.  
      
    ![Un menú desplegable de análisis que muestra varias configuraciones y una opción resaltada de Administrar extensiones de libro de trabajo.](/tableau/current/es-es/public/desktop/es-es/Img/vizext_manageextensions.png)
2. En el cuadro de diálogo Administrar extensiones de libros de trabajo, seleccione la extensión que desea gestionar.  
      
    ![Una ventana de diálogo Administrar extensiones de libro de trabajo que muestra los detalles de la extensión Sankey seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/vizext_manageextension_dialog.png)
3. Seleccione una de las siguientes acciones:
    
    **Eliminar la extensión**: Seleccione Eliminar para eliminar la extensión del libro de trabajo.Puede ver dónde se usa actualmente la extensión en el cuadro de diálogo Extensiones de libro de trabajo.Al eliminar una extensión, se elimina de todas las hojas de trabajo, dashboards e historias.Las visualizaciones que usan la extensión cambian al tipo de marca Automático en la tarjeta Marcas.
    
    **Reemplace la extensión:** Seleccione Reemplazar para cambiar a una extensión diferente.Seleccione la extensión que quiera cambiar y seleccione Confirmar.Al reemplazar una extensión, se reemplazan todas las instancias de la extensión en todo el libro de trabajo.Tableau intenta conservar su configuración siempre que sea posible, pero la configuración puede ser diferente entre extensiones o versiones.
4. Cuando termine de realizar las actualizaciones, seleccione Aceptar.

Nota: Si el libro de trabajo no contiene ninguna extensión, el cuadro de diálogo mostrará el mensaje “No hay extensiones en este libro de trabajo”.

## Comprobar que las extensiones están permitidas en Tableau Cloud

Si no puede agregar una extensión de visualización, compruebe si las extensiones están permitidas en su sitio.Un administrador de Tableau debe permitir que las extensiones se ejecuten en un sitio y añadir extensiones habilitadas por red a una lista de extensiones aceptadas.Los administradores solo deben permitir extensiones que haya probado y en las cuales confíe.

Para obtener más información sobre cómo agregar extensiones habilitadas por red a una lista de permitidos, consulte [Ayuda de Tableau: Cambiar la configuración predeterminada de un sitio.](https://help.tableau.com/current/server/es-es/dashboard_extensions_server.htm#change-the-default-settings-for-a-site)

### Seguridad de datos, extensiones de confianza de Tableau y extensiones habilitadas por red

Las extensiones son aplicaciones web disponibles en dos formatos:

- _Las extensiones de confianza de Tableau_ se han revisado específicamente e implementado en hosts administrados por Tableau.Se trata de extensiones desarrolladas y administradas por Tableau, extensiones creadas por socios de Tableau Exchange e implementadas con el servicio de revisión y alojamiento de extensiones de Tableau, así como extensiones dentro de nuestro host de extensiones con sandbox heredado.
- _Las extensiones habilitadas por red_ están alojadas en un host de terceros.Estas extensiones permiten a los desarrolladores gestionar la entrega de sus extensiones sin la mediación de Tableau.Son extensiones que los socios administran directamente para proporcionar un mejor soporte de producción, extensiones que se alojan e implementan dentro de su red local y extensiones que requieren comunicación con servicios de terceros fuera de Tableau.

Antes de permitir una extensión habilitada por red, debe asegurarse de que confía en el desarrollador y en el sitio web en el que está alojada.Puede encontrar información sobre la URL donde se aloja la extensión y qué tipo de acceso a datos solicita el desarrollador en el cuadro de diálogo Administrar extensiones de libros de trabajo.  
  
![Un cuadro de diálogo Administrar extensiones de libro de trabajo que muestra una sección de detalles de extensión resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/vizext_manageextension_dialog_magnified.png)

De forma predeterminada, las extensiones usan el protocolo HTTPS, que garantiza un canal cifrado para el envío y la recepción de datos, y asegura privacidad y seguridad.Para obtener más información acerca de la seguridad de datos al usar extensiones, consulte [Extensión de seguridad: práctica recomendada para la implementación](https://help.tableau.com/current/server/es-es/security_extensions.htm).

### Permitir o denegar una extensión habilitada por red

De forma predeterminada, las extensiones habilitadas por red deben solicitar permiso para ejecutarse.Este cuadro de diálogo de permisos proporcionará información sobre el servidor de terceros en el que está alojado y el nivel de acceso a datos que requiere la extensión.Le recomendamos que revise esta información antes de permitir que se ejecute una extensión.

Normalmente, las extensiones acceden a datos visibles en una vista.Una extensión puede solicitar un acceso a datos más detallados en el libro de trabajo cuando solicita “Acceso a datos completos”.Esto puede incluir el acceso a datos subyacentes completos, nombres de tablas y campos de fuentes de datos e información sobre conexiones de fuentes de datos.Antes de permitir que la extensión se ejecute en el libro de trabajo, debe revisar la información declarada en el cuadro de diálogo de permisos de extensión y decidir si desea permitir o denegar que la extensión se ejecute y tenga acceso a los datos.

### Restablecer el acceso a los datos de su extensión habilitada por red

Si elige Denegar en lugar de Permitir en el cuadro de diálogo de permisos de la extensión, la extensión no se cargará en su hoja de trabajo.Si la extensión es de confianza y desea permitir el acceso, puede restablecer los permisos añadiendo de nuevo la misma extensión de visualización al libro de trabajo, lo que volverá a cargar el cuadro de diálogo de solicitud de permisos.

### Asegúrese de que la extensión tenga permisos para acceder al libro de trabajo o a la vista

Si publica un libro de trabajo que contiene una extensión, asegúrese de que la extensión tenga acceso a los datos visibles de la vista.Los datos visibles también se conocen como datos de resumen.Para otorgar este acceso en Tableau Server o Tableau Cloud, asegúrese de que el libro de trabajo o la vista otorgue permiso para descargar datos de resumen.La extensión no descarga sus datos.La extensión solo requiere permisos para poder interactuar con los datos de la vista.

En función de si seleccionó mostrar las hojas como pestañas al publicar el libro de trabajo, puede establecer el permiso para Descargar datos de resumen a nivel de libro de trabajo o de vista.Si las hojas no se mostraban como pestañas, debe establecer el permiso en el nivel de la vista.

Si publica el libro de trabajo o la vista en Tableau Public, la extensión también requiere acceso a los datos visibles.Para otorgar permiso, abra Configuración y seleccione Permitir acceso.

## Comprobar que JavaScript está habilitado en Tableau Desktop

Las extensiones de visualización interactúan con los datos que usa la biblioteca de la API de extensiones de Tableau, una biblioteca de JavaScript.Si desea utilizar extensiones, asegúrese de que JavaScript esté habilitado en la configuración de seguridad:

Seleccione Ayuda > Configuración y rendimiento > Establecer seguridad en la vista web del dashboard > Habilitar JavaScript.

## Obtener soporte para extensiones de visualización creadas por socios de Tableau y de terceros

Tableau no admite de forma directa extensiones creadas por terceros ni por socios de Tableau.Sin embargo, si necesita ayuda, algunos desarrolladores de extensiones proporcionan un enlace al sitio web del desarrollador, donde puede obtener asistencia.

Para obtener ayuda:

1. Busque el enlace al sitio web del desarrollador en el cuadro de diálogo Gestionar extensión del libro de trabajo o en la página de descripción de la extensión en Tableau Exchange.
2. Busque el ID y la versión de la extensión en el cuadro de diálogo Administrar extensión de libro de trabajo.Proporcionar estos detalles al desarrollador es esencial para la resolución de problemas, ya que confirma si se está utilizando una versión obsoleta y ayuda a identificar el origen del problema.
3. Póngase en contacto con el desarrollador de la extensión directamente a través del sitio web para desarrolladores.

Si tiene alguna pregunta relacionada con la API de extensiones, animamos a los desarrolladores a que compartan sus preguntas y busquen ayuda a través del [canal de Slack de DataDev](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) o [enviar un problema en GitHub](https://github.com/tableau/extensions-api/issues) para la API de extensiones.