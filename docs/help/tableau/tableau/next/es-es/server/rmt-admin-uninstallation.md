---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8498477ac9c09715d676481197615df9d36aff477b9396db8f718c7b251ba3bc
title: Desinstalación de Resource Monitoring Tool
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 872b1d105ec43e9e138a6f55b98a421e9046702da2169920cadd1982ae234541
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Desinstalación de Resource Monitoring Tool

Los instaladores de Resource Monitoring Tool incluyen desinstaladores. Si utiliza Windows, debería poder ejecutarlos desde **Agregar o quitar programas**.

**Nota:** Si tiene problemas al intentar desinstalar el Resource Monitoring Tool, consulte [Solucionar los errores al desinstalar RMT](https://help.tableau.com/v0.0/server/es-es/rmt-troubleshoot-uninstall.htm).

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