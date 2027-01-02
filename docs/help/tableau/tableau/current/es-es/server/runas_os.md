---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bab6473334925ccfadd8db8192858ca5805398f5ba057774b5782cff67da7a9d
title: Habilitar la cuenta Ejecutar como servicio para que actúe como el sistema operativo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8711f8193ba11c1b0988f07ec2a9b32ea8bc20518ebad3e6af4487a455698dfc
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Saltar al contenido principal](#main-content)

# Habilitar la cuenta Ejecutar como servicio para que actúe como el sistema operativo

Para usar la delegación de Kerberos con Tableau Server, debe configurar la cuenta Ejecutar como servicio para que actúe como el sistema operativo de todos los nodos de Tableau Server.

1. En la computadora que ejecuta Tableau Server, seleccione Inicio > Cuadro de mandos > Herramientas administrativas > Directiva de seguridad local.
2. En la ventana Configuración de seguridad local, abra Directivas locales, haga clic en Asignaciones de derechos de usuario, haga clic con el botón derecho en Actuar como parte del sistema operativo y seleccione Propiedades.
    
    ![La ventana Directiva de seguridad local muestra la configuración de Asignación de derechos de usuario, con la configuración "Actuar como parte del sistema operativo" resaltada.](/tableau/current/es-es/server/es-es/Img/runas_os.png)
3. En la ventana Propiedades de Actuar como parte del sistema operativo, haga clic en Agregar usuario o grupo.
4. Escriba `<domain>\<username>` para la cuenta Ejecutar como servicio de Tableau Server (por ejemplo: `MYCOMPANY\tableau_server`) y haga clic en Verificar nombres.
5. Cuando la cuenta se resuelve de forma correcta, se subraya. Haga clic en Aceptar.
6. Haga clic en Aceptar para cerrar las ventanas de Directiva de seguridad local.