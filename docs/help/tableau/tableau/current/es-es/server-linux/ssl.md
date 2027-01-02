---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe27f20c5d0e0cd1b9ed90941861f57a34f26f37f352dd59df4fe18c554d05a8
title: SSL (capa de sockets seguros)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b86e6baa90958906f0a4adfa069cd62213ae21dd00900c737e8b79262a8d3b9
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Saltar al contenido principal](#main-content)

# SSL (capa de sockets seguros)

En estas páginas utilizamos el término “SSL” para referirnos en términos generales a la tecnología de seguridad que establece un enlace cifrado entre los servidores web y los clientes.Esto incluye TLS (seguridad de la capa de transporte), el sucesor de SSL y la tecnología que utiliza Tableau Server.Para usar SSL, debe instalar un certificado SSL en Tableau Server.

**Importante:** A partir de la versión 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) y junio de 2025 (Tableau Cloud), Tableau utiliza OpenSSL 3.4.x y seguridad de nivel 2.La seguridad de nivel 2 requiere claves de 2048 bits o más.Las claves de seguridad de nivel 1 existentes dejarán de funcionar y deberá generar e implementar un nuevo par de claves.Si ha estado generando claves de al menos 2048 bits de longitud como se recomienda, no es necesaria ninguna acción.Para obtener más información, consulte [Generar una clave](https://help.tableau.com/current/server-linux/es-es/ssl_cert_create.htm#generate-key).

Puede configurar Tableau Server para que use SSL de las siguientes formas:

- Usar SSL para el tráfico HTTP externo de los clientes (Tableau Desktop, navegadores web, API y tabcmd.exe) a Tableau Server.
- Usar SSL mutuo (bidireccional) entre los clientes (Tableau Desktop, navegadores web, API y tabcmd.exe) y Tableau Server.Si usa la autenticación SSL mutua, cada cliente también necesita un certificado.
- Usar SSL para el tráfico HTTP entre los componentes del servidor interno y el repositorio.Esto se puede configurar como obligatorio para todas las conexiones, opcional para las conexiones de usuario o desactivado para todas las conexiones (no recomendado).
- Use SSL para la comunicación entre los componentes y servicios internos del servidor.Esta capacidad se ha añadido en la versión 2026.3.0.

**Nota:** Tableau Server utiliza SSL para la autenticación de usuarios.No se utiliza SSL para gestionar los permisos y las autorizaciones del contenido (fuentes de datos y libros de trabajo) alojado en Tableau Server.

## Otros artículos de esta sección