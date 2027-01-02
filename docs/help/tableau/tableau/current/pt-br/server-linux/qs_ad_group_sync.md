---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f18a64413e16bad49e2caf946f3189b5625717d1493c0a97cf228dce2502ef18
title: Sincronizar todos os grupos do Active Directory em uma agenda
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2df42a481d5b4ad253880078a00ef0c789a17844dffe1beef0c4c416c1e635f
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Pular para o conteúdo principal](#main-content)

# Sincronizar todos os grupos do Active Directory em uma agenda

Após importar grupos do Active Directory no Tableau Server, você pode certificar-se de que permaneçam sincronizados no Tableau Server ao configurar uma agenda. Você também pode sincronizar todos os grupos do Active Directory no servidor sob demanda, em qualquer momento. A configuração de função de site mínima para o grupo é aplicada quando os usuários são sincronizados.

**Observação:** no contexto da sincronização de usuário e de grupo, o Tableau Server configurado com o armazenamento de identidades LDAP é equivalente ao Active Directory. Os recursos de sincronização do Active Directory no Tableau Server funcionam perfeitamente com soluções de diretório LDAP devidamente configuradas.

A partir das versões 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1, você pode definir um limite máximo de tempo para uma sincronização de grupo agendada antes de ser cancelada. O limite de tempo padrão é de 4 horas. Para obter mais informações, consulte [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## 1 Defina uma função de site mínima para a sincronização

Em um site, clique em Grupos. Selecione um grupo e, em seguida, clique em Ações > Função mínima de site. Selecione uma função mínima de site e clique em Alterar função de site. Os administradores de servidor e site podem ser definidos na função de site mínima para que o grupo de usuários seja aplicado durante a sincronização do Active Directory. Se você não definir uma função de site mínima, novos usuários são adicionados como Não licenciados.

![Um menu suspenso com opções para alterar uma função de site para um grupo.](/tableau/current/pt-br/server-linux/pt-br/Img/qs_adsync_1.png)

A sincronização pode promover uma função de site de usuário, mas nunca rebaixará uma função desse tipo.

## 2 Defina a agenda

Os administradores de servidor podem habilitar a sincronização de todos os grupos do Active Directory na guia Geral, da página Configurações do servidor. Habilite a sincronização, selecione as configurações de frequência e, em seguida, clique em Salvar.

![Um formulário com opções para configurar a sincronização do Active Directory em uma programação regular.](/tableau/current/pt-br/server-linux/pt-br/Img/qs_adsync_2.png)

Todos os grupos do Active Directory no servidor são sincronizados de acordo com a mesma agenda.

## 3 Execute a sincronização sob demanda (opcional)

Na guia Geral, da página Configurações, clique em Sincronizar todos os grupos para sincronizar imediatamente todos os grupos do Active Directory no Tableau Server. Clique neste botão em qualquer momento para garantir que novos usuários e alterações estejam refletidos em todos os grupos do Active Directory no servidor.

![Um formulário com opções de configuração para sincronização do Active Directory, incluindo a opção para sincronizar todos os grupos.](/tableau/current/pt-br/server-linux/pt-br/Img/qs_adsync_3.png)

Clique em Sincronizar todos os grupos para sincronizar todos os grupos do Active Directory em um servidor fora de uma agenda.

## 4 Exiba o status das tarefas de sincronização

Os administradores de servidor e site podem exibir os resultados dos trabalhos de sincronização do Active Directory na exibição administrativa **Tarefas de segundo plano para não extrações**. No servidor ou em um site, clique em Status. Em Análise, clique em Tarefas em segundo plano para não extrações e filtre as tarefas Sincronização de grupos do Active Directory da fila e Grupo do Active Directory de sincronização.

![Janela de status do servidor mostrando tarefas em segundo plano em execução no servidor.](/tableau/current/pt-br/server-linux/pt-br/Img/groups_adsync_viewtasks.png)

As filas de **Sincronização dos grupos do Active Directory da fila** e **Grupo do Active Directory de sincronização** a serem executadas.