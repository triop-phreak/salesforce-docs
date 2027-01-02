---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0501147dbfb15628f1a8a5c7147061cf15c9086637f725599f6db12eee4d4282
title: Acceder a los sitios directamente desde clientes conectados
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22a56a97b0b67b947e5a8b19705a406a3e75ce3b6edaeac1e4e63e4a473d3a09
description: Manage direct access to sites from connected Tableau clients.
---
[Saltar al contenido principal](#main-content)

# Acceder a los sitios desde clientes conectados

De forma predeterminada, Tableau Server permite a los usuarios acceder a un sitio directamente desde un _cliente_ de Tableau. Este acceso está permitido una vez que el usuario ha proporcionado las credenciales la primera vez que inicia sesión desde el cliente. En este caso, un cliente se trata de un servicio o aplicación de Tableau que puede intercambiar información con Tableau Server. Como ejemplos de clientes de Tableau podemos encontrar Tableau Desktop, Tableau Prep Builder y Tableau Mobile.

Tableau Server establece un _cliente conectado_ creando un token de actualización seguro que identifica, de forma exclusiva, a un usuario cuando inicia sesión desde el cliente.