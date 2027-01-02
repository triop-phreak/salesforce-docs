---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5297bf56d1913fbb577c433cd12e37f023edcb95ee9e2adeecde35ba074e5f9e
title: Intento de canjear el vale desde una dirección IP incorrecta
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d285fb7b45e0ff305b67f6382eae015459e7553763c6150eeacb51f959f84e4
description: Resolve ticket redemption issues from the wrong IP address.
---
[Saltar al contenido principal](#main-content)

# Intento de canjear el vale desde una dirección IP incorrecta

Cuando haya configurado Tableau Server para una autenticación de confianza, es posible que tenga problemas para canjear el vale.

Este problema puede ocurrir cuando Tableau Server está configurado para hacer cumplir la coincidencia de direcciones IP del cliente. Ya que la dirección IP del navegador web del cliente no se tiene en cuenta de forma predeterminada al canjear el vale, asegúrese de que la dirección IP del navegador web del cliente que se envía en la solicitud POST a Tableau Server es la misma cuando el navegador intenta recuperar la vista incrustada.

Por ejemplo, en el diagrama de autenticación confiable, si la [solicitud POST del paso 3](https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth.htm) envía el parámetro `client_ip=74.125.19.147`, la [solicitud GET del paso 5](https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth.htm) debe venir de la misma dirección IP.

Para obtener más información, consulte [Opcional: Configurar coincidencia de IP de cliente](https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_optional.htm) si desea aprender cómo configurar Tableau Server para ejecutar la coincidencia de dirección IP de cliente.