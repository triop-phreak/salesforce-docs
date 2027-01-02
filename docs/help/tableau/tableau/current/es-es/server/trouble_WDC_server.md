---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e83dcad3d9d3802b110193fca984570296f9ff69cd7eef96640283e2402a5b09
title: Solucionar problemas de WDC
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/es-es/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ba4298dd6d60e01a0c62c2f99170ab2c1bc16ad0cd0e71cd6d0a6b6492c4150
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de WDC

Los conectores de datos web (WDC) son páginas web que ofrecen una conexión de datos accesible a través de HTTP para fuentes de datos que no tengan ya un conector en Tableau. Este tema cubre los problemas potenciales que puede encontrar con los WDC.

## La actualización de la extracción WDC generó el error “El procesamiento terminó : error durante el procesamiento (código de salida = -2147483645)”

Le recomendamos que utilice una cuenta de servicio Ejecutar como que no esté en ningún grupo de administradores para el equipo en el que se ejecuta Tableau Server. Esta es una práctica recomendada por motivos de seguridad, pero también puede afectar los problemas de conexión con las fuentes de datos y los WDC. El problema particular con los errores de actualización de extracciones de WDC es un tipo de problema de conexión que puede ocurrir si su cuenta de servicio Ejecutar como pertenece a un grupo de administradores en el equipo de Tableau Server. Para resolver este problema, actualice la cuenta de servicio Ejecutar como para que no tenga privilegios de administrador en el equipo.

Para obtener más información sobre este problema, consulte la [Base de conocimientos de Tableau](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=es-es).

Para obtener información sobre las prácticas recomendadas para crear o actualizar una cuenta de servicio Ejecutar como, consulte [Crear la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_acct.htm#best).