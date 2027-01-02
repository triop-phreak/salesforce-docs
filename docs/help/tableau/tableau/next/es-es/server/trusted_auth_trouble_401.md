---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a44e1d13ea40d876fefa483a978206ebbe8fc658b16c539a7f1ed46af75cbd90
title: "HTTP 401: no autorizado"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1643c24091a90d78eeacef20211427b6b4bcd7015fc7785a57086cff68b91f8
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 401: no autorizado

Si recibe un **Error 401: No autorizado**, podría deberse a una de las siguientes razones: 

- Es posible que haya configurado Tableau Server para usar Active Directory con SSPI. Si su servidor Web utiliza SSPI, no es necesario que configure la autenticación confiable. Puede incrustar vistas y los usuarios tendrán acceso a ellas siempre que sean usuarios de Tableau Server con licencia y miembros de su Active Directory. Para obtener más información, consulte [tsm authentication sspi <comandos>](https://help.tableau.com/v0.0/server/es-es/cli_authentication_tsm.htm#TSMSspi).
    
    **Nota:** SSPI solo se puede configurar en Tableau Server para Windows.
- Si aparece el **Error 302: error de redirección** una vez que haya implementado la versión de Tableau Server, es posible que el código de autenticación de confianza que haya escrito para crear la URL para el cliente no se haya actualizado para representar el formato URL la autenticación en dos partes. Para obtener más información, consulte [Recibir un vale de Tableau Server](https://help.tableau.com/v0.0/server/es-es/trusted_auth_webrequ.htm).