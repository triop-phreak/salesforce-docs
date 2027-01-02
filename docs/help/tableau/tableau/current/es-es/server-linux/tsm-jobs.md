---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f305e234974445faf5f5d67f7061946679b14b641fa59e3bc9bf09bd65cd0de
title: Trabajos de Tableau Services Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ffc4a55f67f9b4d69c3c22485d069b25e9ae9d0a6469c1beb256de80633e4c6
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Trabajos de Tableau Services Manager

Los trabajos de TSM son tareas administrativas que ayudan a configurar y mantener Tableau Server. Estos trabajos se ejecutan en Tableau Services Manager.

Estos son algunos trabajos clave de TSM:

- **Limpieza**: este trabajo se crea cuando se emite un comando de limpieza a Tableau Server. El comando de limpieza elimina los archivos de registros antiguos y los archivos temporales. Para obtener más información sobre el comando de limpieza de la interfaz de línea de comandos de TSM, consulte [tsm maintenance](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Implementaciones**: este trabajo se crea para aplicar las actualizaciones de configuración que realice en Tableau Server. Esto se puede iniciar a través de la interfaz web de TSM o de la interfaz de línea de comandos de TSM. Para obtener más información sobre el comando de la interfaz de línea de comandos de TSM, consulte [tsm pending-changes](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm). Estos son algunos ejemplos de actualizaciones de configuración: habilitar SSL, habilitar Ejecutar como usuario y cambios en la topología del servidor.
    
    Según el número de cambios de topología que se realicen y su complejidad, este trabajo puede tardar más que la última vez en la que se ejecutó. Por ejemplo, si el cambio anterior fue un cambio de topología en caliente y el actual no lo es, el trabajo actual puede tardar más tiempo en completarse que el anterior.
- **Generar copia de seguridad**: este trabajo se crea cuando se emite un comando de copia de seguridad a Tableau Server. El comando de copia de seguridad crea un archivo de copia de seguridad de datos de Tableau (datos en el almacén de archivos y el repositorio). Para obtener más información sobre el comando de copia de seguridad de la interfaz de línea de comandos de TSM, consulte [tsm maintenance backup](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm).
    
    El tiempo que tarda el trabajo de copia de seguridad en completarse depende de la cantidad de datos de los que se debe realizar una copia de seguridad. Si la cantidad de datos de los que se va a realizar una copia de seguridad ha aumentado desde la última vez que se ejecutó este trabajo, el trabajo tardará más en completarse en comparación con la vez anterior.
- **Inicializar Tableau Server**: este trabajo se usa para inicializar Tableau Server durante el proceso de instalación. Para obtener más información sobre el comando de la interfaz de línea de comandos de TSM, consulte [tsm initialize](https://help.tableau.com/current/server-linux/es-es/cli_initialize_tsm.htm).
- **Restaurar**: este trabajo se crea cuando se emite un comando de restauración a Tableau Server. Este comando permite restaurar un archivo de copia de seguridad de datos de Tableau Server. Para obtener más información sobre el comando de restauración de la interfaz de línea de comandos de TSM, consulte [tsm maintenance](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm-maintenance-restore). El tiempo necesario para completar el trabajo de restauración depende del tamaño del archivo de copia de seguridad. Si el archivo de copia de seguridad es más grande que las veces anteriores, el trabajo de restauración tardará más tiempo en completarse.
- **Iniciar servidor**: el trabajo se crea para iniciar todos los procesos de Tableau Server detenidos. Esto se puede iniciar a través de la interfaz web de TSM o de la interfaz de línea de comandos de TSM. Para obtener más información sobre el comando de la interfaz de línea de comandos de TSM, consulte [tsm start](https://help.tableau.com/current/server-linux/es-es/cli_start_tsm.htm).
- **Detener servidor**: este trabajo se crea para detener todos los procesos de Tableau Server en ejecución. Esto se puede iniciar a través de la interfaz web de TSM o de la interfaz de línea de comandos de TSM. Para obtener más información sobre el comando de la interfaz de línea de comandos de TSM, consulte [tsm stop](https://help.tableau.com/current/server-linux/es-es/cli_stop_tsm.htm).

## Cancelación de trabajos de tsm

Puede cancelar trabajos a través de la interfaz web de TSM o mediante la interfaz de línea de comandos de TSM. Para obtener más información, consulte [Cancelar trabajos de TSM](https://help.tableau.com/current/server-linux/es-es/tsm-jobs-cancel.htm).

## Otros artículos de esta sección