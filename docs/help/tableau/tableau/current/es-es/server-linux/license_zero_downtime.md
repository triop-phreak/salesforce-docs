---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3a49787ece0596209a8015973e3007b15729cd5dd99d6dbcccafdccf9eff5a5
title: Cero licencias de tiempo de inactividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d889ad9ca1887d2021c739ed77718cf9f0cd9f093dc962296e0dbfcdbd1cb9d
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Saltar al contenido principal](#main-content)

# Cero licencias de tiempo de inactividad

Con cero licencias de tiempo de inactividad, que se introdujo en la versión 2021.1 de Tableau Server, puede aplicar la mayoría de los cambios de licencia en Tableau Server sin necesidad de reiniciar cuando se cambian las fechas de finalización de la licencia, la capacidad o las funcionalidades instaladas.

## ¿Cuándo debe reiniciar Tableau Server?

Al aplicar una actualización de licencia que no requiere un reinicio, Tableau Server muestra el siguiente mensaje: Los detalles actualizados de las licencias se están aplicando en todo el servidor. Sin embargo, hay algunas situaciones al aplicar una actualización de licencia que requieren que reinicie Tableau Server. Por ejemplo, si está activando o desactivando una clave de producto que reduce las funcionalidades o cambia las conexiones de las fuentes de datos permitidas, deberá reiniciarse Tableau Server después de realizar los cambios. Cuando se requiere un reinicio, Tableau Server mostrará el siguiente mensaje: Reinicie el servidor para aplicar los detalles actualizados de las licencias. En la tabla siguiente se enumeran las horas en que los cambios de licencia requieren que reinicie Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Cambio de licencia</th><th>¿Se debe reiniciar?</th></tr><tr><td>Ampliación de un plazo de licencia</td><td>No</td></tr><tr><td>Agregar o reducir la capacidad de licencia de usuario</td><td>No</td></tr><tr><td>Adición de capacidad de licencia básica</td><td>No</td></tr><tr><td>Reducción de la capacidad de licencia básica</td><td>Sí</td></tr><tr><td>Agregar una licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span> o <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>No</td></tr><tr><td>Eliminar una licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span> o <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Sí</td></tr><tr><td>Cambio de fuentes de datos permitidas</td><td>Sí</td></tr><tr><td>Clave de producto expirada</td><td>Sí</td></tr></tbody></table>