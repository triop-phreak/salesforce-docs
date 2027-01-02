---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72eac8d06d7b0306ac41f347dce25dab43d6058bfeb60f1b963ea4d9d6b4b3be
title: Habilitar los programas de suscripción personalizados
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8388086bbeebf828d0b7b3a714a48f84b98e903a8aa3c1aeab041654b6102388
description: Enable custom subscription schedules per site on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Habilitar los programas de suscripción personalizados

Los programas de suscripción personalizados permiten a los usuarios recibir mensajes de correo electrónico con la periodicidad que deseen, en lugar de usar un programa fijo definido por el administrador de servidor. Los programas de suscripción personalizados están disponibles para los usuarios de Tableau Cloud desde marzo de 2017, y pueden habilitarse en cada sitio en concreto en la versión 2018.2 de Tableau Server. La habilitación de los programas de suscripción personalizados es un cambio permanente en todos los sitios en los que lo realice. En aquellos sitios en los que no habilite los programas de suscripción personalizados, permanecerán los programas fijos definidos por el administrador de servidor.

## Habilitar los programas personalizados

Antes de habilitar los programas personalizados en uno o más sitios, primero debe habilitar los programas personalizados en Tableau Server, y luego habilitar los programas personalizados en uno o más sitios en dicho servidor. Para obtener más información sobre la habilitación de suscripciones en Tableau Server, consulte [Configurar un sitio para suscripciones](https://help.tableau.com/v0.0/server-linux/es-es/subscribe.htm).

**Paso 1: habilitar programas personalizados en Tableau Server**

Desde un símbolo del sistema con permisos de administrador de Tableau, ejecute los siguientes comandos:

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

Esta operación reiniciará Tableau Server.

**Paso 2: habilitar programas personalizados en un sitio**

1. Inicie sesión en Tableau Server como administrador de servidor usando el navegador web:
    
    ```
    https://<hostname>/#/login
    ```
2. Vaya a la página **Configuración del sitio** de un sitio y, luego, habilite los programas personalizados:
    
    1. Haga clic en **Todos los sitios** y, luego, seleccione uno de los sitios de la lista desplegable.
    2. Haga clic en **Configuración**.
    3. En la pestaña **General**, en **Suscripciones**, seleccione la siguiente casilla de verificación: **Convertir de forma permanente programas fijos creados por los administradores a programas personalizados creados por los usuarios. (No puede deshacer esta acción)**.
    4. Haga clic en **Guardar**.

Al habilitar los programas personalizados en un sitio, todos los programas fijos con una suscripción se convierten en programas personalizados equivalentes.