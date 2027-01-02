---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c729178c1b52807f3cb826ee8cd46efa130bb682eaa7ff85c3bf2cd11731a97f
title: Escritura de código para insertar vistas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/embed_code.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/embed_code.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc9413319839758d287a16fa7704f983eedb601cc5320142c7344ccb009277af
description: El código para insertar de Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Escritura de código para insertar vistas

> [!TIP]
> 
> El código para insertar de Tableau Server 2022.3 y versiones posteriores y Tableau Cloud ha cambiado para usar la API de inserción 3. Para obtener información actualizada sobre cómo insertar una vista con la API de inserción 3, consulte [Inserción básica](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_basic.html) en la [ayuda de la API de inserción](https://help.tableau.com/current/api/embedding_api/es-es/index.html). La información de este tema es para versiones anteriores de inserción (usando la API de JavaScript de Tableau 1 y 2).

Escribir código para insertar para versiones anteriores de inserción

Si escribe su propio código de incrustación, puede considerar uno de dos enfoques:

- **Use Tableau JavaScript:** Éste es el enfoque preferido. Usar el código de incrustación que genera Tableau como punto de partida de su propio código y agregar o editar parámetros de objeto que controlan las barras de herramientas, las pestañas, etc. El código incrustado predeterminado, el cual depende del archivo de Tableau JavaScript, también es la única forma de controlar el orden de carga de múltiples vistas incrustadas.
- **Especifique la URL de la vista**: inserte una vista utilizando una categoría iFrame o de imagen, donde el origen es la URL que obtiene al hacer clic en Compartir en una vista y, a continuación, en Copiar enlace. Si no puede usar JavaScript en el sitio web, es posible que quiera hacer esto. Es posible que en algunos casos solo pueda especificar una dirección URL.

Al incrustar una vista, se debe definir una anchura y una altura que se usarán para mostrar la vista. De otro modo, el navegador del cliente usará una anchura y una altura arbitrarias.

**Nota:** Si necesita especificar el nombre del servidor para Tableau Cloud en el código de incrustación (por ejemplo, para indicar la ubicación de la API de JavaScript), especifique la URL **https://online.tableau.com**.

## Usar Tableau JavaScript

En el siguiente código se muestra un ejemplo de código de incrustación generado al hacer clic en Compartir en una vista publicada. Los caracteres especiales del parámetro `host_url` tienen codificación URL, mientras que los de los parámetros `site_root` y `name` se escriben como referencias de caracteres numéricos HTML.

Ejemplo de Tableau Server:

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='http%3A%2F%2Fmyserver%2F' /> 
							<param name='site\_root' value=&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
						<param name='toolbar' value='yes' /></object></div>

Ejemplo de Tableau Cloud:

<script type='text/javascript' src='https://online.tableau.com/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='https%3A%2F%2Fonline.tableau.com%2F' /> 
							<param name='site\_root' value='&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
							<param name='toolbar' value='yes' />
							</object>
						</div> 

La fuente de la categoría `<script>` es la URL del archivo JavaScript de Tableau Server y Tableau Cloud, **viz\_v1**. El archivo JavaScript manipula el ensamblado de la dirección URL completa de la vista que se muestra a sus usuarios. Los parámetros de objeto `name` y `site_root` son los únicos parámetros requeridos; todos los demás parámetros son opcionales.

## Especificar la URL de la vista

A continuación se muestra un ejemplo de cómo insertar la misma vista mediante un iFrame; el origen es la URL que se obtiene al hacer clic en Compartir en una vista y, a continuación, en Copiar enlace.

Ejemplo de Tableau Server:

<iframe src="http://myserver/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe> 

Ejemplo de Tableau Cloud:

<iframe src="https://online.tableau.com/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe>

El parámetro URL `embed` es obligatorio, pero es opcional incluir parámetros que controlen la barra de herramientas y reviertan opciones, entre otros. También puede agregar filtros a la URL que controla los datos específicos que se muestran cuando se carga una vista.

> [!TIP]
> 
> **Sugerencia**: cuando utilice este método, añada el atributo HTML `allowfullscreen="true"` al elemento iFrame para habilitar en la vista el botón Pantalla completa.