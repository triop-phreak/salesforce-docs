---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb89808d59f801424c0c65ec8ffb296616933548fde2fceca279c5ed2e7681e4
title: Descargar vistas y libros de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21d2e5b6af1bc5f2f287d1f5f9638feb1e60d3c4ea5c186e88dc837bba1d8d40
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Descargar vistas y libros de trabajo

**Nota:** Para vincular a vistas en otros formatos en lugar de descargarlas, consulte [Enlace a un PNG, PDF o CSV de una vista](https://help.tableau.com/current/pro/desktop/es-es/link_view.htm). O bien, si utiliza Tableau Desktop, consulte [Exportar vistas](https://help.tableau.com/current/pro/desktop/es-es/save_export_image.htm) y [Exportar datos](https://help.tableau.com/current/pro/desktop/es-es/save_export_data.htm).

1. En la parte superior de una vista en Tableau Cloud o Tableau Server, haga clic en Descargar.También puede hacer clic en el botón de descargar ![Icono de descarga, representado por un rectángulo con una flecha hacia abajo.](/tableau/current/es-es/pro/desktop/es-es/Img/download_icon.png) en la página.
    
    ![Icono de descarga con opción para elegir un formato para descargar.](/tableau/current/es-es/pro/desktop/es-es/Img/export1_92.png)
2. Seleccione un formato de descarga:
    
    **Nota:** Los formatos de descarga disponibles dependen de los permisos concedidos por los propietarios de contenido y los administradores del sitio de Tableau.
    
    ![Menú contextual de descarga con opción para descargar un PowerPoint resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/export_pp_online2.png)
    
    - **Imagen**: descarga una imagen en formato .png.Los filtros, parámetros o selecciones aplicados actualmente en Tableau se reflejan en la imagen descargada.Para vistas que incluyen extensiones u objetos de Pulse, consulte [Exportar vistas con extensiones y objetos de Pulse](#Exportin).
    - **Datos**: se abre una pestaña nueva en la ventana del navegador donde se recogen los datos de la vista en un resumen y al detalle.También puede descargar los datos como un archivo de valores separados por comas (.csv).
        
        Cuando descarga desde un dashboard, primero haga clic en la hoja específica con los datos que desee.
    - **Tabulación cruzada**: abre una ventana de diálogo para seleccionar las opciones de descarga.Si ve un dashboard, seleccione una hoja del dashboard para descargarla.En Seleccionar formato, seleccione .csv o Microsoft Excel .xlsx.
        
        En los dashboard se mostrarán todas las hojas, incluidas las hojas ocultas.
        
        Los filtros, parámetros o selecciones aplicados actualmente en Tableau se reflejan en la tabulación cruzada descargada.
    - **PDF**: abre una ventana de diálogo para seleccionar las opciones de descarga.En **Incluir**, seleccione la parte del libro de trabajo que quiere descargar.Seleccione esta vista, hojas específicas de un libro de trabajo o dashboard, o seleccione todo.Elija una escala a fin de controlar la apariencia de la imagen en el PDF.Seleccione un tamaño de papel y una orientación.
        
        Si descarga un dashboard al formato PDF, los objetos de página web no se incluirán.
    - **PowerPoint**: descarga las hojas seleccionadas como imágenes en diapositivas individuales en una presentación de PowerPoint.Para las vistas sin pestañas, solo puede seleccionar el contenido visible.Sin embargo, las hojas ocultas visibles en un panel se pueden seleccionar si elige Hojas específicas de este libro de trabajo. Si selecciona una hoja de historia, todos los puntos de historia se exportan como diapositivas separadas.
        
        Los filtros, parámetros o selecciones aplicados actualmente en Tableau se reflejan en la presentación exportada.El archivo de PowerPoint generado incluye una diapositiva de título con el nombre del libro de trabajo y la fecha en que se generó el archivo.El título es un hipervínculo que abre el libro de trabajo en Tableau Cloud o Tableau Server.
    - **Libro de trabajo de Tableau**: Descarga un libro de trabajo que puede abrir con Tableau Desktop.(Como alternativa, puede seleccionar Servidor > Abrir libro de trabajo en Tableau Desktop).
        
        Tiene la opción de descargar el libro de trabajo en distintas versiones de Tableau o mantenerlo en su versión actual.Por ejemplo, si el libro de trabajo se tiene que abrir en Tableau Desktop, 2022.2, seleccione Tableau 2022.2.Para obtener información sobre la compatibilidad de versiones, consulte [Hacer que los libros de trabajo sean compatibles con versiones más antiguas](https://help.tableau.com/current/pro/desktop/es-es/publish_version_compatibility.htm).
        
        Al descargar libros de trabajo y vistas, el contenido del archivo .twb o .twbx se almacena en texto sin formato.Cualquiera que abra el archivo podrá leer todos los datos, incluidos los valores de filtro que pueden dar pistas semánticas sobre los datos.

## Exportar vistas con extensiones y objetos de Pulse

A partir de la versión 2026.1 de Tableau, las exportaciones de imágenes en Tableau Cloud admiten extensiones de visualizaciones, extensiones de dashboard y objetos de dashboard de Pulse para descargas de imágenes, suscripciones y exportaciones de la API de REST.Las exportaciones de PDF y PowerPoint no admiten estos objetos y pueden aparecer en blanco.

### Qué se exporta

- **Tableau Cloud:** Solo las extensiones de confianza de Tableau y los objetos de Pulse se incluyen en las exportaciones.Las extensiones habilitadas para la red no se procesan.
- **Tableau Server:** Las exportaciones incluyen contenido accesible a través del Servicio de instantáneas de contenido web según las directivas de red de su organización, incluidas las extensiones habilitadas para la red, los objetos de página web y los objetos de imagen web.No se admiten objetos de Pulse.
- Tableau Desktop: Las exportaciones de imágenes admiten extensiones de dashboard, pero no extensiones de visualizaciones.

### Estado de renderización y creación

- Las exportaciones reflejan el estado de publicación o una vista personalizada guardada.Las selecciones manuales o los resaltados temporales no se conservan.
- En la creación web, debe guardar el libro de trabajo antes de que estos objetos aparezcan en una descarga.

### Exportación de imágenes mejorada para Tableau Server

A partir de la versión 2026.3.1 de Tableau, Tableau Server incluye el servicio de instantáneas de contenido web para exportar imágenes de vistas que contienen contenido renderizado en la web, tanto en Windows como en Linux.

- **Cómo funciona:** Cuando una vista contiene contenido representado en la web que la exportación heredada no puede capturar, el servicio carga la vista con un cliente de servidor y genera una imagen de instantánea (PNG).
- **Límites de la red:** En Tableau Server, el servicio sigue las directivas de red y la configuración del firewall de su organización.
- **Controles de TSM:** De forma predeterminada, se ejecuta una instancia.Puede escalar en varios nodos o deshabilitar el servicio para usar solo exportaciones heredadas.

**Nota:** La descarga de cantidades de datos extremadamente grandes puede afectar al rendimiento del servidor o provocar que la operación no se complete correctamente.Verifique la salida al ejecutar trabajos de exportación masiva o al generar exportaciones a partir de vistas complejas.