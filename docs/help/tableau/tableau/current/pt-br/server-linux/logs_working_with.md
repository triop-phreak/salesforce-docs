---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f11eaad1538f000d38de5d2a9846c3d94c0e2f284242e4090f8a20f78ad1c618
title: Trabalhar com arquivos de log
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/logs_working_with.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/logs_working_with.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e328f3ebcd59aec2f37e28c9cb418b8cfc828a3afbc97e93b57754bd06e8b3e2
description: Work with Tableau Server log files to investigate and troubleshoot issues.
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com arquivos de log

Criar arquivos de registro é uma parte regular das atividades do Tableau Server. Os arquivos de registro do servidor podem ser necessários ao solucionar problemas com o Tableau Server ou se o Suporte do Tableau solicitar os registros para ajudar a resolver um problema.

É possível criar um arquivo de registro compactado por meio do comando `[tsm maintenance ziplogs](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)`. O arquivo compactado contém cópias dos registros que podem ser descompactadas e examinadas ou enviadas para o Suporte do Tableau. Depois de criar uma cópia do arquivo, você pode excluir o arquivo do servidor. Para obter mais informações sobre arquivos de registro, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).

Este conjunto de tópicos fornece informações sobre como criar arquivo de logs, o conteúdo de arquivos de registro específicos e detalhes sobre quando e como verificar um log.

## Conteúdo de registros do Tableau Server

Todos os processo do Tableau Server grava informações sobre o que está fazendo com seu próprio arquivo de registro. Cada um fornece informações detalhadas sobre as ações de cada processo. Juntos, esses arquivos de registro contêm informações detalhadas sobre a comunicação interna entre componentes do Tableau Server enquanto processam as solicitações dos usuários ou executam tarefas automatizadas. Os registros do Tableau Server contêm apenas informações técnicas úteis para a solução de problemas; o status de diferentes componentes, as ações tomadas por diferentes processos, as tentativas de comunicação, as consultas ao banco de dados (sem incluir resultados) e os tempos de solicitações, por exemplo.

Os arquivos de registro podem conter alguns dados específicos, como nomes de servidores de banco de dados, bem como seus endereços e portas IP, nomes ou endereços IP dos computadores do Tableau Server e URLs e nomes das pastas de trabalho e exibições acessadas pelos usuários.

Os arquivos de registro não contêm dados confidenciais do cliente, como senhas, resultados das consultas ou dados mostrados nas exibições.

**Observação:** ao fazer login no`DEBUG` nível, as informações completas do ambiente são coletadas quando o Tableau é iniciado. Isso significa que, se você tiver informações confidenciais em uma variável de ambiente, elas poderão ser incluídas em um registro. Registrar no nível `INFO` padrão apenas reúne informações de ambiente seguro.

O comando `tsm maintenance ziplogs` permite que os usuários não apenas gerem um arquivo compactado com arquivos de registro, mas também incluam dados do repositório do Tableau Server se a opção `-d` for especificada. O repositório contém metadados do Tableau Server (por exemplo, nomes de usuário, grupos, projetos, permissões no Tableau Server, agendas de atualização de extração). O repositório também inclui informações de layout e conexão para as pastas de trabalho, mas não tem dados como senhas, dados reais do banco de dados ou dados mostrados na exibição.

Os dados mostrados em exibições vêm de arquivos de extração ou bancos de dados, e são armazenados em cache na memória. Eles não são salvos em registros ou, no caso de conexões em tempo real, em arquivos separados em computadores do Tableau Server. Os arquivos de extração são armazenados nos computadores do Tableau Server como arquivos `.hyper` na pasta `dataengine`, mas nunca são incluídos no arquivo de registro compactados

## Investigação de problemas do Tableau Server

A variedade e a complexidade de problemas possíveis no Tableau Server indicam que não existe um processo simples a ser usado na investigação de todos os problemas, e sim uma abordagem geral que inclui estas etapas:

1. **Apague** os arquivos de registro existentes para reduzir seu tamanho. Para obter mais informações, consulte [Remover arquivos desnecessários](https://help.tableau.com/current/server-linux/pt-br/maintenance_cleanup.htm).
    
    **Importante:** se houver uma chance de obter ajuda do Suporte do Tableau para solucionar problemas, certifique-se de criar um arquivo compactado dos seus registros antes de limpá-los. A limpeza pode excluir informações importantes para o Suporte. Para obter detalhes sobre a criação de arquivos de registro, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).
2. **Defina o nível de registro apropriado**. Isso é algo que o Suporte do Tableau o instruirá a fazer. Para obter mais informações, incluindo o impacto de diferentes níveis de registro, consulte [Alterar níveis de registro](https://help.tableau.com/current/server-linux/pt-br/logs_debug_level.htm).
3. **Reproduza o problema** que você está solucionando para que os logs capturem os eventos relacionados ao problema.
4. **Crie um arquivo** dos registros. Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).
    
    **Importante**: use esse arquivo ao examinar os arquivos de registro. É aconselhável não editar, mover ou excluir nenhum arquivo diretamente no servidor.
5. **Examine o log do controlador de administração do TSM** `/tabadmincontroller/tabadmincontroller_node<n>-<n>.log` para entender qualquer configuração ou implantação feita pelo TSM na linha de comando, UI da Web ou API, inclusive tarefas iniciadas pelo TSM. Comece com o log do controlador. É onde você obterá informações mais úteis.
    
    **Observação:** O `tsm.log` é menos prolixo que `tabadmincontroller_*.log`o, mas pode fornecer informações úteis e complementares de solução de problemas.
6. **Analise os registros do Apache** (`/httpd/access.####_##_##_##_##_##.log` e `/httpd/error.log`) por solicitações que possam estar relacionadas ao problema sendo investigado.
    
    Os logs do Apache conterão muito "ruído" que não se aplica a problemas que você está enfrentando.
    
    - Se você encontrar uma solicitação que pareça estar relacionada ao problema, procure no diretório `vizqlserver` por entradas que incluam a ID de solicitação exclusiva dos registros do Apache.
    - Procure o código de resposta e a mensagem associados à ID de solicitação.
    - Pesquise pelo nome da pasta de trabalho, exibição, painel ou fonte de dados que está relacionada ao seu problema. Procure um carimbo de data/hora pertinente.
    - Se encontrar uma solicitação que pareça estar relacionada ao seu problema, examine o código de resposta associado à solicitação. (200s são bons, 500s indicam problemas).
    - Localize a ID de solicitação exclusiva associada com a solicitação identificada (a ID de solicitação exclusiva é uma cadeia de 24 caracteres alfanuméricos no final da solicitação).
7. **Revise o arquivo de registro** mais detalhadamente para procurar por outras mensagens e possíveis erros.
    
    - Use a ID de solicitação dos logs do Apache para procurar a pasta `vizqlserver` do arquivo de log por arquivos que contêm entradas de registro relacionadas. Procure indicações de um problema (por exemplo, mensagens de erro ou consultas em execução há muito tempo)
    - A ferramenta gratuita de código aberto, Logshark, pode ser uma opção útil para revisar arquivos de registro. Para obter mais informações, consulte [Solucionar problemas do Tableau Server](https://help.tableau.com/current/blueprint/pt-br/bp_troubleshooting.htm#tableau-server) no Blueprint do Tableau.
8. **Analise o registro do script**.
    
    O Tableau Server inclui registros da maioria dos scripts de bash incluídos no diretório de scripts no `/opt/tableau/tableau_server/packages/scripts.<version_code>/`. Esses registros são salvos no diretório `/var/tmp` cada vez que um script é executado.
    
    Como padrão: `/var/opt/tableau/tableau_server/data/tabsvc/logs/`
9. **Entre em contato com o suporte**
    
    Se você não conseguir resolver o problema por conta própria, ou se o Suporte do Tableau pedir, envie o arquivo compactado para o Tableau.

## Outros artigos nesta seção