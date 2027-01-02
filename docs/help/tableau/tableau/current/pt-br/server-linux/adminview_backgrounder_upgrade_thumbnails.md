---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9efd8201beeb125826ef46f34b427b9af3fd3928472cbac4a273b30ae6d7c54
title: Tarefa Atualizar miniaturas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cb16f771fa3c0afec2327ef3b561e813b7bc5b4012ae634326a95c651b7fb0c
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Tarefa Atualizar miniaturas

No Tableau Server versão 2019.1 e posteriores, as pastas de trabalho e exibições usam miniaturas em alta resolução. Ao atualizar para o Tableau Server versão 2019.1 ou posteriores, o Processador em segundo plano executa as tarefas Colocar atualização de miniaturas em fila e Atualizar miniaturas, que atualizam miniaturas de todas as exibições que não foram editadas ou publicadas desde a versão 2018.2 do Tableau e as converte de imagens de miniatura de baixa resolução (192 x 192 pixels) para alta resolução (300 x 300 pixels), conforme mostrado na figura abaixo.

**Observação:** a partir da versão 2020.2 do Tableau Server e posteriormente, o trabalho Atualizar miniaturas é desligado por padrão. Os administradores do servidor podem usar tabcmd para executar o trabalho Atualizar miniaturas. Para obter mais informações, consulte [upgradethumbnails](https://help.tableau.com/current/server-linux/pt-br/tabcmd_cmd.htm#upgradethumbnails).

![Um mapa de variações de vários indicadores de saúde por país.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_backgrounder_upgrade_thumnails.png)

Quando a tarefa de Atualizar miniaturas atualiza as imagens em miniatura, a data de modificação da exibição é alterada para corresponder à data de atualização da miniatura. A tarefa Atualizar miniaturas não altera a data de modificação das pastas de trabalho ao atualizar as miniaturas da exibição.

Dependendo do número de pastas de trabalho que você tiver, a tarefa Atualizar miniaturas pode ser executada de alguns minutos a algumas horas. Você observará que o uso de CPU os nós do Processador em segundo plano fica maior que o normal durante o período em que a tarefa Atualizar miniaturas está em execução. Além disso, verá que as imagens de miniatura da podem aparecer em baixa resolução por até uma semana após atualizar para o Tableau Server 2019.1 ou posteriores, enquanto a tarefa Atualizar miniaturas processa todas as imagens de miniatura em suas pastas de trabalho. Recomendamos esperar que a tarefa Atualizar miniaturas seja concluída antes de fazer backup do Tableau Server.

Após a primeira execução da tarefa Atualizar miniaturas, ela é executada em uma agenda semanal predefinida. A tarefa Atualizar miniaturas é executada como baixa prioridade e cria uma tarefa por pasta de trabalho na tabela background\_jobs para atualizar qualquer miniatura de baixa resolução. As miniaturas de baixa resolução publicadas no Tableau Server pelo Tableau Desktop versão 2018.3 e anteriores são limpas automaticamente a cada semana, sempre que a tarefa Atualizar miniaturas é executada.

## Solução de problemas

Verifique o status da tarefa Atualizar miniaturas usando a exibição administrativa [Tarefas em segundo plano para exibições administrativas de não-extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd_nonextract.htm). A tarefa Atualizar miniaturas pode apresentar status de êxito ou de erro.

A tarefa Atualizar miniaturas falhou, ou foi concluída mas algumas miniaturas ainda estão em baixa resolução.

A tarefa Atualizar miniaturas pode apresentar status de erro se as credenciais forem incorretas. Nesse caso, as miniaturas da pasta de trabalho ainda aparecerão embaçadas e em baixa resolução (192x192 pixels). Atualize suas credenciais e a tarefa Atualizar miniaturas atualizará as miniaturas da pasta de trabalho na próxima vez que for executada.