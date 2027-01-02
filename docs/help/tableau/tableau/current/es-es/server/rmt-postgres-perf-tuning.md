---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe9fa611bfc86371def8a4eaad39d36a6fe5f6308909b6967d1c3a39543c24b9
title: "Cambios de hardware en el servidor de RMT: ajustar la base de datos PostgreSQL"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0471531da78e9f5051b2bc32699d7afb1cbed5f3809af6328b6f5ed9f0430bbe
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Cambios de hardware en el servidor de RMT: ajustar la base de datos PostgreSQL

A veces es posible que necesite actualizar o cambiar el hardware en el equipo en el que tiene instalado el servidor de RMT. Cada vez que realice cambios de hardware, específicamente en la memoria y la CPU, es conveniente ajustar la base de datos PostgreSQL subyacente que se instala con el servidor de RMT.

Al instalar el servidor de RMT, el programa de instalación configura la base de datos PostgreSQL para optimizar el uso del hardware disponible en el equipo. Las optimizaciones de ejemplo incluyen la administración del búfer y el tamaño de la memoria caché. Al cambiar el hardware del equipo, el rendimiento puede verse afectado.

Siga estos pasos para asegurarse de que la configuración se actualiza para reflejar el cambio en el hardware:

1. Abra el símbolo del sistema de PowerShell. Ejecútelo como administrador.
2. Vaya al directorio de requisitos previos en Resource Monitoring Tool de Tableau. Por defecto, el directorio se encuentra en esta ruta: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Ejecute el comando siguiente:
    
    `.\tunePostgres.psl`
    
    Debería ver un mensaje que indique que el archivo de configuración se ha actualizado. También indicará que se requiere un reinicio del servicio PostgreSQL para que los cambios surtan efecto. Las actualizaciones del archivo de configuración no requieren que el servidor quede inactivo durante un tiempo.
4. Reinicie la base de datos PostgreSQL. Puede hacerlo durante las horas fuera del horario laboral cuando el Resource Monitoring Tool no está en uso.