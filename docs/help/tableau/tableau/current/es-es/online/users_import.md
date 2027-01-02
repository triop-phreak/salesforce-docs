---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 764cd4db12f5b560a4de88ac746ad326317c6e80ac10a27aa51f687c34e6cb25
title: Importar usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/users_import.md
canonical_url: https://help.tableau.com/current/online/es-es/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab9195e317f113cd6eddb3978bd4b158f78c020f6779e42c0f9c5a25e06333fc
description: Import users to a Tableau Cloud site from a CSV file.
---
[Saltar al contenido principal](#main-content)

# Importar usuarios

Para automatizar el proceso de adición de usuarios a un sitio, puede crear un archivo CSV que contenga la información de los usuarios y, después, importar el archivo. Al importar el archivo .csv, también debe especificar el tipo de autenticación de los usuarios.

Este tema está destinado a administradores de sitios y analiza cómo importar usuarios a un sitio en particular. Para obtener información sobre cómo importar usuarios a nivel de inquilino en Tableau Cloud Manager como administrador de la nube, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).

**Nota:** Este tema contiene los pasos de importación y se da por sentado que ya creó el archivo CSV. Si no ha creado el archivo aún, consulte [Pautas de archivos de importación CSV](https://help.tableau.com/current/online/es-es/csvguidelines.htm) para ver una lista de requisitos de formato de archivo y opciones de importación.

## Agregar usuarios a partir de un archivo CSV

1. Cuando inicie sesión en el sitio de Tableau Cloud, seleccione **Usuarios**.
2. Haga clic en Añadir usuarios y, luego, en Importar usuarios desde archivo.
    
    ![Un administrador del sitio puede agregar usuarios por correo electrónico o importarlos desde un archivo.](/tableau/current/es-es/online/es-es/Img/users_add_online.png)
    
    Las opciones que tiene disponibles en el cuadro de diálogo Importar usuarios dependen de cómo inician sesión en el sitio los usuarios.
3. Si aún no ha creado o habilitado una configuración de autenticación en el sitio, salte al siguiente paso.
    
    Si ha creado o habilitado una configuración de autenticación en el sitio, puede seleccionar el método de autenticación para los nuevos usuarios.
    
    - Seleccione el método de autenticación si ha creado y habilitado la autenticación de Google, OIDC, SAML o Salesforce y desea que los usuarios importados inicien sesión en Tableau Cloud a través de ese proveedor de identidad externo (IdP).
    - Seleccione Tableau con MFA si desea que estos usuarios tengan la autenticación predeterminada de nombre de usuario y contraseña.
4. En Nombre de archivo, haga clic en Examinar, navegue hasta el archivo CSV y haga clic en **Abrir**.
5. Para ver información específica de una cuenta, seleccione Ver detalles.
    
    Para continuar, haga clic en Importar usuarios y luego haga clic en Salir en el cuadro de diálogo final.
    
    Si un usuario ya existe en el sitio de Tableau Cloud y el archivo de importación define un rol en el sitio distinto para él, se le asignará el nuevo rol, tal como define el archivo .csv, aunque sea más restrictivo que su rol actual. Esto incluye a los administradores de sitio existentes.