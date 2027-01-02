---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be7793a503711b7fd206ef8e191d6d800d43af05a3cd87651d2c4165d48e3a71
title: "Actualización de Server: Copia de seguridad de Tableau Server."
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dd0fc984138be9ef585ede35f7624cfce0a02ca2efec9eb341e37325f5dec70
description: Back up Tableau Server before beginning an upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Copia de seguridad de Tableau Server.

Es _muy_ recomendable que realice una copia de seguridad de la instalación de Tableau Server antes de iniciar el proceso de actualización. Una copia de seguridad realizada antes de iniciar la actualización proporciona los datos que necesitará para configurar una versión de prueba del entorno actualizado y también le brinda la capacidad de recuperación si falla el proceso de actualización. Las copias de seguridad no son un paso incluido durante las actualizaciones, excepto cuando la actualización incluye una actualización de versión secundaria a PostGRES y luego se crea una actualización de solo pg para uso interno durante la actualización.

**Notas:** 

- recomendamos deshabilitar las suscripciones y los programas en el entorno de producción inmediatamente antes de realizar la copia de seguridad y volver a habilitarlos cuando se haya completado. Si hace esto, podrá evitar que los usuarios reciban suscripciones y mensajes de correo electrónico duplicados al restaurar la copia de seguridad en el entorno de prueba.
- Una copia de seguridad completa puede tardar bastante tiempo si dispone de una instalación considerable o numerosas extracciones.
- Todos los cambios que haga entre el momento de la copia de seguridad y el momento de la actualización se perderían, puesto que no se incluyen en la copia de seguridad.
- [Eliminar archivos innecesarios](https://help.tableau.com/v0.0/server/es-es/maintenance_cleanup.htm).

Para realizar una copia de seguridad de los datos de configuración del servidor, use el comando `tsm settings`.

Cuando use el comando `tsm maintenance backup`, se anexa la fecha actual al archivo de copia de seguridad:

tsm maintenance backup -f <backup\_file> -d

Para obtener más información, consulte [tsm maintenance backup](https://help.tableau.com/v0.0/server/es-es/cli_maintenance_tsm.htm#tsm).

Continuar con [Actualización de Server: Descargar configuración](https://help.tableau.com/v0.0/server/es-es/server-upgrade-prepare-download-setup.htm).