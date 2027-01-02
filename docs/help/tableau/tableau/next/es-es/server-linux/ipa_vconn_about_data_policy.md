---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 138e5790582028d2af7921e866f37916fa313b0c35128ca3d2879b669a697bd5
title: Acerca de las directivas de datos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80324171894cad406acb22afb1b7778ccc703bb456e45e2d461ec15c6319105c
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Acerca de las directivas de datos

Utilice una directiva de datos cuando quiera aplicar seguridad a nivel de fila a una o más tablas en la conexión. Las directivas de datos se aplican tanto a las conexiones en tiempo real como a las de extracción.

La directiva de datos tiene tres componentes principales:

![Un ejemplo de los tres componentes de una directiva de datos](/tableau/next/es-es/server-linux/es-es/Img/ipa_vconns_policy_components.png)

1. Las tablas a las que se aplica, llamadas tablas de directivas. Estas son las tablas que se filtran.
2. Las columnas asignadas que definen las relaciones entre las tablas (por ejemplo, entre las tablas de derechos y de hechos) y entre las columnas de la tabla y las de la directiva. Una columna de directiva es la columna que se utiliza para filtrar datos.
3. La condición de la directiva, que es una expresión que se evalúa para cada fila durante la consulta. Cuando es TRUE, la fila se muestra en la consulta.

Para comenzar, haga clic en ![el botón Crear nueva directiva](/tableau/next/es-es/server-linux/es-es/Img/ipa_Create_New_Policy_btn.png).

[Leer tema completo](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm)

## Tareas relacionadas

[Acerca del editor de conexiones virtuales](https://help.tableau.com/v0.0/server-linux/es-es/ipa_vconn_about_editor.htm)

[Agregar tablas a la conexión](https://help.tableau.com/v0.0/server-linux/es-es/ipa_vconn_add_tables.htm)

[Crear y probar directivas de datos](https://help.tableau.com/v0.0/server-linux/es-es/ipa_vconn_create_data_policy.htm)

¿No encuentra lo que necesita?

Conéctese para ver [toda la ayuda de Tableau](https://www.tableau.com/es-es/support/help)