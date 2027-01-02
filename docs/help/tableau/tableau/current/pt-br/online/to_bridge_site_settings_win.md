---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 580b0891e5cba63b8db4d7a00821e5055d88ef6681c5ca1ad33de01bfe4f4565
title: Alterar o serviço de cliente Windows
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db1566a2e951bd3338a9e4485327b2424b43352a11e847896c97f1f20d43aa33
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Alterar o serviço de cliente Windows

Para que um cliente seja incluído em um pool, ele deve ser executado como um serviço Windows (modo Serviço). Por padrão, um cliente está definido para ser executado como um serviço Windows para que ele possa fazer balanceamento de carga de consultas em tempo real e atualizações em segundo plano sem exigir que um usuário dedicado esteja conectado à máquina. Para um cliente ser executado como um serviço Windows, a conta de usuário do Windows que executa o cliente deve ser um membro do grupo de administradores locais na máquina.

**Observação:**se você é proprietário de uma fonte de dados e gerencia sozinho o cliente, seu cliente não será incluído no pool. No entanto, se você quiser que o cronograma do Bridge (herdado) seja executado em segundo plano mesmo se você não estiver conectado à sua máquina, seu cliente deverá estar executando como um serviço (modo Serviço).

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. No menu suspenso de Modo, selecione Serviço. Uma janela de logon é exibida.
    
    ![Executar o Tableau Bridge continuamente como um serviço Windows.](/tableau/current/pt-br/online/pt-br/Img/to_sync_run_as_service.png)
3. Insira suas credenciais de administrador local.
    
    Na lista de serviços do Windows, o Bridge aparece como Serviço do Tableau Bridge. Isso será exibido no console do Windows Services ou na guia Serviços do Gerenciador de Tarefas.

### Reinicialização do cliente Windows

A maneira de reinicialização do cliente dependerá do modo de execução, Aplicativo ou Serviço.

- Para o modo Aplicativo: no menu do cliente, selecione Sair.
- Para o modo Serviço: no menu suspenso Modo, selecione Aplicativo; no menu do cliente, selecione Sair. Na caixa de diálogo, selecione a caixa de seleção Sair do cliente e parar as atividades e clique em Fechar.
- ![Uma caixa de diálogo com um aviso de que fechar o cliente do Tableau Bridge vai interromper as operações de consulta ativa e atualização agendada.](/tableau/current/pt-br/online/pt-br/Img/bridge_exit_service.png)

### Desvinculação do cliente Windows

Clique com o botão direito do mouse no ícone do Bridge na bandeja de Sistema Windows e selecione Desvincular.

![Um menu mostra opções para Ajuda, Desvincular e Sair.](/tableau/current/pt-br/online/pt-br/Img/to_sync_unlink.png)

Para obter mais informações sobre a opção Desvincular, consulte [Interromper a atualização de dados pelo Bridge](https://help.tableau.com/current/online/pt-br/to_sync_signout_unlink.htm#unlink-effects).

### Executar o Bridge como um serviço Windows

Para impedir que o cliente seja executado como um serviço, mude o modo.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. No menu suspenso de Modo, selecione Aplicativo.
    
    ![Execute o Tableau Bridge como um aplicativo em vez de um serviço.](/tableau/current/pt-br/online/pt-br/Img/to_sync_revert_to_application.png)

Quando o cliente está sendo executado no modo Aplicativo, consultas em tempo real e atualizações programadas só podem ser executadas quando o usuário estiver conectado na conta de usuário do Windows na máquina de onde o cliente está sendo executado.

### Trocar o site ao qual o cliente está associado

Quando quiser usar um cliente mantenha atualizadas o conteúdo personalizado em um site diferente do Tableau Cloud, você pode desvincular o cliente atual e autenticar o novo site no cliente.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. No menu suspenso, selecione Desvincular.
    
    ![Retire o link para remover todas as informações de dados e interromper o envio de atualizações ao Tableau Cloud](/tableau/current/pt-br/online/pt-br/Img/to_sync_unlink.png)  
    
    Essa ação remove a lista de fontes de dados que usam agendas do Bridge (herdado) e informações de conexão do cliente.
3. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
4. Quando solicitado, faça logon no novo site com as credenciais de administrador do seu site.
5. Faça um ou ambos procedimentos a seguir para configurar o cliente:
    
    - Se esse cliente atualizar as fontes de dados associadas a um cliente específico, peça aos proprietários das fontes de dados para reconfigurar suas fontes de dados e atualizar as agendas.
    - Se você quiser que esse cliente coordene conexões em tempo real ou extraia conexões que usam agendas do Online, certifique-se de que o novo cliente faça parte do pool. Para obter mais informações, consulte [Configurar os pools](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm)

Quando você desvincula um cliente, também pode precisar remover as agendas do Bridge (herdado) para as fontes de dados que o cliente estava atualizando. As outras fontes de dados continuam a ter tarefas de atualização de dados realizadas por outros clientes cadastrados no pool.

Para obter mais informações, consulte [Interromper a atualização de dados pelo Bridge](https://help.tableau.com/current/online/pt-br/to_sync_signout_unlink.htm#unlink-effects).