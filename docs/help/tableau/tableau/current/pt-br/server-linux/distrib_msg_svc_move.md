---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e11cac33255c5420afdf26ccc62783a8a4cc28416081d9bcaf511789558ea7b4
title: Mover o processo de serviço de mensagens
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/distrib_msg_svc_move.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/distrib_msg_svc_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cb123632c9de695244b58955d45c816ec37066677fe72929e3fdaf0a115fb3a
description: Move the Messaging Service process between Tableau Server nodes.
---
[Pular para o conteúdo principal](#main-content)

# Mover o processo de serviço de mensagens

Este artigo presume que você tenha instalado o Tableau Server em um nó inicial e em pelo menos um nó adicional. Para obter mais informações sobre como adicionar nós ao Tableau Server, consulte [Instalar e configurar nós adicionais](https://help.tableau.com/current/server-linux/pt-br/install_additional_nodes.htm).

Não é possível remover uma instância do Serviço de mensagens, se a mesma for a única instância no servidor. Não é possível o executar Tableau Server sem uma instância do Serviço de mensagens. Isso significa que se precisar mover o armazenamento de arquivos ou se for excluir o nó do servidor que hospeda o Serviço de mensagens , é necessário mover o serviço para outro nó antes.

Mover o Serviço de mensagens é um processo simples de três etapas:

- Remova a instância original do Serviço de mensagens.
- Adicione uma nova instância do Serviço de mensagens.
- Aplique as alterações pendentes.

### Como mover do Serviço de mensagens

1. No TSM, na guia Status, verifique se todos os processos estão ativos.
2. Clique na guia Configuração.
3. Para o nó em que você está removendo o Serviço de mensagens, desmarque a caixa Serviço de mensagens.
    
    Isso ativará o botão Alterações Pendentes, mas em Alterações pendentes, um erro informará que o Serviço de mensagens (activemqserver) não está em um nó. Até que seja adicionado a outro nó, você não poderá aplicar as alterações pendentes.
4. Para o nó em que você está adicionando o Serviço de mensagens, selecione a caixa Serviço de mensagens.
5. Clique em Alterações pendentes na parte superior da página.
6. Clique em Aplicar alterações e reiniciar e Confirmar para confirmar uma reinicialização do Tableau Server.

### Como mover do Serviço de mensagens

1. No nó inicial, abra uma sessão do terminal.
2. Encontre a ID dos nós que você está alterando:
    
    `tsm topology list-nodes -v`
3. Remover o Serviço de mensagens de um nó:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 0
4. Adicione o Serviço de mensagens a outro nó:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 1
5. Aplique as alterações na configuração:
    
    `tsm pending-changes apply`
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).