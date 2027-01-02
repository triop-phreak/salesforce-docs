---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a18482379ae5b5a1c316c184d19603de6ddf30e8723fbc381363f6862b230d20
title: Requisitos de suplantación
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/impers_requ.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 781db2055c4f6253e6d1cbb653d1515651e66e8633455c310bdc6d6681627395
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Requisitos de suplantación

Aquí hay lo que necesita para usar la función:

- **Conexiones en tiempo real a SQL Server solamente:** La suplantación solo se puede usar para vistas que tienen una conexión en tiempo real a una base de datos de SQL, versión 2005 o más moderna.
- C**uentas de base de datos individuales:** Cada persona que accederá a la vista debe tener una cuenta individual explícita en la base de datos de SQL Server a la cual se conecta la vista. No se puede suplantar a los miembros de un grupo de Active Directory (AD). Por ejemplo, si Jane Smith es miembro del grupo AD Ventas, y su administrador de base de datos agrega el grupo AD ventas a la base de datos de SQL Server, no se puede suplantar Jane.
- **Credenciales que coinciden y tipo de autenticación:** Las credenciales de cada cuenta de usuario de Tableau y su tipo de autenticación de usuario de Tableau deben coincidir con sus credenciales y tipo de autenticación en la base de datos de SQL Server. Por ejemplo, si la cuenta de usuario de Tableau Server de Jane Smith es `MyCo\jsmith`, el nombre de usuario de la base de datos de SQL Server también debe ser `MyCo\jsmith`. SQL Server debe utilizar la autenticación integrada de Windows.
- **Prerrequisitos de SQL Server:** En SQL debe tener una tabla de seguridad de datos, una vista que ejecuta seguridad de datos y debe requerir que los usuarios de base de datos usen la vista.
- **Cuenta de SUPLANTACIÓN SQL:** Debe tener una cuenta de base de datos de SQL Server que tiene permiso de SUPLANTACIÓN para los usuarios de base de datos anteriores. Esta es una cuenta con la función sysadmin o una que ha recibido permiso IMPERSONATE para cada usuario de cuenta individual (consulte el artículo de [MSDN sobre EJECUTAR COMO](http://msdn.microsoft.com/es-es/library/ms181362.aspx)). La cuenta de SQL Server debe ser una de las siguientes:
    
    - La cuenta Ejecutar como servicio de Tableau Server. Consulte [Habilitar el acceso de la cuenta de servicio de Kerberos](https://help.tableau.com/v0.0/server-linux/es-es/kerberos_runas_linux.htm).
    - La cuenta del editor del libro de trabajo. Consulte [Suplantar con credenciales SQL incrustadas](https://help.tableau.com/v0.0/server-linux/es-es/impers_SQL.htm).