---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e98939c35453653d599b7e7c7f4720f9fef2ec860664490bea5afd5dfb41967
title: Habilitar la cuenta Ejecutar como servicio para que actúe como el sistema operativo
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56aea4f9561999a2c75e8c1b9e8e8e4317dfb2a1e54f1553ddc6947b43e4060e
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Saltar al contenido principal](#main-content)

# Habilitar la cuenta Ejecutar como servicio para que actúe como el sistema operativo

Para usar la delegación de Kerberos con Tableau Server, debe configurar la cuenta Ejecutar como servicio para que actúe como el sistema operativo de todos los nodos de Tableau Server.

1. En la computadora que ejecuta Tableau Server, seleccione Inicio > Cuadro de mandos > Herramientas administrativas > Directiva de seguridad local.
2. En la ventana Configuración de seguridad local, abra Directivas locales, haga clic en Asignaciones de derechos de usuario, haga clic con el botón derecho en Actuar como parte del sistema operativo y seleccione Propiedades.
    
    ![La ventana Directiva de seguridad local muestra la configuración de Asignación de derechos de usuario, con la configuración "Actuar como parte del sistema operativo" resaltada.](/tableau/next/es-es/server/es-es/Img/runas_os.png)
3. En la ventana Propiedades de Actuar como parte del sistema operativo, haga clic en Agregar usuario o grupo.
4. Escriba `<domain>\<username>` para la cuenta Ejecutar como servicio de Tableau Server (por ejemplo: `MYCOMPANY\tableau_server`) y haga clic en Verificar nombres.
5. Cuando la cuenta se resuelve de forma correcta, se subraya. Haga clic en Aceptar.
6. Haga clic en Aceptar para cerrar las ventanas de Directiva de seguridad local.