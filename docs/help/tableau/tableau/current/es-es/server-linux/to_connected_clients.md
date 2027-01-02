---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50c908bb0b1546380f90e00860dd6d221a6b61a6a9832cc537e40e55ee32d81a
title: Acceder a los sitios directamente desde clientes conectados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22a56a97b0b67b947e5a8b19705a406a3e75ce3b6edaeac1e4e63e4a473d3a09
description: Manage direct access to sites from connected Tableau clients.
---
[Saltar al contenido principal](#main-content)

# Acceder a los sitios desde clientes conectados

De forma predeterminada, Tableau Server permite a los usuarios acceder a un sitio directamente desde un _cliente_ de Tableau. Este acceso está permitido una vez que el usuario ha proporcionado las credenciales la primera vez que inicia sesión desde el cliente. En este caso, un cliente se trata de un servicio o aplicación de Tableau que puede intercambiar información con Tableau Server. Como ejemplos de clientes de Tableau podemos encontrar Tableau Desktop, Tableau Prep Builder y Tableau Mobile.

Tableau Server establece un _cliente conectado_ creando un token de actualización seguro que identifica, de forma exclusiva, a un usuario cuando inicia sesión desde el cliente.