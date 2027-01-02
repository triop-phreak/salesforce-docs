---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f2439dba4ea073251dd9b87dcea5f73a53bfcec8405671da1ba337ff8c46e16
title: SAML
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml.md
canonical_url: https://help.tableau.com/current/online/es-es/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dda6e474f67de96cab0a5053088c55788c6692214cb6a23abf29c6e4e77e82c7
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Saltar al contenido principal](#main-content)

# SAML

SAML (Lenguaje de marcado de aserción de seguridad) es un estándar XML que permite que dominios web seguros puedan intercambiar datos de autenticación y autorización de usuarios. Puede configurar Tableau Cloud o Tableau Cloud Manager (TCM) para que use un proveedor de identidades externo (IdP) para autenticar a los usuarios a través de SAML 2.0. Con Tableau no se almacenan credenciales de usuario y el uso de SAML permite añadir Tableau al entorno de inicio de sesión único de la organización.

La autenticación de usuario a través de SAML no es válida con los permisos y la autorización de contenido de Tableau Cloud, como fuentes de datos y libros de trabajo. Tampoco controla el acceso a los datos subyacentes a los que se conectan los libros de trabajo y las fuentes de datos.

**Nota:** Tableau Cloud es compatible con el SAML iniciado por un proveedor de servicios y con el SAML iniciado por un proveedor de identidad en navegadores y en la aplicación de Tableau Mobile. Las conexiones SAML de Tableau Desktop las tiene que iniciar el proveedor de servicios.

## Información general sobre la autenticación

En la siguiente imagen se muestran los pasos necesarios para autenticar un usuario con el inicio de sesión único en un flujo típico iniciado por el proveedor de servicios:

![](/tableau/current/es-es/online/es-es/Img/saml_about_cloud.png)

1. El usuario navega a la página de inicio de sesión de Tableau Cloud o TCM, o hace clic en la URL de un libro de trabajo publicado.
2. Tableau inicia el proceso de autenticación al redirigir al cliente al IdP configurado.
3. El IdP solicita el nombre de usuario y la contraseña del usuario. Después de que el usuario envía credenciales válidas, el IdP autentifica al usuario.
4. El IdP devuelve al cliente la autenticación correcta en forma de una respuesta SAML. El cliente pasa la respuesta de SAML a Tableau Cloud o TCM.
5. Tableau Cloud o TCM verifica que el nombre de usuario en la respuesta de SAML coincida con un usuario con licencia almacenado en el repositorio de Tableau Cloud. Si se verifica una coincidencia, entonces Tableau Cloud o TCM responde al cliente con los contenidos o información solicitados.

## Otros artículos de esta sección