---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abed7e05e6acac81dacd3d72271f1470e0691b6543ab272feaeaec759dde48c4
title: "Inicio rápido: Utilizar administración de licencias basada en el inicio de sesión con Tableau Server"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f97b6b139a2c0856edfac607b3c7e3a64e7253ec3e3f586fbc6ee30e986dd810
description: Quick start for using login-based license management with Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Inicio rápido: Utilizar administración de licencias basada en el inicio de sesión con Tableau Server

Puede seguir estos pasos para comenzar a usar Administración de licencias basadas en inicio de sesión.

### Paso 1: Instalar Tableau Server

Para usar Administración de licencias basadas en inicio de sesión para activar Tableau, debe instalar Tableau Server 2021.1 o posterior y activarlo con una clave de producto habilitada para Administración de licencias basadas en inicio de sesión.Administración de licencias basadas en inicio de sesión permite a los usuarios Creator de Tableau iniciar sesión y activar Tableau Desktop o Tableau Prep Builder.

**Nota:** Si la clave de producto de Tableau Server no está habilitada para Administración de licencias basadas en inicio de sesión en el Portal del cliente de Tableau, póngase en contacto con el representante de cuentas de Tableau.

Los siguientes temas proporcionan información adicional sobre la instalación de Tableau Server y el uso de Administración de licencias basadas en inicio de sesión para activar Tableau Desktop y Tableau Prep Builder:

- [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm)
- [Introducción a Tableau Server en Linux](https://help.tableau.com/current/server-linux/es-es/get_started_server.htm)

Para cambiar la configuración de Administración de licencias basadas en inicio de sesión o para deshabilitar Administración de licencias basadas en inicio de sesión en Tableau Server, consulte [Cambiar la configuración de administración de licencias basada en el inicio de sesión](https://help.tableau.com/current/server-linux/es-es/license_lblm.htm#Step_2).

### Paso 2: Agregar usuarios autorizados a Tableau Server

Después de activar Tableau Server, puede [agregar usuarios autorizados](https://help.tableau.com/current/server-linux/es-es/users_add.htm).Al agregar usuarios, deberá seleccionar el rol en el sitio para ese usuario, por ejemplo, Creator, Explorer o Administrador del sitio.Los usuarios que activarán Tableau Desktop o Tableau Prep Builder deben tener asignado un rol de Creator en el sitio (Creator o administrador del sitio Creator).Para obtener más información sobre los roles en el sitio, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server-linux/es-es/users_site_roles.htm).

### Paso 3: Activar Tableau Desktop o Tableau Prep Builder

Un usuario Creator debe descargar e instalar Tableau Desktop o Tableau Prep Builder en su equipo antes de que se puedan activar usando Administración de licencias basadas en inicio de sesión.Para obtener más información, consulte [Instalar Tableau Desktop o Tableau Prep Builder desde la interfaz de usuario](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm).

1. Iniciar Tableau Desktop o Tableau Prep Builder.
    
    Si es la primera vez que inicia Tableau Desktop o Tableau Prep Builder, tiene la opción de iniciar una prueba gratuita de 14 días de Tableau Prep Builder, descargar Tableau Desktop Free Edition o activar Tableau.
2. Haga clic en Activar Tableau.
3. En la pantalla Activar Tableau , haga clic en Activar iniciando sesión en un servidor, para iniciar sesión y activar Tableau usando Administración de licencias basadas en inicio de sesión.
4. Cuando se le solicite, especifique la URL de Tableau Server para iniciar sesión con sus credenciales.
5. Después de que esté autenticado por Tableau Server, Tableau Desktop o Tableau Prep Builder se activarán y podrá usarlos.