---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 437e6bf7575c11b912b46792c3db2721647e3daa9db5df39a6c6c5d35eb06730
title: Habilitar la delegación de Kerberos para conectores JDBC
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8af98b22d3588f37256f89bae20e544202686e765894ac4d2099460f8562c0bb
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

Tanto los conectores nativos como los basados en JDBC usan la misma configuración en Tableau Server en Linux. Consulte [Habilitar la delegación de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_delegation.htm).