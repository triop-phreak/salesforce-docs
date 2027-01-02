---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c155cba145fd2108e4bc3bc412b96a5821bf0cc9fa3ffc4f11925fb2d203088
title: Tentativa de resgatar o ticket do endereço IP incorreto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc7ec116c0cafec161c1796b4f6712a2e73f83e90e10db5c799bf72a4930ab25
description: Resolve ticket redemption issues from the wrong IP address.
---
[Pular para o conteúdo principal](#main-content)

# Tentativa de resgatar o ticket do endereço IP incorreto

Ao configurar o Tableau Server para autenticação confiável, você pode encontrar problemas para resgatar o tíquete.

Esse problema pode ocorrer quando o Tableau Server é configurado para impor a correspondência de endereço IP do cliente. Como o endereço IP do navegador da Web do cliente não é considerado por padrão ao resgatar o tíquete, certifique-se de que o endereço IP do navegador da Web do cliente enviado na solicitação POST ao Tableau Server é o mesmo, quando o navegador tenta recuperar a exibição incorporada.

Por exemplo, no diagrama Autenticação confiável, se a [solicitação POST na etapa 3](https://help.tableau.com/current/server-linux/pt-br/trusted_auth.htm) enviar o parâmetro `client_ip=74.125.19.147`, a [solicitação GET na etapa 5](https://help.tableau.com/current/server-linux/pt-br/trusted_auth.htm) deverá vir do mesmo endereço IP.

Para obter mais informações, consulte [Opcional: Configurar a correspondência de IP do cliente](https://help.tableau.com/current/server-linux/pt-br/trusted_auth_optional.htm) para saber como configurar o Tableau Server de modo que ele adote a correspondência do endereço IP do cliente.