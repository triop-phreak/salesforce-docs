---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c8a149400260f7de6c7bdd4ec17a93e6cf49fff1f1f3f35a5e21f9d9b2d104b
title: Usar servidores Web Map Service (WMS)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4115c425738a6f13b17d83c18ff51839ad5a86de8704e18f2e8d5c1755aba54a
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Usar servidores Web Map Service (WMS)

In Tableau Desktop, se puede conectar a los servidores de mapas con el protocolo Web Map Service (WMS). WMS es un protocolo estándar que sirve para solicitar y recibir imágenes referenciadas geográficamente.

Se puede conectar a cualquier servidor WMS compatible con los estándares WMS 1.0.0, 1.1.0 o 1.1.1.

## Conectarse a un servidor WMS

1. En Tableau Desktop, seleccione Mapa > Mapas de fondo > Servidores WMS.
2. En el cuadro de diálogo Agregar servidores WMS, escriba la dirección URL del servidor al que quiera conectarse en Tableau y, a continuación, haga clic en Aceptar.

![Cuadro de diálogo Agregar servidores WMS con un campo vacío para la URL del servidor.](/tableau/current/es-es/public/desktop/es-es/Img/map_mapsources_wms1.png)

Puede agregar tantos servidores de mapas como quiera a un libro de trabajo. Cada servidor WMS que agrega aparece como mapa de fondo en el menú **Mapas de fondo**.

### Guardar un servidor WMS como fuente de mapas de Tableau

Después de añadir un servidor WMS al libro de trabajo, se guardará con este y estará disponible para cualquier persona con quien comparta el libro de trabajo. También puede guardar un servidor WMS como fuente de mapas de Tableau (.tms), que puede compartir con otras personas para que puedan conectarse rápidamente al servidor y usarlo en sus libros de trabajo propios.

Para obtener más información sobre cómo guardar un mapa como fuente de mapas de Tableau, consulte [Guardar una fuente de mapas](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_export.htm).

## Usar un mapa de fondo de WMS

Una vez conectado a un servidor WMS, puede crear una vista de mapa con el mapa de fondo WMS que crea Tableau.

**Para crear una vista de mapa con un servidor WMS:**

1. En Tableau Desktop, seleccione Mapa > Mapas de fondo y un mapa de fondo WMS para usarlo en la vista.
    
    ![Menú de mapas ampliado con mapas de fondo y el servicio de mapas web GeoServer seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/map_mapsources_wms4.png)
2. Agregue un campo geográfico a la vista.
    
    Para obtener más información, consulte [Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm).
    
    ![Se agregaron dos campos geográficos (país y estado) a una vista de un mapa de EE. UU.](/tableau/current/es-es/public/desktop/es-es/Img/map_mapsources_wms5.png)
3. Seleccione Mapa > Capas de mapas y, a continuación, seleccione las capas de mapas que quiera mostrar en la vista.
    
    Para obtener más información, consulte [Personalizar el aspecto del mapa](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm).
    
    ![Lista de capas de mapa que se pueden aplicar a una vista.](/tableau/current/es-es/public/desktop/es-es/Img/map_mapsources_wms6.png)

## Consideraciones sobre el rendimiento

El contenido, la velocidad y el rendimiento de un servidor WMS dependen de la red y el proveedor de WMS. Si su conexión a Internet se ha interrumpido o si trabaja detrás de un firewall restrictivo, puede utilizar el mapa de fondo sin conexión, que viene instalado con Tableau Desktop, a fin de evitar cualquier problema de rendimiento mientras crea su vista de mapa. Puede volver al servidor WMS siempre que quiera.

**Nota:** Con el mapa de fondo sin conexión, es posible que solo pueda acceder a un máximo de cuatro niveles de zoom. Para obtener más información, consulte [Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm).

## Sistemas de referencia espacial admitidos

Tableau da soporte de forma automática a la siguiente lista de códigos de sistemas de referencia espacial (SRS) o del European Petroleum Survey Group (EPSG). Los servidores WMS deben admitir al menos uno de los siguientes sistemas de referencia espacial para ser compatibles con las características de asignación de Tableau.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Códigos SRS/EPSG compatibles en Tableau:</b></p></td></tr><tr><td><p>3857 - WGS 84 / Pseudo-Mercator [PREDETERMINADO]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - Dato desconocido basado en la elipsoide GRS 80</p><p>4023 - MOLDREF99</p><p>4030 - Dato desconocido basado en la elipsoide WGS 84</p><p>4031 - Dato desconocido basado en la elipsoide GEM 10C</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Australian Antarctic</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web Mercator (Auxiliary Sphere)</p></td></tr></tbody></table>

## Consulte también:

[Usar mapas de Mapbox](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_mapbox.htm)

[Guardar una fuente de mapas](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_export.htm)

[Importar una fuente de mapas](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_import.htm)

[Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm)

[Personalizar el aspecto del mapa](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm)