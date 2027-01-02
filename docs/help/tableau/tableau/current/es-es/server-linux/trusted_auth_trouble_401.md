---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5dfe0ea69eda7f1130f008d7d2570622c76175afb8d2afa21cf717a24cefe3e1
title: "HTTP 401: no autorizado"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4543f16a7e2b72b3521e770f920c0832a27b807c6d120cedd21fc8de9d969f40
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 401: no autorizado

Si recibe un **Error 401: No autorizado**, podría deberse a una de las siguientes razones: 

- Es posible que haya configurado Tableau Server para usar Active Directory con SSPI. Si su servidor Web utiliza SSPI, no es necesario que configure la autenticación confiable. Puede incrustar vistas y los usuarios tendrán acceso a ellas siempre que sean usuarios de Tableau Server con licencia y miembros de su Active Directory. Para obtener más información, consulte [tsm authentication sspi <comandos>](https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#TSMSspi).
    
    **Nota:** SSPI solo se puede configurar en Tableau Server para Windows.
- Si aparece el **Error 302: error de redirección** una vez que haya implementado la versión de Tableau Server, es posible que el código de autenticación de confianza que haya escrito para crear la URL para el cliente no se haya actualizado para representar el formato URL la autenticación en dos partes. Para obtener más información, consulte [Recibir un vale de Tableau Server](https://help.tableau.com/current/server-linux/es-es/trusted_auth_webrequ.htm).