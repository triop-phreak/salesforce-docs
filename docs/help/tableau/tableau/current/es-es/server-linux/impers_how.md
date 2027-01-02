---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74a37dcb6624e7ed37f4627053a75f2e083e5c5227e12c001854b8f60cb0541c
title: Cómo funciona la suplantación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/impers_how.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3014c241e864e56497f85d3b42089e15ce3bf86a426012a400ec126dbebab84a
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cómo funciona la suplantación

Aquí hay una ilustración de cómo funciona la suplantación de usuarios de bases de datos:

![Un diagrama que ilustra cómo Tableau Server y SQL Server interactúan para hacerse pasar por Viewers de libros de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/impersonate.png)

En la ilustración anterior, Jane Smith (MyCo\\jsmith) es un representante de ventas de la costa oeste y Henry Wilson (MyCo\\hwilson) cubre la costa este.En la base de datos de SQL Server, los permisos de la cuenta para la cuenta de Jane, MyCo\\jsmith, solo otórguele acceso a los datos de la costa oeste.La cuenta de Henry, MyCo\\hwilson, solo puede acceder a los datos para la costa este.

Se creó una vista que muestra datos para todo el país.Tiene una conexión en tiempo real con una base de datos de SQL Server.Ambos usuarios inician sesión en Tableau Server y haga clic en la vista.Tableau Server se conecta con SQL Server mediante una cuenta de base de datos con permiso de SUPLANTACIÓN para la cuenta de base de datos de cada usuario.Esta cuenta funciona en nombre de la cuenta de base de datos de cada usuario.

Cuando se muestra la vista, está restringida por los permisos de base de datos individual de cada usuario: Jane solo ve los datos de ventas de la costa oeste, Henry solo ve los datos de la costa este.

**Nota:** Tableau Bridge no admite la suplantación de SQL mediante SQL inicial.