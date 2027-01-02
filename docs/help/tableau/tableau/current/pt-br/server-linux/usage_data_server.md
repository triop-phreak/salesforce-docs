---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbef79d80a8f71d7ef37d9830eaad42f63aab565867748c85ec0a28bb543920a
title: Dados de uso do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b010e899dae7826c07928d4d2d1c73f111128909894b8617e0b5c77332c921b7
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Pular para o conteúdo principal](#main-content)

# Dados de uso do servidor

O administrador do Tableau Server pode controlar se os dados de uso do Tableau Server são enviados para o Tableau. Por padrão, essa opção está habilitada e pode ser desabilitada na instalação inicial, ou após instalar o Tableau Server, usando a interface de usuário da Web ou a linha de comando do TSM. Para obter detalhes sobre esses dados de uso, consulte [Dados de uso do produto Tableau](http://tableau.com/derived-data).

Além dos dados de uso do produto, os produtos Tableau enviam dados básicos do produto para o Tableau. Esses dados são enviados se você desativou ou não o envio de dados de uso do produto. Você pode desativar o envio de Dados básicos do produto separadamente. Para obter detalhes, consulte [Dados básicos do produto](https://help.tableau.com/current/server-linux/pt-br/usage_data_basic_product_data.htm).

## Desabilitar o compartilhamento de dados de uso

Você pode desabilitar o compartilhamento de dados de uso ao instalar o Tableau Server ou a qualquer momento após a instalação.

### Desabilitar o compartilhamento de dados de uso na instalação

Para desabilitar o compartilhamento de dados de uso com o Tableau quando você estiver instalando o Tableau Server, desmarque a opção durante a configuração inicial do servidor. Para obter detalhes, consulte [Dados de uso do produto](https://help.tableau.com/current/server-linux/pt-br/config_general.htm#product_data).

### Desabilitar o compartilhamento de dados de uso após a instalação

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850. Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
2. Clique na guia Manutenção.
3. Em Outras tarefas de manutenção, em Dados de uso do servidor, desmarque Enviar dados de uso para melhorar os recursos do Tableau:
    
    ![Mensagem de Dados de uso de produtos solicitando permissão para coletar informações sobre o uso do seu recurso.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-server-usage.png)
4. Ao terminar, clique em Alterações pendentes, em seguida clique em Aplicar alterações e reiniciar..

Se você não desejar compartilhar dados de uso do produto, desabilite a opção utilizando este comando de configuração tsm:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Outros artigos nesta seção