---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d340d44498906787dd8541b9ee7f932bbbfc7fe0a936899d4c4be7201c06271
title: Solución de problemas de Tableau Server en el Alibaba Cloud
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ts_alibaba_troubleshooting.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ts_alibaba_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc8cf66edb3daa73f976e3806c3c2dad6f347971d7731f281b7bb9d9507880e7
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de Tableau Server en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Si tiene problemas con Tableau Server en su instancia de Alibaba Cloud Elastic Compute Service (ECS), o con la obtención de acceso a Tableau Server después de la instalación, consulte los siguientes consejos de solución de problemas.

- **No se puede acceder al servidor desde un navegador remoto**
    
    Uno o más de los siguientes problemas podrían impedir que acceda al servidor desde un navegador remoto:
    
    - Inicie sesión en la instancia y asegúrese de que el servidor se esté ejecutando.
    - En la consola de Alibaba Cloud Elastic Compute Service (ECS), asegúrese de haber configurado un extremo para permitir el tráfico HTTP a la instancia.
- **Recibirá el siguiente mensaje de error: Tableau Server no tiene licencia**
    
    Se producirá este error si ha apagado instancias sin desactivar primero la licencia. Póngase en contacto con el [servicio de asistencia de Tableau](http://www.tableau.com/es-es/support/request).
- **Tableau Server no usa todos los núcleos de la CPU**
    
    Puede percibir uno o varios de los siguientes síntomas al trabajar con licencias basadas en núcleo de Tableau Server:
    
    - Al instalar Tableau Server, puede que el instalador muestre menos núcleos de los que esperaba ver en el equipo que ejecuta Tableau Server.
    - En la página Licencias de Tableau Server, el número de núcleos que aparece en Licencias en uso es inferior del que esperaba ver.
    - Cuando ejecuta `tsm licenses list`, puede que Tableau Server indique un número inferior de núcleos del que esperaba ver.
    
    Para obtener más información, consulte [Tableau Server no reconoce todos los núcleos](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=es-es).