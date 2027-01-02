---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e39bddddac0246f6a6d0b81f09d4ed25aababf56573dd5e0583ce59a73dc2fa
title: Solucionar los errores de los certificados SSL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a151a03a15ec066fc1a323c490af4b1404486274dbe8db6b02fbe0e5c07ed4b8
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Solucionar los errores de los certificados SSL

Cuando intenta añadir una miniatura de certificado SSL personalizado a la configuración del servidor de RMT y selecciona **Probar configuración del servidor**, aparece el siguiente error:

_El certificado no incluye la clave privada accesible._

Esto se debe a que Resource Monitoring Tool no puede acceder a la clave privada porque la clave no es exportable en texto plano. Para resolver el problema, haga lo siguiente:

1. Compruebe que tiene la clave privada usando el **Administrador de certificados de Windows**.
2. Después de recibir el certificado utilizando certreq.exe, ejecute el siguiente comando desde la carpeta en la que está guardado el certificado:
    
    `certreq -accept <name of certificate file>`

Esto debería resolver el problema y permitirle añadir una miniatura del certificado SSL personalizado para usarla con su Resource Monitoring Tool.

## ¿Quién puede hacer esto?

Necesita ser un administrador en el equipo y ser un administrador de Resource Monitoring Tool para resolver los problemas de las consultas WMI.