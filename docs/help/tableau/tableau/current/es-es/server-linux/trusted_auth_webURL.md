---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c0111953e5b097cbdf398261cab2a5537d4be7eb105e6246d3d5ccaa01eb0f7
title: Mostrar la vista con el vale
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26c591cc9e81b194dfd0106f82f75c34dc0d5076e29582eeea95798f3634f171
description: Display an embedded view using a trusted ticket.
---
[Saltar al contenido principal](#main-content)

# Mostrar la vista con el vale

Después de [crear la solicitud POST](https://help.tableau.com/current/server-linux/es-es/trusted_auth_webrequ.htm), debe escribir el código que proporciona el servidor web con la ubicación de la vista y el vale de Tableau Server. Usará esta información para mostrar la vista. Cómo especificarlo depende de si la vista está incrustada y de si Tableau Server se ejecuta en sitios múltiples.

**Nota:** Los tickets de confianza se deben canjear por vistas. Luego, después de que se crea una sesión, los usuarios autenticados con tickets de confianza solo tendrán acceso a las vistas de forma predeterminada. No pueden acceder a los libros de trabajo, a las páginas de los proyectos ni a otro contenido alojado en el servidor. Este valor predeterminado se puede cambiar mediante la opción tsm `wgserver.unrestricted_ticket`.

## Ejemplos de vistas de Tableau Server

Este es un ejemplo de cómo especificar una vista a la que los usuarios solo acceden a través de Tableau Server (la vista no está incrustada):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Si Tableau Server ejecuta [varios sitios](https://help.tableau.com/current/server-linux/es-es/sites.htm) y la vista está en un sitio diferente al predeterminado, debe añadir `t/<site_id>` a la ruta. Por ejemplo:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Use las mismas mayúsculas y minúsculas que ve en el URL de Tableau Server.

## Ejemplos de vistas incrustadas

Estos son algunos ejemplos de cómo se pueden especificar vistas incrustadas. Debido a que hay dos enfoques posibles para código de incrustación, se proporcionan estas dos formas a continuación. Independientemente de cuál use, hay información exclusiva de autenticación de confianza que debe suministrar. Para obtener más información, consulte [Escritura de código de incrustación](https://help.tableau.com/current/pro/desktop/es-es/help.htm#embed_code.htm).

**Nota:** Los ejemplos siguientes usan parámetros de código de incrustación. Para obtener más información, consulte [Parámetros de código de incrustación](https://help.tableau.com/current/pro/desktop/es-es/help.htm#embed_list.htm) en la ayuda de Tableau.

### Ejemplos de categoría de comando

**Parámetro ticket**

En este ejemplo se usa el parámetro de objeto `ticket`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

Así se ve el ejemplo anterior para Tableau Server de multiples sitios, donde la vista se publica en el sitio `Sales`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**Parámetro path**

En lugar de usar `ticket`, puede usar el parámetro `path` para indicar la ruta completa de la vista explícitamente. Cuando se utiliza `path`, no es necesario el parámetro `name`, que suele ser un parámetro requerido en el código incrustado de Tableau JavaScript:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

Este es el mismo ejemplo para un servidor de múltiples sitios. Tenga en cuenta que aquí se utiliza `/t/<site_id>`:

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Ejemplo de categoría iFrame

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>