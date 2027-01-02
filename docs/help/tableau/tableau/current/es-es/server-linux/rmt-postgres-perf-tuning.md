---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 353d8c601da58f82bdc05bc62fe8545e1a51e7c62617681ba4ce92fa879a0cb2
title: "Cambios de hardware en el servidor de RMT: ajustar la base de datos PostgreSQL"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a847a856d655d1d7de7b25f08f142863e37ff22af2804cc639f230775e88a779
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Cambios de hardware en el servidor de RMT: ajustar la base de datos PostgreSQL

A veces es posible que necesite actualizar o cambiar el hardware en el equipo en el que tiene instalado el servidor de RMT. Cada vez que realice cambios de hardware, específicamente en la memoria y la CPU, es conveniente ajustar la base de datos PostgreSQL subyacente que se instala con el servidor de RMT.

Al instalar el servidor de RMT, el programa de instalación configura la base de datos PostgreSQL para optimizar el uso del hardware disponible en el equipo. Las optimizaciones de ejemplo incluyen la administración del búfer y el tamaño de la memoria caché. Al cambiar el hardware del equipo, el rendimiento puede verse afectado.

Siga estos pasos para asegurarse de que la configuración se actualiza para reflejar el cambio en el hardware:

1. Conéctese al servidor de RMT como usuario con acceso sudo completo.
2. Vaya al directorio principal y ejecute el siguiente comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Debería ver un mensaje que indique que el archivo de configuración se ha actualizado. También indicará que se requiere un reinicio del servicio PostgreSQL para que los cambios surtan efecto. Las actualizaciones del archivo de configuración no requieren que el servidor quede inactivo durante un tiempo.
3. Reinicie la base de datos PostgreSQL. Puede hacerlo durante las horas fuera del horario laboral cuando el Resource Monitoring Tool no está en uso.