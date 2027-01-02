---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84a284626e2b484c26b45cf3af00f1b0baa1bf0f2588a879055085d27d3cd690
title: "Etapa 2: Configurações de fluxo para o Tableau Server"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_configure_server_site_settings.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_configure_server_site_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92d3ce7a2919460d5c4d79cb8e5e9996ce00b322200d65f1b90401294ad2058d
description: Configure flow publishing, scheduling, and notification settings on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Etapa 2: Configurações de fluxo para o Tableau Server

Este tópico descreve as diversas configurações de fluxo que podem ser definidas para o Tableau Server. Para obter mais informações sobre as diferentes configurações necessárias para ativar a autoria da web para fluxos, consulte [Criar e interagir com fluxos na Web](https://help.tableau.com/current/server-linux/pt-br/web_author_flows.htm).

## Configurações de publicação, agendamento e credencial

Ao ativar o Tableau Prep Conductor usando a chave do produto de Gerenciamento de dados, ele será habilitado para toda a instalação do Tableau Server. Você pode posteriormente modificar e personalizar a configuração dos sites.

Use as instruções a seguir para definir as configurações relacionadas aos fluxos para todos os sites ou sites individuais:

Use as instruções a seguir para entrar nas páginas de administração do Tableau Server:

- Windows: [Páginas de administração do Tableau Server](https://help.tableau.com/current/server/pt-br/sign_in_server_admin.htm).
- Linux: Páginas de administração do Tableau Server.

**Configurar se o fluxo de publicação e agendamento deve ser permitido para um site:**

1. **Permitir que os usuários publiquem e agendem fluxos:** por padrão, ao habilitar o Tableau Prep Conductor, essa configuração também é habilitada. Se você tiver vários sites, poderá desativar seletivamente o Tableau Prep para o servidor de sites individuais. Se você desabilitar essa configuração para um site que permitia fluxos, consulte [Consequência de desabilitar o Tableau Prep Conductor](#Implicat) para obter mais informações.
    
    Na página **Geral**, em **Configurações**, vá para a seção **Tableau Prep Conductor** e desmarque a caixa de seleção **Permitir que usuários agendem e monitorem os fluxos**.
2. **Permitir que os usuários vinculem execuções de fluxo usando Tarefas vinculadas (versão 2021.3 e posterior):** Permite que os usuários agendem tarefas de fluxo para serem executadas uma após a outra. A partir da versão 2022.1, esta opção é habilitada por padrão. Nas versões anteriores, os administradores precisavam habilitar esse recurso primeiro.
    
    Se você tiver vários sites, pode desativar seletivamente as Tarefas vinculadas para sites individuais, mas a opção deve ser habilitada primeiro no nível de Configurações do servidor
    
    Se a configuração for desabilitada depois que as tarefas vinculadas forem agendadas, todas as tarefas em execução serão concluídas, e as tarefas vinculadas agendadas serão ocultadas e não serão mais exibidas na guia Tarefas agendadas.
3. **Credenciais inseridas**
    
    **\- Permitir que os publicadores insiram credenciais em uma fonte de dados, um fluxo ou uma pasta de trabalho**: essa configuração permite que os publicadores anexem senhas aos fluxos publicados que autenticarão automaticamente os usuários da Web.
    
    **\- Permitir que os publicadores agendem execuções de fluxo e atualizações de extração de dados**: essa opção estará disponível apenas se a configuração acima estiver habilitada. Quando essa configuração estiver habilitada, os publicadores verão opções de agendamento na caixa de diálogo Publicar.

### Consequência de desabilitar o Tableau Prep Conductor

Se você desabilitar o Tableau Prep Conductor depois de usá-lo por um tempo, não poderá ver os fluxos, agendas, tarefas e outros itens relacionados aos fluxos. A tabela a seguir fornece mais informações sobre o que pode ou não ser visualizado ao desabilitar completamente o Tableau Prep para o servidor ou apenas para sites específicos:

<table class="simple-table" style="width: 100%;"><colgroup><col><col><col><col style="width: 139px;"></colgroup><tbody><tr><td>&nbsp;</td><td><b>Prep não habilitado no nível de servidor</b></td><td><b>Prep habilitado no nível de servidor, mas desabilitado para um site</b></td><td><b>Prep habilitado para servidor e site</b></td></tr><tr><td><b>Mostrar fluxos</b></td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td><b>Mostrar tarefas/agendas na exibição do servidor</b></td><td>Não</td><td>Sim</td><td>Sim</td></tr><tr><td><b>Mostrar tarefas/agendas na exibição do site</b></td><td>Não</td><td>Não</td><td>Sim</td></tr><tr><td><b>Mostrar configuração do site (somente para administradores do servidor)</b></td><td>Sim (desabilitado)</td><td>Sim</td><td>Sim</td></tr><tr><td><b>Mostrar status do TSM</b></td><td>Sim (o Tableau Prep Conductor não é exibido)</td><td>Sim</td><td>Sim</td></tr><tr><td><b>Mostrar configurações do TSM</b></td><td>Sim (desabilitado)</td><td>Sim</td><td>Sim</td></tr></tbody></table>

> [!IMPORTANT]
> 
> **Importante**: as tarefas agendadas continuarão a ser executadas mesmo quando o Tableau Prep Conductor estiver desabilitado para esse site, mas ocorrerão falhas.

## Configurar notificações para falhas de fluxo

Você pode configurar o Tableau Server para enviar notificações por e-mail para falhas de execução do fluxo. As notificações são enviadas para falhas que ocorrem ao executar os fluxos por meio de uma tarefa vinculada tarefa agendada, tarefa vinculada ou uma execução manual usando a opção de menu **Executar agora**. Você deve primeiro habilitar a configuração em todo o servidor e, em seguida, configurar no nível de site.

### Para habilitar a notificação por e-mail em todo o servidor

Você pode usar a interface da Web do Tableau Services Manager (TSM) ou a CLI do TSM, conforme descrito abaixo:

Usar a interface na Web do TSM

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850.
2. Clique em Notificações na guia Configuração e clique em Servidor de e-mail.
3. Insira as informações do servidor de e-mail.
4. Clique na guia **Eventos**.
5. Em **Atualizações de conteúdo**, selecione **Enviar e-mails quando há falhas de execuções de fluxo, trabalhos de criptografia ou atualizações de extração**, se ainda não estiver ativado por padrão.
6. Clique em Salvar alterações pendentes depois de inserir suas informações de configuração.
7. Clique em Aplicar alterações e reiniciar.

Usar a CLI do TSM

Os valores da notificação podem ser definidos individualmente com o comando tsm configuration set:

Windows: [tsm configuration](https://help.tableau.com/current/server/pt-br/cli_configuration_tsm.htm#tsm-configuration-set).

Linux: [tsm configuration.](https://help.tableau.com/current/server-linux/pt-br/cli_configuration_tsm.htm#tsm-configuration-set)

#### Definir os valores da notificação

Use o comando tsm configuration set com a seguinte sintaxe para

habilitar as notificações de falha de fluxo e execute o comando a seguir:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

**Observação:** isso habilitará a notificação por e-mail para falhas de atualização de extração e de fluxo.

Após concluir a definição dos valores, execute o comando a seguir:

`tsm pending-changes apply`

O comando pending-changes apply exibirá um prompt para informar que reiniciará o Tableau Server se o servidor estiver em execução. O prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt usando a opção --ignore-prompt, mas isso não alterará o comportamento de reinicialização.

### Para configurar a notificação para um site:

Na página **Geral** **em Configurações**, role até a configuração Gerenciar notificações e selecione os tipos de notificação que você deseja que os usuários do site recebam.

Você pode receber notificações por e-mail no site do Tableau ou em sua área de trabalho do Slack, se o administrador conectou seu site ao Slack. Para obter informações, consulte [Referência das propriedades do site](https://help.tableau.com/current/server/pt-br/sites_add.htm).

![Central de notificação de configuração do site](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_notification_center22_1.png)

**Observação:** recrie suas configurações de notificação ao atualizar de 2020.4 ou anterior para 2021.1 e posterior. Configurações de notificações mais antigas não são movidas automaticamente para a configuração de Gerenciar notificações.

## Próxima etapa

[Etapa 3: Criar agendas para tarefas de fluxo](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_create_schedule_definitions.htm)

### Quem pode fazer isso

Os administradores do Tableau Server podem definir as configurações no nível de servidor e de site. Os administradores de site do Tableau podem definir as configurações no nível de site.