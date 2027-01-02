---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8813990bb480a88fa6625939e2a89b630c22c9027ac49340c8029e99c3218dd9
title: Solución de problemas de Tableau Server en AWS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_aws_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_aws_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d524c03bd8c01c1a58979bb1876fac1f0750910e7e1c70d8960440d60a64d7fc
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de Tableau Server en AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Siga las sugerencias de este tema para resolver problemas comunes de Tableau Server cuando se instala en una instancia de Amazon EC2 en la nube de AWS.

- **CLI de TSM no funciona desde los nodos adicionales**
    
    El CLI de TSM está diseñado para que pueda ejecutar comandos tsm desde cualquier nodo en un clúster del servidor, incluida la opción `-s` para especificar el nombre o la dirección IP del nodo inicial. Se puede producir el siguiente síntoma al ejecutar comandos TSM desde varios nodos en AWS:
    
    - Al ejecutar un comando tsm con la opción `-s`, se puede mostrar un mensaje:
        
        `Unable to verify the server's HTTPS certificate.`
        
        Para ejecutar TSM en la línea de comandos desde cualquier nodo distinto del nodo inicial, necesita utilizar el modificador `-s` y la dirección IP privada del nodo inicial.
- **Tableau Server no usa todos los núcleos de la CPU**
    
    Puede percibir uno o varios de los siguientes síntomas al trabajar con licencias basadas en núcleo de Tableau Server:
    
    - Al instalar Tableau Server, puede que el instalador muestre menos núcleos de los que esperaba ver en el equipo que ejecuta Tableau Server.
    - En la página Licencias de Tableau Server, el número de núcleos que aparece en Licencias en uso es inferior del que esperaba ver.
    - Cuando ejecuta `tsm licenses list`, puede que Tableau Server indique un número inferior de núcleos del que esperaba ver.
    
    Para obtener más información, consulte [Tableau Server no reconoce todos los núcleos](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=es-es).
- **La latencia de E/S es alta**
    
    Si modifica la configuración de rendimiento del controlador de disco a **Mejor rendimiento**, puede que obtenga mejores resultados.