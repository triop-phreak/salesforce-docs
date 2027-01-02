---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0490a438a2f60c5f2baff45643dc49a749c7d20d7b8b82057d1573562108367b
title: Drenar un cliente Bridge en Linux antes de apagarlo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b487476117188ba01416600bc6197f5d41bbd11758b95149ec0d0e5ae982237
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Drenar un cliente Bridge en Linux antes de apagarlo

Cuando ejecute Tableau Bridge en Linux en contenedores o clústeres, use la funcionalidad de drenaje para finalizar las actualizaciones de extracción activas antes de detener el cliente.

El drenaje es opcional.Actívelo en la configuración del cliente de Bridge.Cuando el drenaje está habilitado, detener el contenedor de forma controlada indica al cliente que complete el trabajo actual de extracción de la fuente de datos publicada y luego se apague, hasta un límite de tiempo que usted establezca.Una detención forzada (por ejemplo, `docker kill` o un `SIGKILL`) no realiza un drenaje.Detiene el proceso inmediatamente.

Cuando el drenaje está habilitado y emite un comando de detención correcta, el cliente entra en el estado de drenaje e inmediatamente deja de aceptar, poner en cola o programar nuevas tareas de actualización de extracción.El cliente continúa procesando todas las actualizaciones de extracción de fuentes de datos publicadas que están actualmente en curso o que ya están en la cola.Si todas las actualizaciones en ejecución y en cola finalizan antes del tiempo de espera, el proceso de Bridge se cierra inmediatamente.Si se alcanza primero el tiempo de espera, Bridge deja de esperar y sale.Las actualizaciones que aún se estaban ejecutando en ese momento no se completan y Tableau Cloud las muestra como fallidas para que pueda volver a ejecutarlas.Para evitar actualizaciones incompletas durante el apagado, establezca el tiempo de espera para que sea superior al de su actualización típica más larga.

Para obtener información general sobre la administración de clientes y agrupaciones de Bridge, consulte [Administrar agrupaciones](https://help.tableau.com/current/online/es-es/to_bridge_manage.htm).Para problemas con el cliente, consulte [Solucionar problemas del cliente de Tableau Bridge](https://help.tableau.com/current/online/es-es/to_bridge_troubleshoot.htm).

## Requisitos previos

Drenar un cliente Bridge en Linux requiere:

- Ejecutar el cliente de Bridge Linux en el equipo o en la imagen del contenedor.
- Tener acceso de escritura al archivo JSON de configuración del cliente (`TabBridgeClientConfiguration.txt`, ubicado en la carpeta Configuration del cliente).
- Detener el contenedor o pod mediante su entorno de ejecución de contenedores u orquestador (por ejemplo, `docker stop`, `podman stop` o la eliminación o reducción de escala del pod de Kubernetes).
- Establecer un tiempo de espera de detención del contenedor (periodo de gracia) que supere el tiempo de espera de drenaje configurado.Se recomienda superar el tiempo de espera de drenaje en unos minutos para evitar que se interrumpan las actualizaciones.Si el periodo de gracia es inferior a `drainingTimeOutInSeconds`, el entorno de ejecución fuerza la detención del contenedor antes de que finalice el vaciado y se cancelan las actualizaciones en ejecución.

## Drenar el cliente

### Paso 1: Activar el drenaje y establecer un tiempo de espera

1. Abra el archivo de configuración del cliente de Bridge para Linux (`TabBridgeClientConfiguration.txt`) para su implementación.
2. Añada o edite un objeto `drainingSettings`.
    
    - Configurar `enableDraining` como `true`.
    - Establezca `drainingTimeOutInSeconds` en el tiempo máximo en segundos que el cliente puede dedicar al drenaje antes de salir.Los valores permitidos son de 60 a 14400 (de 1 minuto a 4 horas).Los valores inferiores a 60 segundos se ajustan automáticamente a 60 segundos.Los valores superiores a 14400 segundos (4 horas) se ajustan automáticamente a 14400 segundos.Se registra una advertencia cuando se produce este ajuste.
3. Guarde el archivo.
4. Reinicie o vuelva a implementar el cliente de Bridge.

Ejemplo

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Valor predeterminado cuando la funcionalidad no está configurada:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Valor</th><th style="font-weight: bold;">Predeterminado</th></tr><tr><td><code>enableDraining</code></td><td>False (drenaje desactivado)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1800 (30 minutos)</td></tr></tbody></table>

### Paso 2: Detener el cliente para iniciar el drenaje

El vaciado comienza cuando el proceso de Bridge recibe una señal `SIGTERM` o `SIGINT`.Comandos como `docker stop`, `podman stop` y la eliminación de pods de Kubernetes envían `SIGTERM` por usted.Si ejecuta Bridge directamente en un host en lugar de en un contenedor, envíe `SIGTERM` directamente al proceso de Bridge para activar el drenaje.

**Nota:** Las finalizaciones forzadas (como `docker kill`, `kill -9` o establecer un período de gracia de `0`) envían una señal `SIGKILL`.La aplicación no puede gestionar `SIGKILL`, lo que omite el drenaje y cancela de inmediato las actualizaciones de extracción en ejecución.

Los períodos de gracia predeterminados del orquestador son cortos; por lo tanto, debe aumentarlos explícitamente para que superen su `drainingTimeOutInSeconds`.Se recomienda aumentar unos minutos para permitir un cierre correcto después de que finalice el último trabajo:

- **Docker** o **Podman**: Pase el indicador `--time <seconds>` (el valor predeterminado es 10 segundos).
- **Kubernetes**: Establezca `terminationGracePeriodSeconds` en la especificación del pod (el valor predeterminado es de 30 segundos).

### Paso 3: Verificar la ejecución del drenaje

Para comprobar que el drenaje se realiza correctamente, utilice uno de estos métodos:

- **Registros del cliente**: Compruebe la salida del registro `TabBridgeClientConfiguration.txt` en busca de estas entradas:
    
    - `enableDraining=true; beginning graceful drain`: Confirma que se ha iniciado el drenaje.Si ve `enableDraining=false` en su lugar, la configuración no se aplicó y Bridge se detuvo inmediatamente sin drenar.
    - `BridgeDrainMetrics: outcome=natural`: Indica que todos los trabajos finalizaron antes del tiempo de espera y el proceso se cerró correctamente.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: Indica que se alcanzó el tiempo de espera antes de que finalizaran todos los trabajos.Las actualizaciones que aún se estaban ejecutando en ese momento no se completaron.
    
    Además, compruebe si hay advertencias registradas sobre ajustes automáticos del tiempo de espera si el valor configurado de `drainingTimeOutInSeconds` estaba fuera del rango permitido.
- **Estado de Bridge**: revise la página Trabajos o Extracciones de Bridge en Tableau Cloud para verificar que los trabajos en curso se hayan completado antes de que el cliente se apagara.Los trabajos que no se completaron antes de salir aparecen como fallidos y se pueden volver a ejecutar manualmente.

Para solucionar problemas de drenaje, consulte [Solución de problemas de drenaje.](https://help.tableau.com/current/online/es-es/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)