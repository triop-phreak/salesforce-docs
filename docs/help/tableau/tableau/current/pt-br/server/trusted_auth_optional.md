---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8f7b946831098321d677a37fa41c7e0fdf59f0635082f5fc75658a9d4f24440
title: "Opcional: Configurar a correspondência de IP do cliente"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server/pt-br/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c03a6b99ab0d318d839903f1b978442e63633579c0114d94dfb4686bd4e7ff7
description: Configure client IP matching for trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Opcional: Configurar a correspondência de IP do cliente

Por padrão, o Tableau Server não considera o endereço IP do navegador da Web do cliente quando ele cria ou resgata tickets. Para mudar isso, é necessário fazer duas coisas: especificar um endereço IP usando o parâmetro `client_ip` na solicitação POST que obtém o ticket e seguir as etapas abaixo para configurar o Tableau Server para impor a correspondência de endereço IP do cliente.

1. Abra o TSM CLI e insira os seguintes comandos:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Em seguida, digite o seguinte comando:
    
    tsm pending-changes apply 
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).