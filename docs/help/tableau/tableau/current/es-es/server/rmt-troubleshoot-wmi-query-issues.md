---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7833eb958ab038c7a8ddf2cb9630ac8d48cce378dbb3142ac3385702fde4c927
title: Solución de problemas de consulta WMI
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4febca3ffc33ff9374cc356df800b2ae1eabbb9eef21ce90a144fd766558573d
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de consulta WMI

Si los contadores de rendimiento resultan dañados, surgirán problemas en el agente de Resource Monitoring Tool. El problema se comunicará en el archivo de registro del procesador en segundo plano. Tendrá un aspecto similar a este:

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

Puede deberse a que faltan algunos contadores de rendimiento en el servidor. Para comprobarlo, ejecute `perfmon.exe` y verifique si hay mensajes de advertencia.

Si `perfmon.exe` confirma que faltan los contadores de rendimiento, puede intentar arreglarlo reconstruyendo todos los contadores. Consulte a continuación.

**Reconstrucción de todos los contadores de rendimiento:**

Para reconstruir todos los contadores de rendimiento, escriba los siguientes comandos en un símbolo del sistema administrativo. Presione ENTRAR después de cada comando.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

A continuación, vuelva a sincronizar los contadores con Windows Management Instrumentation (WMI):

```
WINMGMT.EXE /RESYNCPERF
```

Por último, detenga y reinicie los Registros de rendimiento y el servicio Alertas.

## ¿Quién puede hacer esto?

Necesita ser un administrador en el equipo y ser un administrador de Resource Monitoring Tool para resolver los problemas de las consultas WMI.