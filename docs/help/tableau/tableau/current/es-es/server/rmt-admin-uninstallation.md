---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71fe0cf29500f70fb569f2032f8221c2c4032f1de0c36724b6ee39d6e9a615d8
title: Desinstalación de Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ac95640a77cc5d2000bfcf932a5d7b1ae2784655a28698afdaa9dce8120140f
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Desinstalación de Resource Monitoring Tool

Los instaladores de Resource Monitoring Tool incluyen desinstaladores. Si utiliza Windows, debería poder ejecutarlos desde **Agregar o quitar programas**.

**Nota:** Si tiene problemas al intentar desinstalar el Resource Monitoring Tool, consulte [Solucionar los errores al desinstalar RMT](https://help.tableau.com/current/server/es-es/rmt-troubleshoot-uninstall.htm).

Siga estos pasos para desinstalar Resource Monitoring Tool.

1. Para asegurarse de conseguir una desinstalación limpia, elimine todos los siguientes programas:
    
    Programas instalados en el servidor de RMT:
    
    - Resource Monitoring Tool de Tableau
    - Configuración de Erlang en Resource Monitoring Tool de Tableau
    - Configuración de PostgreSQL en Resource Monitoring Tool de Tableau
    - Requisitos previos de Resource Monitoring Tool de Tableau
    - Configuración de requisitos previos de Resource Monitoring Tool de Tableau
    - Configuración de RabbitMQ en Resource Monitoring Tool de Tableau
    
    En el equipo agente, desinstale el agente de Resource Monitoring Tool de Tableau.
2. Después de desinstalar todos los programas indicados anteriormente, elimine el directorio de Resource Monitoring Tool de Tableau en el servidor de RMT y en el equipo agente. La ubicación predeterminada del directorio de datos es `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Nota:** Si no elimina el directorio de Resource Monitoring Tool de Tableau, se conserva cierta información, como el nombre de usuario y las contraseñas o los ajustes de la configuración, y se pueden volver a utilizar si desea volver a instalar Resource Monitoring Tool en el futuro.

## ¿Quién puede hacer esto?

Para desinstalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.