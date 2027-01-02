---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcd4a649a3b111caa6c6c4286ce336fc4b3b3648373f88907e55a335561da872
title: Insertar métricas en páginas web (Retirado)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/embed_metrics.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/embed_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 174ca07a20a3f119261e82d059e45293ee48fc7e3a870e4e22759454b1174570
description: Embed legacy metrics into webpages. This retired feature was replaced by Tableau Pulse.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Insertar métricas en páginas web (Retirado)

**Retiro de la funcionalidad de métricas heredadas**

La funcionalidad Métricas heredada de Tableau se retiró de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. En octubre de 2023, Tableau eliminó la capacidad de insertar métricas en Tableau Cloud y Tableau Server 2023.3 Con Tableau Pulse, hemos desarrollado una experiencia mejorada para realizar un seguimiento de las métricas y hacer preguntas sobre sus datos. Para obtener más información, consulte [Crear métricas con Tableau Pulse (en inglés)](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm) para conocer la nueva experiencia y [Crear y solucionar problemas de métricas (retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm) para la funcionalidad retirada.

Puede insertar métricas para mostrarlas junto con otro contenido web, en el contexto donde son más relevantes para sus espectadores. Cuando carga una métrica insertada, obtiene los datos más recientes disponibles, porque se conecta directamente a sus datos en Tableau Server o Tableau Cloud.

Para insertar métricas en una página web, copie el código para insertar HTML proporcionado en Tableau Server o Tableau Cloud o use el ejemplo de JavaScript que se muestra a continuación. Puede insertar varias métricas en una sola página, siempre que las métricas provengan del mismo sitio de Tableau.

Las métricas insertadas funcionan con los mismos navegadores web que son compatibles con Tableau Cloud y Tableau Server. Para obtener una lista de los navegadores compatibles, consulte las [Especificaciones técnicas](https://www.tableau.com/es-es/products/techspecs). Aunque Safari admite la inserción, los espectadores deben desactivar "Evitar el seguimiento entre sitios" para ver el contenido insertado.

El código para insertar y los parámetros para las métricas insertadas difieren de los que se utilizan para las vistas insertadas. Para obtener más información sobre cómo insertar vistas, consulte [Incrustar vistas en páginas web](https://help.tableau.com/current/pro/desktop/es-es/embed.htm).

**Nota:** Su administrador de Tableau puede limitar los sitios en los que se permite la integración o deshabilitar la integración por completo. Si su métrica insertada no se carga, consulte con su administrador para asegurarse de que el sitio donde la ha insertado esté en la lista de inserciones permitidas. Para obtener información, consulte [Configuración del sitio de Tableau para la inserción](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_site.html).

## Copia el código para insertar

La forma más rápida de insertar una métrica es copiando el código para insertar proporcionado por Tableau.

1. En Tableau Cloud o Tableau Server, navegue a la página de detalles de la métrica que desea insertar.
2. Haga clic en el botón Compartir métrica.
3. Haga clic en Copiar código para insertar.  
    ![Copie el código para insertar en el cuadro de diálogo para compartir](/tableau/current/es-es/pro/desktop/es-es/Img/share_embed_code_metrics.png)
4. Pegue el código para insertar en la página web donde desea insertar la métrica.

## Escriba su propio código para insertar

Cuando copia el código para insertar de Tableau Server o Tableau Cloud, está copiando el código para insertar HTML, sin ningún parámetro opcional. Si desea tener más control sobre la métrica insertada, puede personalizar el HTML o usar el ejemplo de JavaScript para escribir su propio script.

### Ejemplo de HTML

```
<tableau-metric
	src='https://mycompany/#/metrics/1'
	link-target='https://example.com'>
</tableau-metric>
<script type='module' src='https://mycompany/javascripts/api/tableau.metric.1.latest.min.js'></script>
```

### Ejemplo de JavaScript

```
<div id='metricDiv'/>
<script type='module'>
	import { TableauMetric } from 'https://mycompany/javascripts/api/tableau.metric.1.latest.min.js';
				
	let metric = new TableauMetric();

	metric.src = 'https://mycompany/#/metrics/1';
	metric.linkTarget = 'https://example.com';document.getElementById('metricDiv').appendChild(metric);
</script>
```

## Parámetros del código para insertar

Los parámetros del código para insertar se pueden utilizar para personalizar las opciones de inserción de HTML y JavaScript.

<table class="table--plain"><thead><tr><th>Parámetro</th><th>Valores</th><th>Descripción</th><th>Ejemplo</th></tr></thead><tbody><tr><td>src<br>(obligatorio)</td><td>cadena</td><td>La URL de la métrica de Tableau Server o Tableau Cloud.</td><td><code>https://mycompany/#/metrics/1</code></td></tr><tr><td><p>enlace-destino (HTML)</p><p>linkTarget (JavaScript)<br></p><p>(opcional)</p></td><td>cadena</td><td>La URL a la que se dirigirá a los espectadores si hacen clic en la métrica. Si no se especifica ningún destino, la métrica incorporada se vinculará a la URL de origen.</td><td><code>http://example.com</code></td></tr></tbody></table>

## Autenticación para métricas insertadas

Las métricas insertadas se atienen a las mismas restricciones de licencia y permisos que se aplican en Tableau Server y Tableau Cloud. Para ver una métrica insertada, el espectador debe iniciar sesión en una cuenta en el sitio de Tableau desde donde está insertada la métrica. A diferencia de las vistas insertadas, las métricas no permiten el uso de una cuenta de invitado para mostrar métricas a los espectadores que no han iniciado sesión.

A los espectadores que no hayan iniciado sesión en Tableau Server o Tableau Cloud en otra pestaña se les pedirá que inicien sesión desde la métrica insertada. Para iniciar sesión correctamente desde una métrica insertada, el navegador del espectador debe estar configurado para permitir cookies de terceros.

Las métricas insertadas admiten todos los métodos de autenticación para Tableau Server y Tableau Cloud, con la excepción de la autenticación de confianza. Para las métricas insertadas desde Tableau Server, el servidor debe usar HTTPS para proteger la comunicación.

Para habilitar una experiencia de inicio de sesión único para métricas insertadas, su administrador de Tableau debe configurar una relación de confianza entre Tableau Server y un servidor de autorización externo (solo Tableau Server) o una aplicación conectada a Tableau y una página web. Para obtener más información, consulte [Registrar EAS para habilitar SSO para contenido insertado](https://help.tableau.com/current/server-linux/es-es/connected_apps_eas.htm) en la ayuda de Tableau Server o [Configurar aplicaciones conectadas de Tableau para habilitar SSO para contenido insertado](https://help.tableau.com/current/online/es-es/connected_apps.htm) en la ayuda de Tableau Cloud.

## Cómo se estructuran las direcciones URL de métrica

Para insertar una métrica, especifique la URL de la métrica y la URL del JavaScript que se usa para representar la métrica. Las URL de las métricas siguen patrones ligeramente diferentes en Tableau Cloud, entornos de Tableau Server con un solo sitio y entornos de Tableau Server de varios sitios. Si no está seguro de cómo formatear la URL, copie el código para insertar, ya que incluye tanto la URL de la métrica como la URL de JavaScript.

Las métricas se deben alojar en Tableau Server o Tableau Cloud. No puede insertar una métrica de un archivo local.

### Estructura de la URL de métrica

- Sitio de Tableau Cloud: `https://<pod>.online.tableau.com/#/site/<sitename>/metrics/<metric>`
- Sitio único de Tableau Server (o el sitio predeterminado): `https://<servername>/#/metrics/<metric>`
- Multisitio de Tableau Server: `https://<servername>/#/site/<sitename>/metrics/<metric>`

### Estructura de la URL de JavaScript

La URL de la métrica cambia según el sitio desde el que está insertando, pero la URL de JavaScript que representa la métrica no cambia porque no incluye el sitio.

- Sitio de Tableau Cloud: `https://<pod>.online.tableau.com/javascripts/api/tableau.metric.1.latest.min.js`
- Tableau Server: `https://<servername>/javascripts/api/tableau.metric.1.latest.min.js`