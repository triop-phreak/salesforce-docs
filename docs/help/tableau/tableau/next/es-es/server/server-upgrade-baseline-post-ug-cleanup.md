---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea754d931f0175d7c4af9851040a560138a92cb790d9465a680730a590c617d9
title: Limpieza posterior a la actualización
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 038c653dd23fda3e09818253f854f34f9eaa7029d422de41ad36dae25c4775b8
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Saltar al contenido principal](#main-content)

# Limpieza posterior a la actualización

Como se explica en [Cómo funcionan las actualizaciones de Tableau Server](https://help.tableau.com/v0.0/server/es-es/server-upgrade-how-upgrade-works.htm), el proceso de actualización de Tableau Server instala una nueva versión en paralelo con su versión existente. Ahora que la actualización está completa y verificada, puede eliminar la versión anterior de Tableau Server para liberar espacio en disco. Este es un paso opcional.

## Desinstalar la versión anterior

Para desinstalar una versión de Tableau Server:

1. Abra el panel de control y haga clic en Desinstalar un programa y, a continuación, ubique la versión que desee desinstalar.
    
    Asegúrese de seleccionar la versión correcta para desinstalar:
    
    - La desinstalación de versiones anteriores de Tableau Server no afecta a la versión que se ejecuta actualmente y simplemente elimina archivos no necesarios de las versiones anteriores.
    - **No** desinstale la versión que utiliza actualmente. Si desinstala la versión actual de Tableau Server, se detendrá el servidor y se eliminarán los archivos y carpetas específicos del servidor, aunque puede que algunos elementos queden intactos. La desinstalación no crea ninguna copia de seguridad de los datos del repositorio.
2. Una vez seleccionada la versión de Tableau Server, haga clic en Desinstalar.

## Eliminar carpetas las carpetas "Tableau Server" del directorio `\packages`

Después de una actualización, verá varias versiones de carpetas de Tableau Server en la carpeta \\packages. Cuando la actualización se completa con éxito, puede eliminar las carpetas de la versión anterior. Puede identificarlos por el código de versión en el nombre de la carpeta. Por ejemplo, `scripts.<version_code>`. Para obtener más información sobre los códigos de versión, consulte [Ver la versión del servidor](https://help.tableau.com/v0.0/server/es-es/version_server_view.htm).