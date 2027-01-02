---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3798b7c6aa4d1d188ce81c74645a7b184d683b3e4b355da9c51b2962dc5878b6
title: Criar exibições administrativas personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cce297aa4e79f205dca220eea7297a0ca9ddffb9031243ca24227a63e7d2e2b5
description: Build custom administrative views by connecting Tableau Desktop to the Tableau Server repository.
---
[Pular para o conteúdo principal](#main-content)

# Criar exibições administrativas personalizadas

Além das exibições administrativas predefinidas disponíveis na página Manutenção do Servidor, você pode usar o Tableau Desktop para consultar e criar suas próprias análises de atividade do servidor. Para fazer isso, é possível conectar-se e consultar as exibições no repositório do Tableau Server usando um dos dois usuários internos "tableau" ou "readonly".

Para se conectar ao repositório do Tableau Server, consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm).

- Usuário **tableau** — O usuário tableau tem acesso às exibições especiais e a um subconjunto de tabelas no banco de dados do repositório. Estas exibições e tabelas são fornecidas para que os administradores possam criar exibições administrativas personalizadas. O Tableau se esforça em limitar as alterações a essas tabelas e exibições, assim, as exibições personalizadas criadas com elas não param de funcionar.
- O usuário **readonly** — O usuário readonly tem acesso a um grande número de tabelas do repositório, fornecendo mais dados sobre o uso do servidor. Os administradores também podem usar isso para criar exibições administrativas personalizadas, mas muitas das tabelas são destinadas principalmente para oferecer suporte ao funcionamento do Tableau Server e podem ser alteradas ou removidas sem aviso prévio. Isto significa que as exibições criadas dessas tabelas podem não funcionar quando a estrutura do banco de dados é alterada.

Para exemplos de exibições administrativas personalizadas, consulte a [Comunidade do Tableau](https://help.tableau.com/current/server-linux/pt-br/%3Chttps://community.tableau.com/s/global-search/%40uri#q=custom admin views&t=All&f:content-type-facet=[Community]>). Você também pode usar a pasta de trabalho temporária gerada ao visualizar as Exibições administrativas inseridas.

Antes que você possa conectar-se usando um dos usuários internos, é necessário habilitar o acesso ao banco de dados do Tableau Server. Após ter feito isso, você pode usar Tableau Desktop para conectar-se e consultar o banco de dados como o usuário do tableau ou o usuário readonly.

A opção [auditing.enabled](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#auditing) do `tsm configuration set` controla se o Tableau Server coleta o histórico de atividades do usuário e outras informações no repositório. Ela é habilitada por padrão. Um aspecto a ser observado é que a coleta de eventos de histórico afeta o tamanho do arquivo de backup do Tableau Server (.tsbak).

- Todas as tabelas `hist_` são controladas pela opção [wgserver.audit\_history\_expiration\_days](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#wgserver) do `tsm configuration set`, que controla quantos dias de histórico do evento são mantidos no repositório, e seu valor padrão é de 183 dias.
- A tabela `_http_requests` é apagada de todos os dados mais antigos que 7 dias ao executar o [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#cleanup) com a opção `--http-requests-table`. Para obter mais informações, consulte [Remover arquivos desnecessários](https://help.tableau.com/current/server-linux/pt-br/maintenance_cleanup.htm).
- A tabela `_background_tasks` é apagada automaticamente e mantém os dados armazenados por 30 dias.
- Todas as outras tabelas cujos nomes começam com o prefixo "\_" contêm dados atuais.

Para obter mais informações sobre as tabelas no repositório do Tableau Server, consulte [Dicionário de dados do banco de dados do grupo de trabalho](https://tableau.github.io/tableau-data-dictionary/2023.1/data_dictionary.htm).