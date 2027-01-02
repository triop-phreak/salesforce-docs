---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6315579931f781a3049579e45eec0418a2c51129acd1bfda7f01cd1ec0e471c1
title: "Opcional: Configurar a correspondência de IP do cliente"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fadcc569cb4ef7dd1890f94828d92f4892c2f47e32996eab08977014aaa66ce
description: Configure client IP matching for trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Opcional: Configurar a correspondência de IP do cliente

Por padrão, o Tableau Server não considera o endereço IP do navegador da Web do cliente quando ele cria ou resgata tickets. Para mudar isso, é necessário fazer duas coisas: especificar um endereço IP usando o parâmetro `client_ip` na solicitação POST que obtém o ticket e seguir as etapas abaixo para configurar o Tableau Server para impor a correspondência de endereço IP do cliente.

1. Abra o TSM CLI e insira os seguintes comandos:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Em seguida, digite o seguinte comando:
    
    tsm pending-changes apply 
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).