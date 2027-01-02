---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56e660694904b9502bb713c67cf732c655acf7c84d9dd87f324e7e376cbab006
title: Habilitar la autenticación de Ejecutar como de Kerberos para los conectores JDBC
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 077a493b1ce4a1ac212d4f0e7896717bdda078855369b9bad00c59c1c3830dea
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Habilitar la autenticación de Ejecutar como de Kerberos para los conectores JDBC

Desde la versión 2020.2, Tableau Server es compatible con Kerberos para la autenticación con conectores JDBC.

Puede configurar Tableau Server para que use una cuenta de servicio de Kerberos para acceder a una base de datos. En este caso, Tableau Server se conecta a las bases de datos con una cuenta de servicio (también denominada "cuenta de servicio Ejecutar como"). Este caso se conoce como "Autenticación de Ejecutar como"

Para utilizar la autenticación Ejecutar como en Tableau Server, primero debe crear un libro de trabajo o una fuente de datos en Tableau Desktop que utilice la autenticación integrada. Cuando publique en Tableau Server, verá la opción de usar la autenticación de Ejecutar como. Cuando se crea una fuente de datos con Creación web, la operación predeterminada para la autenticación de Ejecutar como se selecciona al elegir la autenticación integrada.

## Fuentes de datos admitidas

Tableau es compatible con la delegación de JDBC Kerberos con las siguientes fuentes de datos:

- Oracle
- PostgreSQL

Tanto los conectores nativos como los basados en JDBC usan la misma configuración en Tableau Server en Linux. Para configurar la autenticación de Ejecutar como, consulte [Habilitar el acceso de la cuenta de servicio de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_runas_linux.htm).