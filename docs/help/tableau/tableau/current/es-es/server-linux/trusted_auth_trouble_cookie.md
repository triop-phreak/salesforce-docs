---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3054e7eb7fe4663995b18288f6c966bd5fc4a4b991ea4eb5f119ac25cf16dc03
title: Error de cookie de terceros
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5d4695778e59fb8f381fe4f69aac7b2c5494df6e56e09c00c8a405f29a162c3
description: Resolve third-party and first-party cookie restriction errors.
---
[Saltar al contenido principal](#main-content)

# Error de restricción de cookies

Cuando un usuario inicia sesión en Tableau Server, una cookie de sesión se almacena en su navegador local. La cookie almacenada es el método mediante el cual Tableau Server afirma que el usuario está autenticado y puede acceder al servidor. Dado que la cookie se define con el mismo dominio o subdominio de la barra de dirección del navegador, se le considera una cookie de origen. Si el navegador del usuario está configurado para bloquear las cookies de origen, el usuario no podrá iniciar sesión en Tableau Server.

Cuando el usuario inicia sesión en Tableau Server a través de una vista incrustada o en un entorno que tiene configurada la autenticación confiable, sucede lo mismo: se almacena una cookie. Sin embargo, en este caso, el navegador trata la cookie como una cookie de terceros. Esto se debe a que la cookie se define con un dominio diferente al que se muestra en la barra de dirección del navegador. Si el navegador web del usuario está configurado para bloquear las cookies de terceros, la autenticación en Tableau Server fallará. Para evitar que esto suceda, los navegadores web se deben configurar para admitir las cookies de terceros.