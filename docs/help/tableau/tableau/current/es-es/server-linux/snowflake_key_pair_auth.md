---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7cdee9541cae2892d9947a623e5905cc58aa1b3cac72b9d74a4d7a3ac45feba
title: Configurar Snowflake para la autenticación por pares de claves
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e30af4ba29048a79ffc43183f0b137575658df2e4e39cd782d30d8f81d3ce1e0
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar Tableau para la autenticación por pares de claves de Snowflake

Para publicar libros de trabajo o flujos que utilicen fuentes de datos de Snowflake protegidas con autenticación de par de claves desde Tableau Desktop o Tableau Prep a un sitio de Tableau Cloud o Tableau Server, también debe configurar Tableau Cloud para admitir esas credenciales. Esto implica agregar sus detalles de autenticación nuevos o actualizados para la autenticación de par de claves de Snowflake a la sección Credenciales guardadas de la configuración de su cuenta.

**Notas**

- Para permitir el uso de la autenticación por pares de claves para conectarse con Snowflake, debe instalar un controlador ODBC de Snowflake con la versión 3.4.0 o una más reciente.
- Debe utilizar OpenSSL versión 3.x o más reciente para crear las claves para esta autenticación.
- Cada instancia de Tableau Desktop que utiliza datos de Snowflake protegidos por autenticación de par de claves requerirá que el usuario proporcione el archivo de clave como parte de la conexión a los datos. Para obtener más información, consulte [Snowflake](https://help.tableau.com/current/pro/desktop/es-es/examples_snowflake.htm).
- Los libros de trabajo, las fuentes de datos y los flujos de Prep que contengan autenticación de par de claves deben publicarse desde Tableau Cloud o Tableau Server desde Tableau Desktop o Tableau Prep Builder.
- Actualmente, la autenticación de pares de claves no es compatible con lo siguiente:
    
    - Creación web de libros de trabajo o fuentes de datos, incluida la edición de libros de trabajo publicados o fuentes de datos existentes en la web
    - Creación web de Prep, incluida la edición de flujos de Prep existentes en la web
    - Conexiones virtuales (VConns)

## Agregar detalles de autenticación de par de claves

1. Inicie sesión en Tableau Cloud o Tableau Server y vaya a la página de configuración de la cuenta.
2. Busque Credenciales guardadas para fuentes de datos en la sección Seguridad.
3. Junto a Snowflake, haga clic en Añadir.
4. En la ventana Agregar una nueva credencial guardada, seleccione Autenticación por pares de clavesy luego haga clic en Agregar.
5. En la ventana Agregar credencial de autenticación de par de claves, indique su servidor Snowflake, el rol (opcional) y el nombre de usuario asociado con estas credenciales.
    
    Nota: El rol y el nombre de usuario distinguen entre mayúsculas y minúsculas y deben coincidir con lo que está guardado en Tableau Cloud o Tableau Server en Configuración de mi cuenta > Información de par de claves de Snowflake.
6. Para Archivo de clave privada, haga clic en Elegir un archivo y seleccione el archivo .p8 que contiene su clave privada.
7. (Opcional) Si la clave tiene una contraseña o frase de contraseña asociada, escríbala en el campo Contraseña y luego haga clic en Agregar.

Ahora tiene todo listo para compartir libros de trabajo o flujos protegidos mediante autenticación de par de claves desde Tableau Desktop o Tableau Prep Builder a su sitio.

## Consulte también

- [Snowflake](https://help.tableau.com/current/pro/desktop/es-es/examples_snowflake.htm): aprenda a configurar una conexión a Snowflake para recuperar y analizar datos.