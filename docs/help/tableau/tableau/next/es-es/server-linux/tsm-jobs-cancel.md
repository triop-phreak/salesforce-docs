---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0775f949c157737ff74b45d1942d106722e2ce4679e679e1346793958436a993
title: Cancelar trabajos de TSM
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c55eccb174ca4c21d06e7e0f163e66e5309c4edcf90490c7f94e18f8a082566e
description: Cancel TSM jobs using the web interface or CLI.
---
[Saltar al contenido principal](#main-content)

# Cancelar trabajos de TSM

Los trabajos de TSM se pueden cancelar a través de la interfaz web de TSM o la interfaz de línea de comandos de TSM. Hay muchos trabajos de TSM, pero solo algunos se pueden cancelar una vez que están en curso. Cualquier trabajo que aún no se haya iniciado se puede cancelar mediante la interfaz de línea de comandos de TSM.

**Interfaz web de TSM:** para los trabajos que se pueden cancelar mientras se ejecutan, la opción Cancelar está disponible en el cuadro de diálogo Trabajo, tal y como se muestra a continuación:

![Ventana de confirmación de cancelación de trabajo en ejecución.](/tableau/next/es-es/server-linux/es-es/Img/tsm-job--confirm-cancel.png)

**Interfaz de línea de comandos de TSM**: para cancelar trabajos mediante la interfaz de línea de comandos de TSM, consulte [tsm jobs](https://help.tableau.com/v0.0/server-linux/es-es/cli_jobs_tsm.htm).

Para saber más sobre los trabajos de TSM en general, consulte [Trabajos de Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/es-es/tsm-jobs.htm).

## Cancelación de trabajos que están en curso

Solo ciertos trabajos se pueden cancelar mientras ya se están ejecutando: Limpiar, Retirar almacén de archivos, Generar copia de seguridad, Reiniciar servidor, Iniciar servidor. El comportamiento de cancelación puede ser diferente según el trabajo y el estado del trabajo en el momento en que se canceló. Esto se explica en detalle a continuación:

- **Limpieza:** si cancela un trabajo de limpieza, detendrá los servicios que se iniciaron para realizar la limpieza. En función del momento en el que se cancele, algunos archivos pueden eliminarse y otros no, lo que generaría una limpieza parcial.
- **Desmantelamiento del almacén de archivos:** si cancela este trabajo, devuelve la topología del almacén de archivos de Tableau Server al estado en que estaba antes de iniciar el proceso de desmantelamiento.
- **Generar copia de seguridad:** si cancela este trabajo, los servicios utilizados para la copia de seguridad se detienen y Tableau Server intentará eliminar los archivos que creó como parte del proceso de copia de seguridad.
- **Reiniciar el servidor**:
    - Si el trabajo se cancela cuando se detienen los procesos de Tableau Server: el trabajo se cancela, pero los servicios intentarán llegar a un estado detenido.
    - Si el trabajo se cancela mientras se reinician los procesos de Tableau Server: el trabajo se cancela, pero los servicios intentarán reiniciarse.
- **Iniciar servidor**: el trabajo se cancelará, pero los procesos intentarán iniciarse.
- **Detener servidor**: el trabajo se cancelará, pero los servicios intentarán detenerse.

Estas son algunas de las principales razones por las que es posible que desee cancelar un trabajo:

1. Dado que los trabajos de tsm solo se pueden ejecutar uno cada vez, es posible que deba cancelar un trabajo actual si necesita ejecutar otro trabajo.
2. El trabajo en ejecución incluye cambios en Tableau Server que no tenía intención de realizar.