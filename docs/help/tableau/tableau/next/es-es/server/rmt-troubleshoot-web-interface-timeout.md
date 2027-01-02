---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70a1654459d88d0ed8d18266aaae07da1abfc75ba1e78380c3519115ff2cdca6
title: Solucionar problemas de tiempos de espera de la interfaz web
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a0634e877491dd5913339190eb392865f8da07cbebf995c46687500a27b0ea9
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de tiempos de espera de la interfaz web

Cuando intenta navegar a la interfaz web de Resource Monitoring Tool de Tableau, verá el siguiente error:

![Mensaje de error que muestra que algo salió mal.](/tableau/next/es-es/server/es-es/Img/rmt-web-interface-timeout.png)

Esto puede suceder cuando el tiempo de carga tarda más que el umbral predeterminado de 30 segundos. El tiempo de carga puede verse afectado por lo siguiente:

- El tamaño de la base de datos PostgreSQL subyacente.
- Si RMT está conectado a entornos de Tableau Server que insertan la escala actual que RMT puede admitir, esto también puede afectar a los tiempos de carga.
- Conflicto de puertos. Asegúrese de que el puerto que Resource Monitoring Tool está usando no está en conflicto con los puertos que usa Tableau Server.

Para resolver este problema, puede cambiar el periodo de tiempo de retención de datos o cambiar el umbral a más de 30 segundos.

**Para cambiar el periodo de tiempo de retención de datos, siga estos pasos:**

1. Vaya a la interfaz de usuario de configuración como se describe en [este tema](https://help.tableau.com/v0.0/server/es-es/rmt-config-configGui.htm).
2. Vaya a la pestaña Datos.
    
    Hay dos tipos de configuraciones de datos:
    
    - La retención de datos se establece en 2 semanas de forma predeterminada. Incluye datos de actividad detallados y los datos mostrados en los gráficos.
    - Los datos de informes se establecen en el periodo de tiempo de 10 años de forma predeterminada. Incluye datos históricos agregados y datos utilizados para los informes de devoluciones de cargo.
3. Tableau recomienda cambiar el periodo de tiempo de retención de datos a 1 semana.

Para cambiar el umbral de tiempo de espera, siga estos pasos:

1. Inicie sesión en el equipo en el que está instalado el servidor de RMT.
2. Busque el archivo de configuración principal (master). El archivo cuando se instala en la ubicación predeterminada se puede encontrar en:
    
    `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`
3. Agregar o cambiar la clave: **db:timeoutSeconds**

Si necesita reducir el tamaño de la base de datos PostgreSQL inmediatamente, utilice la utilidad de línea de comandos rmtadmin para eliminar los datos. Para obtener más información, consulte [Utilidad de línea de comandos rmtadmin](https://help.tableau.com/v0.0/server/es-es/rmt-admin-cmdline.htm##heading--delete-env-data).

## ¿Quién puede hacer esto?

Necesita ser un administrador en el equipo y ser un administrador de Resource Monitoring Tool para realizar cambios en la configuración y en la base de datos.