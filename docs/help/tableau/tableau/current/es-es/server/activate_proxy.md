---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f71bebf745d68104982dd3e468bc2e24b62e841c68818f30755ea87da188a65
title: Configurar operaciones de clave de producto con proxy de reenvío
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/es-es/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bde64b859c752d99d18a3801f5ed36ce16561651ca417958b3cbe2e6ccc629e
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[Saltar al contenido principal](#main-content)

# Configurar operaciones de clave de producto con proxy de reenvío

Si el equipo en el que está instalado Tableau Server está configurado para conectarse con un servidor proxy de reenvío, debe ejecutar el procedimiento de este apartado para activar, actualizar o desactivar claves de producto de Tableau Server.

Como alternativa, para activar una clave de producto sin conexión consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm).

Para acceder a la información de clave de producto y configurarla en su instalación de Tableau Server, el servicio de Windows **Controlador administrativo de Tableau Server** debe ejecutarse con la cuenta de Ejecutar como servicio. En un funcionamiento normal, este servicio se ejecuta con la cuenta de sistema Network Service. En este procedimiento se describe cómo especificar la cuenta de Ejecutar como servicio para que sea la cuenta temporal utilizada para iniciar sesión en el servicio **Controlador administrativo de Tableau Server**. Una vez ejecutada correctamente la operación de la clave de producto, debe revertir las credenciales de inicio de sesión a la cuenta de sistema Network Service.

## Antes de empezar

- Si utiliza una implementación distribuida de Tableau Server, aplique el procedimiento descrito en este apartado en el nodo inicial del clúster.
- Para ejecutar este procedimiento, debe conocer el nombre y la contraseña de la cuenta Ejecutar como servicio. Consulte [Cambiar la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_acct.htm).
- Revise la configuración del proxy de reenvío. Los procedimientos siguientes están destinados a organizaciones que hayan configurado el proxy de reenvío mediante las "Propiedades de Internet" en el equipo Windows en el que se esté ejecutando Tableau Server. Consulte [Configurar proxies y equilibradores de carga para Tableau Server](https://help.tableau.com/current/server/es-es/proxy.htm).

## Paso 1: verificar configuración de proxy

1. Inicie sesión en el equipo donde está instalado o se instalará Tableau Server.
2. Abra el cuadro de diálogo Configuración de la red de área local (LAN). (Una forma rápida de acceder a este cuadro de diálogo es buscar `Internet Options` en el menú Inicio de Windows. En el cuadro de diálogo Propiedades de Internet, haga clic en la pestaña Conexiones y, a continuación, haga clic en el botón Configuración de LAN).
3. En Servidor proxy, compruebe que la opción Usar un servidor proxy para la LAN está activada y que se han especificado la dirección y el puerto del servidor proxy.
    
    ![Un cuadro de diálogo con opciones para configurar una red de área local.](/tableau/current/es-es/server/es-es/Img/proxy_forward_ie_lan_settings_config.png)

## Paso 2: cambiar temporalmente la cuenta de inicio de sesión en el servicio Controlador administrativo de Tableau Server

1. Inicie sesión en el mismo equipo que el comprobado en el paso 1 anterior.
2. En Microsoft Management Console, vaya a Services (Local) (Servicios \[Locales\]). Una forma rápida de acceder a esta consola es buscar `Services` en el menú Inicio de Windows.
3. Haga clic con el botón derecho en **Controlador administrativo de Tableau Server** y seleccione Propiedades. En la página **Propiedades del controlador administrativo de Tableau Server**, haga clic en la pestaña Inicio de sesión.
4. En la pestaña Log On (Iniciar sesión), cambie `Network Service` a la cuenta Run As service (Ejecutar como servicio). Escriba la contraseña y haga clic en Aceptar.
5. En la consola de administración de Microsoft Servicios (Local) haga clic con el botón derecho en **Controlador administrativo de Tableau Server** y seleccione Reiniciar.

## Paso 3: Cambiar temporalmente la cuenta de inicio de sesión del servicio de activación de Tableau Server

**Nota:** Este paso se aplica a las versiones: 2023.1.3 o posteriores, 2022.3.7 o posteriores, y 2022.1.15 o posteriores. A partir de estas versiones, el servicio de activación se instala aunque utilice el método de activación heredado.

1. Inicie sesión en el mismo equipo que el comprobado en el paso 1 anterior.
2. Abra Microsoft Management Console. Una forma rápida de acceder a esta consola es buscar `Services` en el menú Inicio de Windows.
3. Haga clic con el botón derecho en **Tableau Server Activation Service** (**Servicio de activación de Tableau Server**) y seleccione Properties (Propiedades).
4. En la página **Tableau Server Activation Service Properties** (**Propiedades del Servicio de activación de Tableau Server**), haga clic en la pestaña Log On (Iniciar sesión).
5. En la pestaña Log On (Iniciar sesión), cambie `Local System account` a la cuenta Run As service (Ejecutar como servicio). Escriba la contraseña y haga clic en Aceptar.
6. En Microsoft Management Console, vaya a Services (Local) (Servicios \[Locales\]), haga clic con el botón derecho en **Tableau Server Activation Service** (**Servicio de activación de Tableau Server**) y seleccione Restart (Reiniciar).

## Paso 4: Activar, actualizar o desactivar claves de producto de Tableau

Mientras se ejecuta el controlador administrativo de Tableau Server con la cuenta Ejecutar como servicio, puede activar, actualizar o desactivar la clave de producto de Tableau.

- Para realizar la activación como parte del proceso de instalación, consulte [Activar y registrar Tableau Server](https://help.tableau.com/current/server/es-es/activate.htm).
- Para actualizar una clave de producto, consulte [Actualizar la fecha de expiración y los atributos de la clave de producto](https://help.tableau.com/current/server/es-es/license_refresh.htm).
- Para desactivar una clave de producto, consulte [tsm licenses deactivate](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMDeactivate).

## Paso 5: Revertir la cuenta de inicio de sesión a la cuenta Network Service (Servicio de red) (Controlador administrativo)

Una vez completada la operación con la clave de producto, debe revertir la cuenta de inicio de sesión en el Controlador administrativo de Tableau Server a la cuenta `Network Service`.

Revierta la cuenta de inicio de sesión del controlador administrativo:

1. En Microsoft Management Console, vaya a Services (Local) (Servicios \[Locales\]).
2. Haga clic con el botón derecho en **Controlador administrativo de Tableau Server** y seleccione Propiedades. En la página **Propiedades del controlador administrativo de Tableau Server**, haga clic en la pestaña Inicio de sesión.
3. En la pestaña Inicio de sesión, haga clic en el botón Examinar.
4. En el cuadro de diálogo Seleccionar usuario, escriba `Network Service` y haga clic en Aceptar para procesar el nombre y volver a la pestaña Inicio de sesión.
5. En la pestaña Inicio de sesión, borre las contraseñas de la cuenta `Network Service` y haga clic en Aceptar.
6. En la consola de administración de Microsoft Servicios (Local) haga clic con el botón derecho en **Controlador administrativo de Tableau Server** y seleccione Reiniciar.

## Paso 6: Revertir la cuenta de inicio de sesión a la cuenta Local System (Sistema local) (Servicio de activación)

Si cambió la cuenta de inicio de sesión del servicio de activación de Tableau Server (paso 3 anterior), debe volver a cambiar la cuenta de inicio de sesión a la cuenta `Network Service` (Servicio de red) una vez completada la operación con la clave de producto.

Revierta la cuenta de inicio de sesión del servicio de activación:

1. En Microsoft Management Console, vaya a Services (Local) (Servicios \[Locales\]).
2. Haga clic con el botón derecho en **Tableau Server Activation Service** (**Servicio de activación de Tableau Server**) y seleccione Properties (Propiedades).
3. En la página Tableau Server Activation Service Properties (Propiedades del servicio de activación de Tableau Server), haga clic en la pestaña Log On (Iniciar sesión).
4. En la pestaña Log On (Iniciar sesión), seleccione Local System account (Cuenta del sistema local) y haga clic en OK (Aceptar).
5. En Microsoft Management Console, vaya a Services (Local) (Servicios \[Locales\]), haga clic con el botón derecho en **Tableau Server Activation Service** (**Servicio de activación de Tableau Server**) y seleccione Restart (Reiniciar).