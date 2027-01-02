---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b284954293120f9d9453bc1d6b26f204b71480d5b3c25cf5aa2818444da71579
title: Suplantar con una cuenta Ejecutar como servicio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/es-es/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c9e910820255e4d1a754575558c03980edd94019e66b33b76c676164c64ffcf
description: Configure SQL Server impersonation using a Run As service account.
---
[Saltar al contenido principal](#main-content)

# Suplantar con una cuenta Ejecutar como servicio

Se recomienda llevar a cabo la suplantación con la cuenta Ejecutar como servicio. La cuenta Ejecutar como servicio es una cuenta de usuario de Active Directory que el servicio de Tableau Server puede ejecutar en el equipo donde se hospeda Tableau Server (consulte [Cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas.htm)). Esta misma cuenta debe tener permiso de SUPLANTACIÓN para las cuentas de usuario de base de datos en SQL Server. Desde el punto de vista de la seguridad de datos, el uso de la cuenta Ejecutar como servicio de Tableau Server para la suplantación le proporciona el máximo control al administrador.

Para configurar suplantación con una cuenta Ejecutar como usuario:

1. Cuando configure Tableau Server durante la instalación, seleccione Active Directory como almacén de identidades y especifique la cuenta de usuario con permiso IMPERSONATE como cuenta Ejecutar como servicio. Consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server/es-es/config_general.htm).
    
    Si ha instalado Tableau Server con el almacén de identidades configurado para usar Active Directory, puede definir la cuenta Ejecutar como servicio tras la instalación. Consulte [Cambiar la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_acct.htm).
2. Cree un libro de trabajo en Tableau Desktop. Cuando crea la conexión de datos, seleccione Usar seguridad integrada de Windows NT para la conexión en tiempo real del libro de trabajo para una base de datos de SQL Server:
    
    ![Ventana de configuración de conexión a SQL Server con la opción de iniciar sesión en el servidor utilizando la seguridad integrada de Windows NT seleccionada.](/tableau/current/es-es/server/es-es/Img/impers_runas_nt.png)
3. En Tableau Desktop, publique el libro de trabajo en Tableau Server (Servidor > Publicar libro de trabajo).
4. En el cuadro de diálogo Publicar, haga clic en Autenticación, luego en el cuadro de diálogo Autenticación, seleccione Suplantar vía cuenta Ejecutar servidor como desde la lista desplegable:
    
    ![Cuadro de diálogo de autenticación con la opción "Suplantar vía cuenta Ejecutar servidor como" marcada con un círculo.](/tableau/current/es-es/server/es-es/Img/impers_runas_publish.png)
5. Haga clic en Aceptar.
6. Pruebe la conexión al iniciar sesión en Tableau Server como usuario. Al hacer clic en una vista, no se le deberían solicitar las credenciales de base de datos y solo debería ver los datos que el usuario está autorizado a ver.