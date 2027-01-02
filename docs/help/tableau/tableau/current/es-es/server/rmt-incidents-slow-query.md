---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bd1790b43a394ae40991f003fa738d65a8724d535d7ce9e0f44849ca30f7ee3
title: Consultas lentas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b946c0180acf0db690096b68fb992a92b552daaf571b177c5ca66790834f9f5
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de consulta lenta

Las incidencias de _consulta lenta_ se producen cuando alguna consulta de datos tarda demasiado tiempo en completarse. De forma predeterminada, una incidencia de consulta lenta activa una advertencia si cualquier consulta de datos tarda al menos 30 segundos en ejecutarse.

Puede configurar los umbrales utilizando la interfaz web del servidor de RMT o actualizando el archivo de configuración `config.json`.

Para establecer los umbrales de los incidentes de consultas lentas, en el menú de **Administración**, seleccione **Configuración**, y vaya a la pestaña de **Incidentes** .

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Clave</th><th>¿Obligatorio?</th><th>Descripción</th></tr></thead><tbody><tr><td><b>Gravedad</b></td><td>Requerido.</td><td><p>Consulte <a href="https://help.tableau.com/current/server/es-es/rmt-incidents-index-incidents.htm#incident-severity-levels">Nivel de gravedad de incidencias</a>.</p></td></tr><tr><td><b>Duración</b></td><td>Requerido.</td><td>La duración mínima para que una consulta se considere lenta. Los valores se expresan en segundos.</td></tr></tbody></table>

A continuación se muestra un ejemplo de fragmento de `config.json` que define una incidencia de consulta lenta:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

Esta incidencia incidente de consulta lenta se activa si una consulta de datos tarda al menos 45 segundos en ejecutarse.

Las incidencias se pueden configurar por entorno. Por ejemplo, para que en un entorno cuyo identificador es "staging-environment" se active una advertencia cuando una consulta de datos tarda más de 30 segundos en ejecutarse, la configuración tendría el aspecto siguiente:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| Clave | Tipos de datos | ¿Obligatorio? | Descripción |
| --- | --- | --- | --- |
| `counter` | Cadena | Requerido. | Las incidencias de consulta lenta usan el identificador `DataQueryDuration`. |
| `severity` | Cadena | Opcional | Consulte [Nivel de gravedad de incidencias](https://help.tableau.com/current/server/es-es/rmt-incidents-index-incidents.htm#incident-severity-levels). Valor predeterminado: `Warning` |
| `threshold` | Número | Requerido. | La duración mínima para que una consulta se considere lenta. Los valores se expresan en milisegundos. |

## ¿Quién puede hacer esto?

Resource Monitoring ToolAdministrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.