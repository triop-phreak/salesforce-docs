---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f715fdd00a113fd9622fd32b60caafee8957b758583c6c592603af76b483ba53
title: Solucionar problemas de interrupciones del servicio del servidor de RMT
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e23e4fa2be24b14b310af6cd97e34d8288afa1332250074605a408372405a05
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de interrupciones del servicio del servidor de RMT

Es posible que experimente interrupciones en el servicio debido a que el servidor de RMT se detiene periódicamente. Esto es muy probable porque Resource Monitoring Tool se ha configurado con cuentas de servicio que no se ajustan a sus directivas internas de TI. Muchos departamentos de TI emplean herramientas de automatización que revocarán los privilegios de las cuentas que se consideren no conformes con sus estándares y que sean la causa de las interrupciones del servicio.

**Solución temporal:** Reinicie el servidor de RMT ejecutando `rmtadmin start -master`.

**Solucion de largo plazo:** Puede configurar el Resource Monitoring Tool para ejecutarse con una cuenta que cumpla con sus directivas de gobierno interno (recomendado) o, alternativamente, trabaje con su departamento de TI para obtener una excepción de la directiva.

## ¿Quién puede hacer esto?

Necesita ser un administrador en el equipo y ser un administrador de Resource Monitoring Tool para realizar cambios en la configuración y en la base de datos.