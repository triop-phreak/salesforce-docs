---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0173c233d0c917dbfe100c998bed45ddf90331f93e17f32820d405d4af66fccd
title: Solucionar problemas de WDC
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51d2dd36ef827e9b55e330ff6b6b56cb91328638a9d14807a04d67b6838a221f
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de WDC

Los conectores de datos web (WDC) son páginas web que ofrecen una conexión de datos accesible a través de HTTP para fuentes de datos que no tengan ya un conector en Tableau. Este tema cubre los problemas potenciales que puede encontrar con los WDC.

## La actualización de la extracción WDC generó el error “El procesamiento terminó : error durante el procesamiento (código de salida = -2147483645)”

Le recomendamos que utilice una cuenta de servicio Ejecutar como que no esté en ningún grupo de administradores para el equipo en el que se ejecuta Tableau Server. Esta es una práctica recomendada por motivos de seguridad, pero también puede afectar los problemas de conexión con las fuentes de datos y los WDC. El problema particular con los errores de actualización de extracciones de WDC es un tipo de problema de conexión que puede ocurrir si su cuenta de servicio Ejecutar como pertenece a un grupo de administradores en el equipo de Tableau Server. Para resolver este problema, actualice la cuenta de servicio Ejecutar como para que no tenga privilegios de administrador en el equipo.

Para obtener más información sobre este problema, consulte la [Base de conocimientos de Tableau](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=es-es).

Para obtener información sobre las prácticas recomendadas para crear o actualizar una cuenta de servicio Ejecutar como, consulte [Crear la cuenta Ejecutar como servicio](https://help.tableau.com/v0.0/server/es-es/runas_acct.htm#best).