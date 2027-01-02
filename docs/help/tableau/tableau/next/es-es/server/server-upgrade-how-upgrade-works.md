---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d2e4cb3693f61103559a4910af943dc49a378f19ba022960672442a5ff9b98e
title: Cómo funcionan las actualizaciones de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5669b31af9c362c2a80c7e49c5f86c745d81934d4eb1b9b965d5fc41531ec804
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Saltar al contenido principal](#main-content)

# Cómo funcionan las actualizaciones de Tableau Server

Al actualizar desde Tableau Server 2018.2 o versiones posteriores, no hay que desinstalar la versión anterior. El proceso de actualización está diseñado para instalar una nueva versión paralela a su versión existente y, a continuación, cambiar la versión anterior por la última versión.

Al efectuar una actualización de TSM a TSM (de la versión 2018.2.x a una posterior), debe salir de la versión existente a punto y en ejecución hasta justo antes de efectuar la actualización con el script de actualización. Si desinstala la versión existente antes de llevar a cabo la actualización, no podrá hacerlo. Para sus usuarios finales, supone la reducción del tiempo de inactividad, ya que instalará la versión nueva mientras se ejecuta la versión existente. El único momento en el que no se ejecuta el servidor es el periodo en el que el script de actualización se actualiza a la versión nueva.

Tras haber instalado la nueva versión y actualización, puede desinstalar la versión anterior si lo desea. Puede dejar la versión anterior instalada de forma indefinida, aunque puede desinstalarla para liberar el espacio en disco usado por archivos específicos de la versión anterior. Para entender la diferencia entre desinstalar Tableau Server y eliminar por completo todos los aspectos de Tableau Server, consulte [Desinstalar Tableau Server](https://help.tableau.com/v0.0/server/es-es/uninstall_server.htm).

Para actualizar Tableau Server, es necesario detener e iniciar el servidor como parte del proceso de actualización. Durante esta detención y reinicio, Tableau Server no estará disponible.