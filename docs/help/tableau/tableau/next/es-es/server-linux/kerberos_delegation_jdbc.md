---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51efbb0ab022c2a88c57ba70255fa7f639a1295432b6a9a2fd0ba00989637229
title: Habilitar la delegación de Kerberos para conectores JDBC
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd53ea121b0ccf1e199a26ceb8c1229cf7907f14c4910f508d09fcc0dbc76d56
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Habilitar la delegación de Kerberos para conectores JDBC

Desde la versión 2020.2, Tableau Server es compatible con Kerberos para la delegación con conectores JDBC.

La delegación de Kerberos habilita Tableau Server para usar las credenciales de Kerberos del visor de un libro de trabajo o vista para ejecutar una consulta en nombre del visor. Es útil en las siguientes situaciones:

- Debe saber quién accede a los datos (el nombre del visor se muestra en los registros de acceso de la fuente de datos).
- La fuente de datos tiene seguridad de nivel de fila, con la que distintos usuarios tienen acceso a distintas filas.

## Fuentes de datos admitidas

Tableau es compatible con la autenticación RunAs de JDBC Kerberos con las siguientes fuentes de datos:

- Oracle
- PostgreSQL

Tanto los conectores nativos como los basados en JDBC usan la misma configuración en Tableau Server en Linux. Consulte [Habilitar la delegación de Kerberos](https://help.tableau.com/v0.0/server-linux/es-es/kerberos_delegation.htm).