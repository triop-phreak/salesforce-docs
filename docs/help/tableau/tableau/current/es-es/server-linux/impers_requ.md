---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61ab0e24b8dd69d08ac00ca2ea55b61aa8fa62d9f940c8965ece354dab2f11de
title: Requisitos de suplantación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/impers_requ.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 015cd1c9a25a67ca0c75ea97b6c392b748e75a776b6071e4a1f73785005bc706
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
    
    - La cuenta Ejecutar como servicio de Tableau Server. Consulte [Habilitar el acceso de la cuenta de servicio de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_runas_linux.htm).
    - La cuenta del editor del libro de trabajo. Consulte [Suplantar con credenciales SQL incrustadas](https://help.tableau.com/current/server-linux/es-es/impers_SQL.htm).