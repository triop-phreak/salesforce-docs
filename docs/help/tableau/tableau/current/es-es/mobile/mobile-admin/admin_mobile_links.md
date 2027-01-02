---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b01193ca33bf92ef64761e309050d3da7ec6e3d1cef6ce41a0fd5f8a91b65cb
title: Control de la vinculación profunda para Tableau Mobile
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67ffe4add4347360c6ab49fec920c4b8d094d6df495c68673695b41e6120eb49
description: Los enlaces a vistas y métricas se abren en Tableau Mobile, si la vinculación profunda está habilitada
---
[Saltar al contenido principal](#main-content)

# Control de la vinculación profunda para Tableau Mobile

Los enlaces a vistas y métricas se abren en Tableau Mobile, si la vinculación profunda está habilitada. Cuando los usuarios seleccionan enlaces a estos tipos de contenido, los enlaces se abren directamente en la aplicación o se abren en un explorador web y redirigen automáticamente a la aplicación.

Tenga en cuenta que mientras que los enlaces a las vistas (los dashboards u hojas individuales dentro de un libro de trabajo) se abren en Tableau Mobile, los enlaces a los libros de trabajo o proyectos completos no se abren en la aplicación. Para ver un resumen de los tipos de contenido de Tableau, consulte [Paseo por el sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/navigating.htm).

## Deshabilitar la vinculación profunda a Tableau Mobile

De forma predeterminada, la vinculación profunda está habilitada. Si deshabilita esta función, los enlaces se abrirán en un navegador web en lugar de Tableau Mobile.

Para deshabilitar la vinculación profunda, introduzca lo siguiente en la interfaz de línea de comandos de Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm#mobile_link).

## Diferencias en el comportamiento de la vinculación profunda

Cuando un usuario intenta abrir un enlace a una vista o métrica en Tableau Mobile, el comportamiento depende de:

- La versión de Tableau a la que está vinculada
- El tipo de dispositivo móvil utilizado
- El origen del enlace:

- Copiado de la barra de dirección del navegador  
    o
- Generado mediante suscripciones, alertas o el cuadro de diálogo de contenido compartido. Para obtener más información sobre estas funcionalidades, consulte [Crear una suscripción a una vista o libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/subscribe_user.htm), [Enviar alertas basadas en datos](https://help.tableau.com/current/pro/desktop/es-es/data_alerts.htm) o [Compartir contenido web](https://help.tableau.com/current/pro/desktop/es-es/shareworkbooks.htm).

**Nota:** los enlaces a contenido que no sea vistas y métricas se abren en el navegador, no en Tableau Mobile.

<table class="table--plain"><thead><tr><th>Versión de Tableau</th><th>Dispositivo</th><th>Comportamiento</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Los enlaces a vistas enviados por suscripciones o alertas o los enlaces copiados o enviados desde el cuadro de diálogo de contenido compartido se abren directamente en la aplicación.<p>Los enlaces a vistas copiadas desde la barra de direcciones se abren en el explorador y se redirigen a la aplicación.</p><p>Los enlaces a métricas de cualquier origen se abren en la aplicación.</p></td></tr><tr><td>iOS</td><td>Los enlaces de suscripciones, alertas o elementos compartidos se abren directamente en la aplicación.<p>Los enlaces copiados desde la barra de direcciones se abren directamente en la aplicación para iOS 13 y versiones posteriores. Para iOS 12 y versiones anteriores, los enlaces se abren en el explorador y se redirigen a la aplicación.</p></td></tr><tr><td>Tableau Server</td><td>Android e iOS</td><td>Los enlaces de suscripciones, alertas o recursos compartidos y enlaces copiados desde la barra de direcciones se abren en el explorador y se redirigen a la aplicación.</td></tr></tbody></table>