---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 453c22467922c3d33b712e7f23240eb110648bfde5931512cc78f61eb4a340c9
title: Gerenciar um fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67065a830f6a0a3a67f2709beb6ca81fae436bfb306bc8329664a17e081d7fa2
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar um fluxo

Após publicar um fluxo no Tableau Server ou no Tableau Cloud, você pode gerenciar seus fluxos e alterá-los conforme necessário. Este tópico descreve as várias ações que você pode adotar para gerenciar os fluxos.

**Observação**: o conteúdo neste tópico se aplica ao Tableau Server e ao Tableau Cloud, as exceções são denominadas especificamente.

## Gerenciamento de fluxos

**Esta é uma lista de ações que você pode adotar para gerenciar seus fluxos:**

- **Criar fluxos:** como Creator, a partir da versão 2020.4, você pode criar fluxos diretamente na Web. Na página Inicial, clique em Criar > Fluxo ou na página Explorar, clique em Novo > Fluxo. Para obter mais informações, consulte [Tableau Prep na Web](https://help.tableau.com/current/server-linux/pt-br/prep_web_auth.htm).
- **Editar fluxos:** como Creator, a partir da versão 2020.4, você pode editar fluxos diretamente na Web. Navegue até a lista de fluxos, selecione Ações e clique em Editar fluxo, ou abra um fluxo e clique no botão Editar.
    
    Quando você edita um fluxo, suas alterações são colocadas em estado de rascunho. Quando terminar, publique o fluxo para confirmar suas alterações e criar uma nova versão do fluxo. Para obter mais informações, consulte [Salvamento automático e como trabalhar com rascunhos](https://help.tableau.com/current/server-linux/pt-br/prep_web_auth.htm#autosave).
    
    Você pode editar a conexão de dados usando a opção de menu Editar conexão da exibição Conexões, no menu Ações (…) para a fonte de dados. A nova conexão é salva e usada na próxima vez que o fluxo é executado no Tableau Prep Conductor. No entanto, quando você abre o fluxo para visualizá-lo, a conexão original persiste e não será atualizada até que você edite o fluxo, atualize o conector e o publique novamente.
    
    Se você abrir, editar e republicar o fluxo sem alterar a conexão original, quaisquer alterações de conexão feitas usando o menu Editar conexão serão sobrepostas e substituídas pela conexão original.
- **Carregar fluxos** (versão 2026.2.4 e posterior) Como Creator, você pode carregar um arquivo de fluxo no Tableau Cloud a partir das páginas Início ou Explorar, assim como nas pastas de trabalho do Tableau. As credenciais de incorporação não são aceitas no momento. Após o carregamento do fluxo, você pode editar a conexão ou editar o fluxo e republicá-lo com as credenciais inseridas.
    
    Se você carregar um fluxo que resulta em um servidor diferente, após carregá-lo, será necessário editar a saída para apontar para o projeto correto no novo servidor antes de executar o fluxo.
- **Executar fluxos:** como um Creator, você pode executar manualmente um fluxo, além de criar tarefas agendadas de fluxos que são executadas em um momento específico. O usuários com Explorer (podem publicar) também poderão executar fluxos se o Administrador do servidor conceder essa permissão.
- **Observação**: não é necessário usar o Data Management para executar fluxos manualmente, mas é necessário para agendar a execução de fluxos.
- Navegue até a lista de fluxos, selecione um ou mais fluxos que deseja executar, selecione Ações e clique em Executar agora.
- **Marcas:** marcas são palavras-chave que você pode criar para os fluxos que ajudam a localizar, filtrar e categorizar conteúdo. Os autores podem adicionar marcas nos fluxos ao publicá-los. No entanto, você também pode adicionar marcas a qualquer pasta de trabalho, exibição ou fonte de dados para qual tenha a permissão de acesso, além de poder excluir quaisquer marcas adicionadas. Você pode adicionar uma marca a uma lista de fluxos.
    
    Navegue até a lista de fluxos, selecione um ou mais itens que deseja marcar, selecione Ações e clique em Marcar. Para adicionar uma marca a um fluxo específico, é possível usar a lista de fluxos, conforme descrito acima. Na guia Visão geral, abra o Fluxo, selecione Ações e clique em Marcar.
- **Alterar proprietário:** administradores e proprietários de fluxos podem alterar os proprietários de qualquer Creator em seu site. Nas versões 2025.1 e anteriores, eles só podiam alterar o proprietário para eles mesmos. Para obter mais informações, consulte [Gerenciar propriedade de conteúdo](https://help.tableau.com/current/online/pt-br/owner.htm?).
- **Permissões:** você pode definir permissões para usuários e especificar se eles podem executar ações de edição, como salvar, baixar, mover para um projeto diferente e excluir. Além disso, é possível especificar quem pode exibir e executar o fluxo.
- **Baixar:** você pode baixar um fluxo para exibi-lo ou modificá-lo usando o Tableau Prep Builder. Para baixar um fluxo, você precisa de permissões para download. Por padrão, você terá essa permissão se for o proprietário, mas talvez precise adicioná-la para outros usuários.
- **Histórico de revisões:** quando você faz uma alteração no fluxo e publica-o novamente no mesmo projeto, com o mesmo nome, uma nova versão do fluxo é criada. O histórico de revisões pode ser exibido ao selecioná-lo no menu de ações. Os proprietários de fluxo têm permissões para restaurar uma versão anterior de um fluxo.
- **Mover:** você pode mover fluxos entre projetos. Para mover um fluxo, os usuários precisam da permissão para Mover. Por padrão, você terá essa permissão para os fluxos de sua propriedade, mas talvez seja necessário adicioná-la para outros usuários.
- **Renomear:** você pode renomear um fluxo. Para renomear um fluxo, os usuários precisam da permissão para Salvar. Por padrão, você terá essa permissão para os fluxos de sua propriedade, mas talvez seja necessário adicioná-la para outros usuários.
- **Excluir:** você pode excluir um fluxo. Para excluir um fluxo, os usuários precisam da permissão para Excluir. Por padrão, você terá essa permissão para os fluxos de sua propriedade, mas talvez seja necessário adicioná-la para outros usuários. A partir da versão 2025.3, você pode recuperar fluxos excluídos da Lixeira. Para obter mais informações, consulte [Recuperar fluxos excluídos](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#recover-deleted-flows).

### Quem pode fazer isso

Administrador do Tableau Server

**As tarefas a seguir podem ser executadas em todos os sites:**

- Criar fluxos
- Editar fluxos publicados
- Carregar fluxos
- Ver uma lista de todos os rascunhos de fluxos
- Executar fluxos
- Excluir fluxos
- Ativar e configurar a Lixeira
- Recuperar fluxos excluídos
- Baixar fluxos
- Alterar proprietário
- Alterar permissões
- Alterar projeto
- Adicionar/remover marcas
- Alterar descrição
- Alterar nome
- Atualizar a tarefa de fluxo
- Excluir a tarefa de fluxo
- Criar uma tarefa de fluxo\*
- Gerenciamento de versões\*

\*Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Administrador de site do Tableau

**As tarefas a seguir podem ser executadas nos fluxos publicados nos sites com a permissão de administrador de site para:**

- Criar fluxos
- Editar fluxos publicados
- Carregar fluxos
- Ver uma lista de todos os rascunhos de fluxos
- Executar fluxos
- Excluir fluxos
- Ativar e configurar a Lixeira
- Recuperar fluxos excluídos
- Baixar fluxos
- Alterar proprietário
- Alterar permissões
- Alterar projeto
- Adicionar/remover marcas
- Alterar descrição
- Alterar nome
- Atualizar a tarefa de fluxo
- Excluir a tarefa de fluxo
- Criar uma tarefa de fluxo\*
- Gerenciamento de versões\*

Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Líder do projeto

**As tarefas a seguir podem ser executadas nos fluxos publicados nos projetos com permissões de líder de projeto:**

- Criar fluxos
- Editar fluxos publicados
- Carregar fluxos
- Executar fluxos
- Excluir
- Baixar
- Alterar permissões
- Alterar projeto
- Adicionar/remover marcas
- Alterar descrição
- Alterar nome
- Atualizar a tarefa de fluxo
- Excluir a tarefa de fluxo
- Criar uma tarefa de fluxo\*
- Gerenciamento de versões\*

\*Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Proprietário do projeto

**As tarefas a seguir podem ser executadas nos fluxos publicados nos projetos de sua propriedade:**

- Criar fluxos
- Editar fluxos publicados
- Carregar fluxos
- Executar fluxos
- Excluir
- Baixar
- Alterar permissões
- Alterar projeto
- Adicionar/remover marcas
- Alterar descrição
- Alterar nome
- Atualizar a tarefa de fluxo
- Excluir a tarefa de fluxo
- Criar uma tarefa de fluxo\*
- Gerenciamento de versões\*

\* Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Proprietário do fluxo

**As tarefas a seguir podem ser executadas nos fluxos de sua propriedade:**

- Criar fluxos
- Editar rascunhos (fluxos que possuem) e fluxos publicados
- Carregar fluxos
- Executar fluxos
- Excluir fluxos
- Recuperar fluxos excluídos (com a Lixeira ativada pelo administrador)
- Baixar fluxos
- Alterar proprietário
- Alterar permissões
- Alterar projeto
- Adicionar/remover marcas
- Alterar descrição
- Alterar nome
- Atualizar a tarefa de fluxo
- Excluir a tarefa de fluxo
- Criar uma tarefa de fluxo\*
- Gerenciamento de versões\*

\*Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Usuário com licença de Creator (Criador)

**As tarefas a seguir podem ser executadas:**

- Criar fluxos
- Editar rascunhos (fluxos que possuem) e fluxos publicados
- Carregar fluxos
- Executar fluxos (com permissões de Executar fluxo)
- Excluir (com permissões para excluir)
- Recuperar fluxos excluídos (com a Lixeira ativada pelo administrador)
- Baixar (com permissões para download ou salvar como e de leitura)
- Alterar permissões (com permissões para alteração)
- Alterar o projeto (com permissões para movimentação e para gravação no projeto de destino)
- Adicionar/remover marcas (com permissões de leitura)
- Alterar descrição (com permissões para Salvar)
- Alterar nome (com permissões para Salvar)
- Atualizar tarefa de fluxo (com permissões para Executar)
- Excluir tarefa de fluxo (com permissões para Executar)
- Criar uma tarefa de fluxo\* (com permissões para Executar)
- Gerenciamento de versões\* (com permissões para exibição, leitura, salvar como e download)

\* Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Usuário com licença de Explorer (Explorador)

**As tarefas a seguir podem ser executadas:**

**Observação**: a partir da versão 2020.4, os usuários com licença Explorer não podem mais executar fluxos no Tableau Server, mesmo que o Administrador do servidor atribua as permissões Executar fluxo: permitido.

- Os usuários da licença Explorer (pode publicar) com permissões Executar fluxo: permitidos podem executar fluxos no Tableau Server e no Tableau Cloud.
- Excluir (com permissões para excluir)
- Recuperar fluxos excluídos, com permissões de Explorer (pode publicar) e a Lixeira ativada pelo administrador
- Baixar (com permissões para download ou salvar como e de leitura)
- Alterar permissões (com permissões para alteração)
- Alterar o projeto (com permissões para movimentação e para gravação no projeto de destino)
- Adicionar/remover marcas (com permissões de leitura)
- Alterar descrição (com permissões para Salvar)
- Alterar nome (com permissões para Salvar)
- Atualizar tarefa de fluxo (com permissões para Executar)
- Excluir tarefa de fluxo (com permissões para Executar)
- Criar uma tarefa de fluxo\* (com permissões para Executar)
- Gerenciamento de versões\* (com permissões para exibição, leitura, salvar como e download)

\*Algumas condições adicionais se aplicam a estas ações:

- Para criar uma tarefa de fluxo:
    
    - Uma agenda de fluxo deve estar disponível. No Tableau Server, somente os Administradores do servidor podem criar uma agenda. Além do Tableau Cloud, os usuários com permissões para agendar tarefas de fluxo podem criar uma agenda personalizada. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).
    - O fluxo deve ter pelo menos uma etapa de saída.
    - A versão do fluxo deve ser compatível com a versão do Tableau Server.
- Gerenciamento de versões:
    
    - O histórico de revisões deve estar habilitado no site.
    - A função do usuário tem permissão para publicar no projeto.

Usuário com licença de Viewer (Visualizador)

Os visualizadores não podem gerenciar fluxos, mas podem exibir o fluxo e suas diferentes versões.

Para obter mais informações sobre os recursos completos que você pode definir nos fluxos, consulte [Recursos de permissões](https://help.tableau.com/current/server/pt-br/permissions.htm).