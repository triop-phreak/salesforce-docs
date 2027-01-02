---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c6d07faa30d4c4e2b75773e6edc834eb36402272f938d5c7d3ec666f008e670
title: Atualização do servidor - Desabilitar as tarefas agendadas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ab457a86a05b62be70f14bce691039fc06a1a2324a134e0a83f3e6336aa6874
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Atualização do servidor - Desabilitar as tarefas agendadas

**Important:** você deve desabilitar as tarefas agendadas antes de realizar a atualização. Isso inclui todas as atualizações no conteúdo dos dados e deve ser feito antes de você criar seu backup de pré-atualização. Isso pode envolver a desabilitação de trabalhos acionados fora do Tableau Server, como aqueles iniciados por meio de atualizações de extração baseadas na API REST ou usando tabcmd.

Execute o procedimento a seguir para desabilitar todas as atualizações de extrações agendadas, fluxos e assinaturas.

1. [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/sign_in_server_admin.htm) como o administrador do Tableau Server.
2. Acesse a página Agendas em todo o servidor:
    
    - Em um Tableau Server onde há um único site (Padrão), clique em Agendas no painel à esquerda.
    - Em um Tableau Server com mais de um site, clique em Gerenciar todos os sites no menu suspenso na parte superior do painel à esquerda e, em seguida, clique em Agendas.
3. Na página Agendas, clique em Selecionar tudo.
4. No menu Ações, selecione Desabilitar e clique em Desabilitar no prompt exibido.

Continue a: [Atualização de servidor único - Executar instalação](https://help.tableau.com/v0.0/server-linux/pt-br/server-upgrade-baseline-singlenode-setup.htm) ou [Atualização de vários nós - Executar instalação](https://help.tableau.com/v0.0/server-linux/pt-br/server-upgrade-baseline-multinode-setup.htm)