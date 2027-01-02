---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3757b9cfeaa4334105d9be0a80e7dd2196ebe20f127f0c27d1e2ea1aea1e0304
title: Parar de atualizar dados por meio do cliente Windows
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21336c9d479b62836ac6637dd42b3fa717a373e386aacb0ecbb98acaf31bdb3d
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Parar de atualizar dados por meio do cliente Windows

Este tópico descreve como um proprietário de fonte de dados pode parar de atualizar dados por meio do cliente Windows do Tableau Bridge ao executar agendas do Bridge.

## Remover uma fonte de dados

Uma maneira de impedir um cliente de atualizar uma fonte de dados que usa a agenda do Bridge (herdado) é remover a fonte de dados do cliente.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. Passe o cursor sobre a fonte de dados e clique no ícone de Remover ao lado do nome da fonte de dados.

## Parar de usar o Bridge temporária ou permanentemente

- Para parar de usar um cliente e suspender temporariamente as atualizações das fontes de dados gerenciadas por ele, abra o cliente na bandeja do sistema e, no menu Configurações no canto superior direito, selecione Sair.
    
    Ao sair, a fontes de dados e as suas configurações de conexão permanecem intactas.
- Para interromper um cliente e remover permanentemente as fontes de dados que ele vincula ao Tableau Cloud, clique com o botão direito do mouse no ícone do Bridge na bandeja do sistema e selecione Desvincular.
    
    ![Retire o link para remover todas as informações de dados e interromper o envio de atualizações ao Tableau Cloud](/tableau/current/pt-br/online/pt-br/Img/to_sync_unlink.png)
    
    Desvincular um cliente também remove todas as informações de conexão do cliente, inclusive as credenciais de banco de dados armazenadas, além das credenciais de conta do Tableau Cloud.

### Efeitos de saída e desvinculação

Se sair do cliente e a próxima atualização ocorrer enquanto ele estiver temporariamente parado, o proprietário da fonte de dados verá um alerta no Tableau Cloud e receberá uma notificação por e-mail.

Se desvincular um cliente, recomendamos excluir as agendas do Bridge (herdado) que ele executa. Para obter mais informações, consulte [Excluir a agenda do Bridge (herdado) após desvincular um cliente](#Delete),abaixo.

### Excluir a agenda do Bridge (herdado) após desvincular um cliente

Ao desvincular o cliente, você também deve excluir as agendas de atualização do Bridge (herdado) que ele executa. Se uma agenda não for excluída, a atualização tentará ser executada conforme o programado. Em casos assim, você poderá receber notificações de falha de atualização.

1. Entre no Tableau Cloud e acesse a fonte de dados.
2. Na página da fonte de dados, clique na guia **Atualizações de extrações**.
3. Marque a caixa de seleção ao lado da agenda e selecione Ações > Excluir.

## Remover permanentemente um cliente de um site.

Você pode remover permanentemente um cliente de um site, o que tornará o cliente não mais visível ao configurar uma agenda do Bridge (herdado).

1. Entre no Tableau Cloud e acesse a página Configurações de conta.
2. Em Clientes conectados, clique em Excluir próximo ao cliente que deseja remover permanentemente do site.