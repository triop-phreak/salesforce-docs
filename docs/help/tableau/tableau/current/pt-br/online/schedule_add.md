---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4283d4757d62359a2706e9b51c7c0b3da9ffc1132c4a6206e4bfe908fde2327
title: Agendar atualizações no Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/schedule_add.md
canonical_url: https://help.tableau.com/current/online/pt-br/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1191b579ef4be94eed96780a6a85e8d92368853c55a13593e7027420f32619f7
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Agendar atualizações no Tableau Cloud

Você pode agendar tarefas de atualização diretamente no Tableau Cloud para extrações de dados hospedados na nuvem.Isso pode incluir extrações dos seguintes tipos de dados:

- Salesforce.com ou Google Analytics.
- Google BigQuery ou Amazon Redshift, se você não quiser usar uma conexão em tempo real.Para o Redshift no local, você deve usar o Tableau Bridge.
- Dados baseados em SQL ou outros dados hospedados em plataformas de nuvem, por exemplo, Amazon RDS, Microsoft Azure ou Plataforma de Nuvem do Google, se você não quiser usar uma conexão em tempo real ou se a conexão em tempo real não for suportada para essa fonte de dados.
    
    Para obter uma lista de fontes de dados suportadas, consulte [Permitir conexões em tempo real com dados hospedados em uma plataforma de nuvem](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm).

As agendas também estão disponíveis ao criar a atualização da extração com o Tableau Bridge.Para obter mais informações, consulte [Configurar uma agenda de atualização da rede privada](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm).

**Observações:**

- Para obter informações sobre a atualização de extrações do Microsoft Excel, SQL Server ou outros dados que o Tableau Cloud não pode acessar diretamente, consulte [Conectividade com o Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm).
- O site do Tableau Cloud vem com capacidade para atender a todas as necessidades analíticas dos usuários.A capacidade de um site inclui o armazenamento e as tarefas que precisam ser executadas no site incluem extrações.Para obter mais informações, consulte [Capacidade do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm).

## Criar uma agenda de atualização

Importante!

- A opção **Executar agora** não está mais disponível na caixa de diálogo **Criar uma atualização de extração**.A opção **Executar agora** está listada no menu suspenso **Ações**.
- Você não pode configurar tarefas para execução sequencial (serialmente).Em vez disso, você pode querer escalonar sua hora de início para as atualizações de extração, para que as tarefas sejam executadas uma após a outra.
- Se você migrar suas tarefas existentes para agendas personalizadas, observe que, a menos que altere suas horas de início para essas tarefas, elas serão executadas em paralelo, o que pode não ser desejado.
- Se você agendar mais de uma atualização de extração para a mesma pasta de trabalho ou fonte de dados publicada, os trabalhos serão executados em série, com um aguardando a conclusão do anterior.

1. Quando estiver conectado ao Tableau Cloud, selecione Explorar no painel de navegação esquerdo e, dependendo do tipo de conteúdo que deseja atualizar, selecione Todas as pastas de trabalho ou Todas as fontes de dados no menu suspenso.
2. Marque a caixa de seleção da pasta de trabalho ou da fonte de dados que deseja atualizar e, em seguida, selecione **Ações > Atualizar extrações**.
3. Na caixa de diálogo Atualizar extrações, selecione Agendar uma atualização e conclua as seguintes etapas:
    
    ![Um formulário para configurar uma atualização de dados, com opções para configurar frequência, hora e dia.](/tableau/current/pt-br/online/pt-br/Img/online-custom-extract-refresh-dialog.png)
    
    - **Tipo de atualização:** selecione o tipo de atualização desejada.Uma atualização completa é realizada por padrão.A atualização incremental estará disponível somente se tiver sido configurada no Tableau Desktop ou na criação da Web em Tableau Cloud antes da publicação da extração.Se você selecionar uma das mais manuais ou fonte de dados que foi definida para fazer atualizações completas, então a opção de selecionar atualização incremental será desativada.Para obter mais informações, consulte [Atualizar extrações na Ajuda do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm).
    - **Frequência de atualização:** configure a frequência para que as atualizações da extração sejam executadas.É possível definir a frequência de execução como por hora, por dia, por semana ou por mês.Os intervalos de tempo e dia dependem da frequência de repetição que você selecionar, conforme descrito abaixo:
        
        - **Por hora:** a frequência disponível é de cada hora, de uma hora específica até outra hora específica.Isso significa que a tarefa será executada a cada hora durante o horário especificado.
        - **Diariamente:** as frequências disponíveis são a cada dois, quatro, seis, oito ou doze horas, ou apenas uma vez por dia.Você também pode escolher um ou mais dias da semana, além de horários de início e término.Isso significa que você pode executar uma tarefa em todos ou determinados dias da semana em intervalos horários específicos ou uma vez por dia.
        - **Semanalmente:** a frequência disponível é de um ou mais dias da semana em um horário específico.Isso significa que você pode executar a tarefa em um determinado dia da semana, uma vez por semana em uma hora específica.
        - **Mensalmente:** você pode configurar isso de duas maneiras diferentes:
            
            1. Você pode selecionar **Dia** como o intervalo de frequência que, por sua vez, permite selecionar datas específicas do mês. Por exemplo, você pode selecionar a tarefa para executar nos dias 2, 15 e 28 de cada mês às 14h45min.
            2. Você também pode escolher o primeiro, segundo, terceiro, quarto, quinto e o último dia da semana em um horário específico.Por exemplo, você pode optar por executar a tarefa todas as quartas-feiras do mês às 14h45min.

## Atualizar uma agenda existente

Ao fazer alterações em uma agenda existente, você não escolherá mais entre uma lista de agendas existentes, mas mudará diretamente a recorrência na agenda.

## Limite de tempo para atualizações de extrações

Para garantir que as tarefas de atualização de execução longa não absorvam todos os recursos do sistema e não impeçam atualizações de outras extrações no site, o Tableau Cloud impõe um limite de tempo, também conhecido como tempo limite, de 7.200 segundos (120 minutos ou duas horas) para tarefas de atualização.O tempo limite é o maior tempo permitido para que uma única extração conclua uma atualização antes que ela seja cancelada.Não é possível configurar o tempo limite.

### Como permanecer dentro do tempo limite

Embora não seja comum atingir o tempo limite, se você estiver trabalhando em um ambiente com uso intenso de extrações, há poucas modificações que poderá fazer nas extrações para ajudar a evitar atingir o tempo limite.

- [Agendar atualizações no Tableau Cloud](#hyper)
- [Configurar atualizações incrementais](#incremental)
- [Diminuir o tamanho das extrações](#size)
- [Usar um método alternativo para a atualização de extrações](#altmethod)
- [Agendar atualizações em outro horário](#difftime)

#### Configurar atualizações incrementais

Considere configurar as extrações para atualizações incrementais, em vez de atualizações completas sempre que uma tarefa de atualização for executada.

Por padrão, as extrações estão configuradas para atualizações completas.Embora uma atualização completa forneça uma cópia exata dos dados, ela pode demorar muito para ser concluída.Para reduzir o tempo necessário para atualizar uma extração, considere a configuração de atualizações incrementais das extrações.Para obter mais informações, consulte [Configurar uma atualização de extração incremental](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm#incremental) na Ajuda do Tableau.

**Observação:** você deve configurar a atualização incremental antes de publicar a extração no Tableau Cloud.Após a publicação, você poderá selecionar a opção Atualização incremental na caixa de diálogo Criar atualização de extração.

#### Diminuir o tamanho das extrações

Para ajudar a concluir as tarefas de atualização com mais rapidez, diminua o tamanho das extrações.

Existem dois métodos comuns para diminuir o tamanho das extrações: ocultar todos os campos não usados e usar filtros de fonte de dados.

- **Ocultar todos os campos não usados:** os campos que você ocultar na fonte de dados serão excluídos quando a extração for criada.Para ocultar campos ao criar a extração, consulte [Criar uma extração](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm#extract) na Ajuda do Tableau.
- **Adicionar filtros de fonte de dados:** você poderá reduzir o número de linhas não usadas da extração ao adicionar um filtro de fonte de dados.Para obter mais informações, consulte [Filtrar dados de fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/filtering_datasource.htm) na Ajuda do Tableau.

**Observação:** você deve ocultar todos os campos não usados ou adicionar filtros de fonte de dados antes de publicar a extração no Tableau Cloud.

#### Usar um método alternativo para a atualização de extrações

Se possível, considere atualizar as extrações fora do Tableau Cloud.

- **Tableau Desktop:** você pode atualizar as extrações publicadas manualmente no Tableau Desktop.Para obter mais informações, consulte [Atualizar extrações publicadas de Tableau Desktop](https://help.tableau.com/current/online/pt-br/to_refresh_desktop.htm).
- **Tableau Bridge:** dependendo da fonte de dados, você pode usar o Tableau Bridge para configurar e atualizar extrações publicadas em uma agenda.Para obter mais informações, consulte [Usar o Bridge para manter os dados atualizados](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm).
- **Utilitário de linha de comando da Extração de dados do Tableau (obsoleto):** dependendo da fonte de dados, você pode usar o utilitário de linha de comando fornecido com o Tableau Desktop para atualizar de maneira programática as extrações publicadas.Para obter mais informações, consulte [Automatizar as tarefas de atualização de extração com a linha de comando](https://help.tableau.com/current/online/pt-br/to_refresh_extract_commandline.htm).
    
    **Obsoleto em outubro de 2022:** este utilitário não está disponível em versões posteriores.Para atualizar as fontes de dados ou os dados de conexões virtuais que o Tableau Cloud não pode acessar diretamente, use o [Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm).Para iniciar trabalhos de atualização usando um script, use tabcmd [refreshextracts](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) ou a API REST [Executar tarefa de atualização de extração](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task).

#### Agendar atualizações em outro horário

Considere alterar o horário em que as tarefas de atualização ocorrerão.Para obter mais informações, consulte [Gerenciar tarefas](https://help.tableau.com/current/online/pt-br/task.htm).

### Erros quando as tarefas de atualização atingem o tempo limite

Se uma tarefa de atualização atingir o tempo limite, você ou outras pessoas poderão ver um dos erros listados abaixo.Se tiver publicado a extração ou for o proprietário da extração, você poderá ver um desses erros em uma notificação por e-mail.Se for um administrador de site, você poderá ver um desses erros na exibição administrativa sobre [Tarefas em segundo plano para extrações](https://help.tableau.com/current/online/pt-br/adminview_backgrnd.htm).

- _O limite do recurso de tempo da consulta (7.200 segundos) foi excedido._
- _com.tableau.nativeapi.dll.TableauCancelException: operação cancelada._
- _O limite do recurso de tempo da consulta (8.100 segundos) foi excedido._

Para ajudar a resolver e evitar esses erros no futuro, consulte a seção acima, [Como permanecer dentro do tempo limite](#timeout_avoid).