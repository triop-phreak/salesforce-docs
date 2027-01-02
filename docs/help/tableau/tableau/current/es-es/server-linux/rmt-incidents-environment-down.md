---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb5b3ed1b2c254c440fd26072e5ba5419a9370461deae7d4d152d3a13fa15025
title: Entorno caído
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e8fb3e9e7fb0e953c747c44aa3c4e1bb3a754ee5e3fd9f05aaa1b9ec91ccfbb
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidentes de Entorno caído

Las incidencias de _Entorno caído_ se registran como críticas cuando se detecta que su Tableau Server no tiene conexión. Los siguientes son un par de casos de uso en los que Tableau Server se considera sin conexión por parte de Resource Monitoring Tool de Tableau:

- Resource Monitoring Tool no puede obtener una respuesta de Tableau Server. Resource Monitoring Tool reintentará la conexión tres veces antes de que se registre el incidente.
- Si Resource Monitoring Tool detecta que un proceso está inactivo en todos los nodos, se registrará un incidente de entorno inactivo.

Resource Monitoring Tool sondea la página `http://{TableauServerUrl}/admin/systeminfo.xml` de Tableau Server cada 30 segundos (de manera predeterminada) para comprobar el estado. Si el intervalo de sondeo de 30 segundos no es suficiente, aumente el intervalo a 60 segundos. Si no hay conexión o no hay respuesta en un plazo establecido durante tres intervalos de sondeo consecutivos, se crea una incidencia crítica.

**Nota:** El intervalo de sondeo no se puede establecer usando el comando rmtadmin set. Esta configuración solo se puede cambiar editando el archivo config.json.

A continuación se muestra un ejemplo de fragmento de `config.json`:

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| Clave | Tipos de datos | ¿Obligatorio? | Descripción |
| --- | --- | --- | --- |
| `processStatus` | Número | Opcional | El tiempo de pausa en milisegundos entre sondeos del estado de Tableau Server. |

## ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.