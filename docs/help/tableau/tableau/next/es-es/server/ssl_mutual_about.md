---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6eb469ea57014013b484c0c68d4c235ce5a4d9f36514fc53c2f314e23e4e298e
title: Cómo funciona la autenticación SSL mutua
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/ssl_mutual_about.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2274f46b970b809c9cd089e2bc19d5e40b5a3cc2f9b6ba2518ca5952cdd8ac29
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cómo funciona la autenticación SSL mutua

La autenticación SSL mutua (o bidireccional) ofrece al mismo tiempo un flujo de datos cifrado, autenticación mutua en el servidor y en el cliente, y la comodidad de un acceso directo. Para usar la SSL mutua con Tableau Server, necesita lo siguiente:

- SSL externa configurada en Tableau Server.
- Un certificado SSL para Tableau Server emitido por una autoridad de certificación (CA) de confianza. El archivo es una concatenación de archivos de certificado de CA. Una "CA" es una _entidad de certificación_ que emite certificados a los equipos cliente que se conectarán a Tableau Server. La acción de cargar el archivo de certificado de CA establece una confianza, lo cual permite que Tableau Server autentique los certificados individuales que presentan los equipos cliente.
- Un certificado en cada cliente que vaya a conectarse a Tableau Server.
- Un Tableau Server configurado para usar SSL mutua.

Tableau Server y el cliente verifican que el otro tenga un certificado válido, y Tableau Server autentica al usuario, basándose en el nombre de usuario que se encuentra en el certificado del cliente.

En la siguiente imagen se muestra en mayor detalle la secuencia de eventos que se produce con la SSL mutua.

![Un diagrama que muestra el proceso de comunicación entre un usuario de Tableau Server y Tableau Server.](/tableau/next/es-es/server/es-es/Img/ssl_mutual02.png)

1. El usuario va a Tableau Server.
2. Tableau Server envía su certificado SSL al equipo cliente.
3. El equipo cliente verifica el certificado de Tableau Server.
4. El equipo cliente envía su certificado a Tableau Server.
5. Tableau Server verifica el certificado del cliente.
6. Tableau Server consulta el nombre de usuario presente en el certificado de cliente para autenticar al usuario.