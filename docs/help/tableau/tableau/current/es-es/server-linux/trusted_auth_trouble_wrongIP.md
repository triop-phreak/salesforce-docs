---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a51c2e41df8382002e0747b7aac4aa7f69b9adb47310d6e9b6c2801ecc5d55dc
title: Intento de canjear el vale desde una dirección IP incorrecta
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e512a9ce5e011b7a6440262345cb8975b3f092c242a8b24baf68fe79ba021e0
description: Resolve ticket redemption issues from the wrong IP address.
---
[Saltar al contenido principal](#main-content)

# Intento de canjear el vale desde una dirección IP incorrecta

Cuando haya configurado Tableau Server para una autenticación de confianza, es posible que tenga problemas para canjear el vale.

Este problema puede ocurrir cuando Tableau Server está configurado para hacer cumplir la coincidencia de direcciones IP del cliente. Ya que la dirección IP del navegador web del cliente no se tiene en cuenta de forma predeterminada al canjear el vale, asegúrese de que la dirección IP del navegador web del cliente que se envía en la solicitud POST a Tableau Server es la misma cuando el navegador intenta recuperar la vista incrustada.

Por ejemplo, en el diagrama de autenticación confiable, si la [solicitud POST del paso 3](https://help.tableau.com/current/server-linux/es-es/trusted_auth.htm) envía el parámetro `client_ip=74.125.19.147`, la [solicitud GET del paso 5](https://help.tableau.com/current/server-linux/es-es/trusted_auth.htm) debe venir de la misma dirección IP.

Para obtener más información, consulte [Opcional: Configurar coincidencia de IP de cliente](https://help.tableau.com/current/server-linux/es-es/trusted_auth_optional.htm) si desea aprender cómo configurar Tableau Server para ejecutar la coincidencia de dirección IP de cliente.