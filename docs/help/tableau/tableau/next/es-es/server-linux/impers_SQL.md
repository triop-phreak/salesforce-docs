---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8caa7495618fc344d345a0364510f357d4c5804038ce39764f46fa238d4cb9fe
title: Suplantar con credenciales SQL incrustadas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e086b0acaeca9af039699289d5967e575fa9a4fb1459fe9797a2d939647038aa
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Saltar al contenido principal](#main-content)

# Suplantar con credenciales SQL incrustadas

Otra forma de realizar la suplantación es solicitar al usuario que publica una vista que incruste en la vista sus credenciales de cuenta de SQL Server. Tableau Server se puede ejecutar en cualquier tipo de cuenta, pero usará estas credenciales, proporcionadas por el publicador, para conectarse a la base de datos.

Esta puede ser la opción adecuada para el sitio si la cuenta que controla la suplantación no puede ser una cuenta de Active Directory (AD) y si no tiene problemas al proporcionar a los publicadores de libros de trabajo una cuenta con un nivel de permisos potencialmente alto en SQL Server.

**Nota:**

Para usar este enfoque es necesario habilitar la opción [Credenciales insertadas](https://help.tableau.com/v0.0/server-linux/es-es/maintenance_set.htm) en la página Configuración de Tableau Server:

![Una casilla de verificación para habilitar credenciales insertadas.](/tableau/next/es-es/server-linux/es-es/Img/embedded.png)

Para suplantar con la cuenta SQL del publicador de libro de trabajo:

1. En Tableau Desktop, cree un libro de trabajo. Al crear la conexión de datos, seleccione Usar un nombre de usuario y una contraseña específicos para la conexión en tiempo real del libro de trabajo a una base de datos de SQL Server:
    
    ![Ventana de configuración de conexión a SQL Server con la opción de iniciar sesión en el servidor utilizando un nombre de usuario y contraseña específicos seleccionados.](/tableau/next/es-es/server-linux/es-es/Img/impers_SQL_sql.png)
2. Publique el libro de trabajo en Tableau Server (Servidor > Publicar libro de trabajo).
3. En el cuadro de diálogo Publicar, haga clic en Autenticación y, a continuación, en el cuadro de diálogo Autenticación, seleccione Suplantar mediante contraseña incrustada en la lista desplegable:
    
    ![Cuadro de diálogo de autenticación con la opción "vía contraseña insertada" marcada con un círculo.](/tableau/next/es-es/server-linux/es-es/Img/impers_sql_publish.png)
4. Haga clic en Aceptar.
5. Para probar la conexión, inicie sesión en Tableau Server como usuario. Al hacer clic en una vista, no se le deberían solicitar las credenciales de base de datos y solo debería ver los datos que el usuario está autorizado a ver.