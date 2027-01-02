---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04d34c6a98eec6a5e6c7e401eb946dab42f8204d823bfb827cf535bd35802e3d
title: Suplantación de SQL Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3b74d755d2b0c145355a79f9d00e0190834b499e1ed4a8e351fce0b70c84c31
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Saltar al contenido principal](#main-content)

# Suplantación de SQL Server

La suplantación en el contexto de Tableau Server equivale a permitir a una cuenta de usuario actuar en representación de otra cuenta de usuario. Puede configurar Tableau y Microsoft SQL Server para realizar la suplantación de usuario de base de datos, de forma que la cuenta de la base de datos de SQL Server usada por Tableau Server realice consultas en representación de usuarios de la base de datos de SQL Server, que también son usuarios de Tableau.

La ventaja más importante de usar esta función es que permite a los administradores implementar y controlar su directiva de seguridad de datos desde un mismo lugar: las bases de datos. Cuando los usuarios de Tableau acceden a una vista con una conexión en tiempo real a una base de datos de SQL Server, en la vista solo se muestra el contenido permitido por la base de datos de los usuarios. Otra ventaja es que los usuarios que no necesitan proporcionar sus datos de inicio de sesión en la base de datos al abrir la vista. Además, los publicadores de libros de trabajo no dependen de filtros específicos para usuarios para restringir el contenido de las vistas.

## Otros artículos de esta sección