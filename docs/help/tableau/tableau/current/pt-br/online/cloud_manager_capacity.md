---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb7f0642602e2306a57740f1a45af5ef15c375c3f03bfcffbd772a111cf0842b
title: Capacidade gerenciada no Tableau Cloud Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16b8e491e6b357dab8d06765e0d0e274962aa53f47e6eab7c34ec59183f7ea12
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Pular para o conteúdo principal](#main-content)

# Capacidade gerenciada no Tableau Cloud Manager

O recurso de gerenciamento de capacidades é uma coleção de recursos encontrados na página Capacidades do Tableau Cloud Manager (TCM).O gerenciamento de capacidades no TCM oferece aos administradores de nuvem maior visibilidade e controle sobre como os recursos são distribuídos nos sites de um locatário.

![Imagem da página Capacidades do TCM.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_homepage.png)

Desde maio de 2026 (Tableau 2026.1) a capacidade é uma combinação de limites de site fixos e limites de site configuráveis do locatário.Certos recursos são consolidados em limites do locatário, conhecidos como limites de nuvem, que formam um pool compartilhado de capacidades.Como administrador de nuvem, você pode aproveitar esse pool para alocar capacidade aos sites que mais precisam.

Os tipos de capacidade a seguir podem ser gerenciados por meio do TCM:

- [Simultaneidade de extração](#extracts)
- [APIs de extração](#extract_apis)
- [Simultaneidade de assinatura](#subscriptions)
- [APIs de publicação](#publish_apis)
- [Simultaneidade de fluxo](#flows)
- [APIs do VizQL Data Service](#vds_apis)
- [Visualizações](#visualizations) (se licenciado com modelo baseado em capacidade)
- [Resumos do Pulse](#pulse_digests) (se licenciado com modelo baseado em capacidade)

**Observações:**

- O tipo de capacidade que você pode gerenciar no TCM está sujeito a alterações à medida que evoluímos nossa infraestrutura.
- A capacidade pode ser aumentada pela edição Tableau Cloud, pelo número de licenças Creator; ou habilitando o modelo de licença baseado em capacidade para visualizadores.

Este tópico aborda as capacidades do locatário que são configuráveis e podem ser alocadas nos sites do locatário usando o TCM.Para obter mais informações sobre capacidades com limites fixos, otimização desses limites e sugestões de solução de problemas, consulte [Capacidade definida no site](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_site.htm).

### Benefícios do gerenciamento de capacidades no TCM

O gerenciamento de capacidades no TCM oferece os seguintes benefícios:

- **Visibilidade proativa.**Consulte limites dos locatários e de capacidade do site.Use dados e destaques sobre consumo para tomar medidas oportunas quando os sites estiverem se aproximando ou atingindo limites para reduzir os impactos sobre seus usuários.
- **Flexibilidade para redistribuir recursos.**Mova a capacidade dos locatário pelos sites com base no uso e na necessidade do negócio.
- **Administração centralizada.**Gerencie a alocação para os locatário no TCM.Você não precisa ser um administrador de site em um site específico para exibir ou ajustar a capacidade.
- **Apoio ao crescimento.**Capacidade de reserva para novos locais, picos sazonais ou outros períodos de alta demanda.

## Capacidades no TCM

A página Capacidades exibe três categorias de informações:

- **Limites da nuvem:** Limites da nuvem é o pool de capacidade para os sites em um locatário.Os valores das capacidades representam a capacidade máxima disponível.
- **Limites de site padrão:** Limites padrão dos sites são a capacidade alocada para todos os novos sites e sites cujos limites não foram personalizados.
- **Alocação e uso de recursos:** painel que serve para monitorar a alocação e o consumo de recursos nos sites do locatário.O consumo é representado pelo uso simultâneo ou uso com limite de taxa, dependendo do tipo de capacidade e destacado por indicadores visuais quando os limites atingem determinados valores.Para obter mais informações, consulte [Métricas de capacidade no Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_metrics.htm).

**Observação:** a capacidade de uso com limitação de taxa no TCM é medida por hora, com exceção dos resumos do Pulse (se disponíveis), que são medidos diariamente.

### Simultaneidade de extração

Um locatário vem com capacidade designada para tarefas de atualização de extração.A capacidade Extrair é o número de tarefas de atualização de extração simultâneas que um site no locatário pode executar ao mesmo tempo.

Dependendo dos recursos disponíveis do sistema, o tempo de espera (ou seja, o tempo antes do início de um trabalho) é ajustado para iniciar um trabalho dentro de 15 minutos ou menos a partir da hora de início agendada.

As tarefas que contam na capacidade de extração incluem:

- Atualizações agendadas
- Atualizações manuais
- Criação de extração
- Determinadas chamadas de linha de comando ou de API que acionam as atualizações, incluindo a adição incremental de dados

Para obter o tempo de execução da tarefa de atualização de extração e os limites de tamanho de memória, consulte [Extrações - uso diário, com runtime e memória](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_site.htm#extracts).

**Observação:** as atualizações do Tableau Bridge de extrações inseridas e conexões virtuais afetam a capacidade de simultaneidade de extração de um site.Para obter mais informações sobre quais tipos de capacidade são afetados pelo Tableau Bridge, consulte [Capacidade do site do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_site_capacity.htm)

### APIs de extração

Um locatário vem com capacidade designada para chamadas de API de atualização de extração.A capacidade da API de extração é o número de chamadas que podem ser feitas em um site durante um período de uma hora.

As chamadas que contam na capacidade da API de extração incluem:

- **API REST do Tableau:**[Run Extract Refresh Task](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task), [Update Data Source Now](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now) e [Update Workbook Now](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/pt-br/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau Client (Python) library](https://tableau.github.io/server-client-python/docs/)**:** chamadas para iniciar tarefas de atualização de extração

**Nota:** se o número de chamadas exceder a capacidade de chamadas de API ou de linha de comando descrita acima, você verá um dos seguintes erros: _Unknown 429_ or _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.Please retry after 146 second(s)_.

### Simultaneidade de assinatura

Um locatário vem com capacidade designada para tarefas de assinatura.A capacidade de assinaturas é o número de trabalhos de assinatura simultâneos que um site pode executar ao mesmo tempo.

Dependendo dos recursos disponíveis do sistema, o tempo de espera (ou seja, o tempo antes do início de um trabalho) é ajustado para iniciar um trabalho dentro de 15 minutos ou menos a partir da hora de início agendada.

As tarefas que contam na capacidade de assinatura incluem a geração de e-mails das assinaturas criadas por meio do Tableau Cloud diretamente ou as chamadas de API que geram as assinaturas de e-mail.

Para saber o tempo de execução da tarefa de assinatura e os limites de tamanho de e-mail, consulte [Assinaturas - runtime e tamanho do e-mail](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_site.htm#subscriptions).

### APIs de publicação

Um locatário vem com capacidade designada para publicar chamadas de API capazes de iniciar tarefas de publicação e atualização.

As chamadas que contam na capacidade da API de publicação incluem:

- **API REST no Tableau:**[Publish Workbook](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_workbook), [Publish Data Source](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_data_source), [Update Workbook](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook), [Update Data Source](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source), [Tableau Prep flow runs](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/pt-br/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau Client (Python) library](https://tableau.github.io/server-client-python/docs/): chamadas que iniciam tarefas de publicação ou atualização para pastas de trabalho e fontes de dados

### Simultaneidade de fluxo

A capacidade de fluxos é medida em blocos de recursos.Cada bloco de recursos representa o número de tarefas de fluxo simultâneas que podem ser executadas ao mesmo tempo.

Um site tem uma capacidade padrão de 1 trabalho de fluxo simultâneo, que é o equivalente a ter um Bloco de recursos.

Dependendo dos recursos disponíveis do sistema, o tempo de espera (ou seja, o tempo antes do início de um trabalho) é ajustado para iniciar um trabalho em 15 minutos ou menos a partir da hora de início agendada.

**Observações:**

- O gerenciamento de capacidade no TCM exibe o uso de simultaneidade e os limites configuráveis.A capacidade de uso de simultaneidade de fluxo inclui _todos_ os trabalhos de fluxo em um site (Blocos de recursos padrão para sites e Blocos de recursos comprados para o locatário).No entanto, o Limite de simultaneidade de fluxo adicional inclui apenas Blocos de recursos comprados e capacidade que pode ser movida entre sites.
- O Bloco de recursos padrão de um site não pode ser visualizado nem movido entre sites no TCM.

Para obter as taxas de solicitação do usuário, o tempo de execução do trabalho de fluxo e os limites de uso de memória, consulte [Fluxos - solicitações do usuário, diariamente, runtime e uso de memória](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_site.htm#flows).

### APIs do VizQL Data Service

Um locatário tem capacidade designada para chamadas à API do [VizQL Data Service (VDS)](https://help.tableau.com/current/api/vizql-data-service/pt-br/index.html).A capacidade da API do VDS é o número de chamadas de API do VDS que podem ser feitas no local durante um período de uma hora.

**Observações:**

- Se a sua organização usar licenciamento baseado em uso (UBL), essa capacidade não aparecerá no TCM.Isso ocorre porque sua conta é gerenciada por uso, não por um limite de capacidade configurável.
- Se a sua organização usar o licenciamento baseado em capacidade, a capacidade da API do VDS será determinada pela capacidade de visualizações.

### Visualizações

A capacidade de visualização no TCM, disponível por meio do modelo de licença baseado em capacidade, é o número de solicitações para todo o locatário que podem ser executadas em um site durante um período de uma hora para carregar painéis e exibições, atualizar dados de exibição, fazer chamadas para as [APIs do VizQL Data Service (VDS)](https://help.tableau.com/current/api/vizql-data-service/pt-br/index.html), explorar métricas do Pulse e fazer chamadas para as [APIs do Pulse](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_pulse.htm).

**Observações:**

- Embora um modelo de licenciamento baseado em capacidade forneça um pool de solicitações flexível para todo o locatário em seus sites, cada usuário ainda está sujeito a 600 solicitações por hora.A taxa de solicitação do usuário é fixa no nível do site e não configurável no TCM.
- Se um modelo de licença baseado em capacidade não tiver sido habilitado, a capacidade de visualização será fixa no nível do site e não configurável no TCM.Para obter mais informações, consulte [Visualizações - tempo limite, taxa de solicitação, uso de memória](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_site.htm#visualizations).
- Se um modelo de licença baseado em capacidade não tiver sido habilitado, a capacidade da API do VDS será rastreada como um tipo de capacidade autônomo.Para obter mais informações, consulte [APIs do VizQL Data Service](#vds_apis).

### Resumos do Pulse

A capacidade de resumos do Pulse no TCM, disponível por meio do modelo de licença baseado em capacidade, é o número de resumos agendados que podem ser gerados e enviados em um site durante um período de 24 horas.

**Observação:** os resumos do Pulse não têm limites de capacidade nos modelos de uso baseados em funções.

## Gerenciar capacidade

Clique no botão de seta suspensa abaixo para expandir cada seção.

### Alterações introduzidas pelo gerenciamento de capacidade

Clique no botão de seta suspensa para expandir a seção e ver as alterações introduzidas pelo gerenciamento de capacidade no TCM.

#### Alterações na alocação dos sites

Antes do gerenciamento de capacidade, os locais tinham um conjunto fixo de limites de capacidade.

A partir de maio de 2026 (Tableau 2026.1), certos limites de capacidade serão consolidados em limites no nível do locatário (também chamados de limites de nuvem), oferecendo aos administradores de nuvem a flexibilidade de alocar capacidade entre sites do locatário ou de reservá-la até que seja necessária para sites existentes ou novos.

#### Alterações em Simultaneidade de extração

Antes do gerenciamento de capacidade, os sites com o complemento Advanced Management ou licenciados com Tableau+ ou a edição Enterprise eram criados com 25 atualizações de extração simultâneas.

A partir de maio de 2026 (Tableau 2026.1), todos os novos sites serão provisionados com um limite padrão de 10 atualizações de extração simultâneas.Os administradores de nuvem podem alterar esse padrão.

#### Alterações na simultaneidade de fluxo

Antes do gerenciamento de capacidade, os blocos de recursos de fluxo eram provisionados automaticamente para os sites.

A partir de maio de 2026 (Tableau 2026.1), os blocos de recursos de fluxo são alocados para o locatário.Os administradores de nuvem podem alocar blocos de recursos comprados no site onde são necessários.

**Observações:**

- A página Capacidades só permite que os limites de blocos de recursos adquiridos sejam configuráveis.
- Cada site recebe um bloco de recursos que não pode ser movido para outros sites do locatário.

#### Adição do modelo de licenciamento

Para aumentar a capacidade do Tableau Cloud, você pode habilitar o modelo de licença baseado em capacidade que foi introduzido em julho de 2026 (Tableau 2026.2).O modelo de licença baseado em capacidade, blocos do Viewer baseados em capacidade, substitui a capacidade padrão da edição para os seguintes tipos de capacidade: extrações, APIs de extração, APIs de publicação e assinaturas.No novo modelo, você também obtém capacidade para resumos agendados do Pulse e capacidade de visualizações adicionais.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo de capacidade</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Com base no uso</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Com base na capacidade</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrações</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Padrão:</b>&nbsp;até 15 tarefas simultâneas por locatário</p><p><b>Enterprise:</b> até 25 tarefas simultâneas com 1 tarefa adicional por 10 licenças Creator por locatário</p><p><b>Cloud+, Tableau+:</b> até 50 tarefas com 1 tarefa adicional para cada 5 licenças Creator por locatário</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 tarefas simultâneas por locatário</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">APIs de extração</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Padrão:</b>&nbsp;120 chamadas por hora</p><p><b>Enterprise:</b> 240 chamadas com 1 chamada adicional para cada licença Creator por hora por locatário</p><p><b>Cloud+, Tableau+:</b> 480 chamadas com 2 chamadas adicionais para cada 1 licença Creator por hora por locatário</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chamadas por hora por locatário</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fluxos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Padrão:</b>&nbsp;1 bloco de recursos por site</p><p><b>Enterprise, Cloud+, Tableau+:</b> dependente de blocos de recursos comprados por locatário</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">n/a</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">APIs de publicação</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Padrão:</b>&nbsp;800 chamadas por hora por locatário</p><p><b>Enterprise:</b> 1200 chamadas com 1 chamada adicional para cada 2 licenças Creator por hora por locatário</p><p><b>Cloud+, Tableau+:</b> 2.400 chamadas com 1 chamada adicional para cada 1 licença Creator por hora por locatário</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chamadas por hora por locatário</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Resumos do Pulse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/a</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 chamadas por dia por locatário</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assinaturas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Padrão:</b>&nbsp;até 20 tarefas simultâneas por locatário</p><p><b>Enterprise:</b> até 25 tarefas simultâneas com 1 tarefa adicional para cada 10 licenças Creator por locatário</p><p><b>Cloud+, Tableau+:</b> até 50 tarefas simultâneas com 1 tarefa adicional para cada 5 licenças Creator por locatário</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 tarefas simultâneas por locatário</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizações</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Até 600 chamadas por hora por usuário por site</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Até 600 chamadas por usuário por site</p><p>300 chamadas por hora por locatário</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">APIs do VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 chamadas por cada 1 licença Creator por hora por locatário</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">n/a</td></tr></tbody></table>

### Perguntas frequentes (FAQs)

Clique na seta suspensa para expandir a seção e ver as perguntas frequentes sobre gerenciamento de capacidade.

#### Ainda existem limites de site?

Sim, as capacidades exibidas na página Capacidades são gerenciadas para cada locatário.Isso significa que os limites do site nunca poderão exceder a capacidade disponível para o locatário.As capacidades não exibidas na páginas Capacidades continuam a ser específicas do site e não podem ser realocadas para outros sites no locatário.

#### Quais capacidades posso gerenciar?

Você pode gerenciar as seguintes capacidades no TCM:

- Simultaneidade de extração
- Simultaneidade de assinatura
- Chamadas da API de extração
- Simultaneidade de fluxo
- Chamadas da API de publicação
- Chamadas do VizQL Data Service
- Visualizações (se licenciado com modelo baseado em capacidade)
- Resumos do Pulse (se licenciado com modelo baseado em capacidade)

#### O que posso fazer na página Capacidades?

- Ver as concessões de capacidade no locatário
- Ver a capacidade alocada para os sites no locatário
- Gerenciar e realocar os limites pelos sites no locatário
- Acesse insights e recomendações sobre o uso da capacidade em todos os seus sites no locatário

#### Posso alocar capacidade para sites em que não sou administrador de site?

Sim, a alocação de capacidade é tratada para cada locatário no Tableau Cloud Manager (TCM).Você deve ser um administrador de nuvem para exibir e alocar capacidade em qualquer site do locatário, independentemente de ser ou não um administrador de site no site específico.

#### Como os limites são determinados?

As concessões de capacidade são calculadas com base em sua edição do Tableau e no número de licenças Creator.A partir de julho de 2026, as permissões de capacidade também poderão ser calculadas de acordo com o modelo de licença baseada em capacidade.

#### O que acontece se eu não tiver capacidade suficiente para criar um novo site?

Se não houver capacidade suficiente para criar um novo site com os limites de site padrão definidos, o site será criado com limites mínimos de capacidade, que são definidos pelo Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidade</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite mínimo de capacidade</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de assinatura</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicação&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de fluxo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API do VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizações (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resumos do Pulse (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Se um locatário não tiver capacidade mínima suficiente, você verá um erro de criação de site.Para obter mais informações, consulte a seção [Solução de problemas de gerenciamento de capacidade](#troubleshoot) abaixo.

#### O que acontece quando a capacidade de visualização é excedida?

Quando um site excede sua capacidade de visualização, indicadores serão exibidos no TCM notificando você conforme o uso ultrapassa os limites de aviso e críticos.

Além disso, todos os administradores de nuvem receberão notificações por e-mail em limites específicos, notificando-os sobre seus limites.Você pode esperar receber no máximo um e-mail por hora para cada limite atingido em cada site.

Os indicadores e as notificações por e-mail são projetados para fornecer visibilidade proativa sobre a quantidade de capacidade que foi excedida.Essas notificações foram projetadas para ajudar os administradores de nuvem a monitorar tendências de uso intensivo, permitindo ao mesmo tempo que os sites mantenham a continuidade e o acesso do usuário.

### Personalizar limites do site

Cada site no locatário tem limites de capacidade alocados.Você pode realocar ou modificar os limites de capacidade com base nas necessidades de capacidade de cada site.

1. Faça logon no [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como um administrador de nuvem.
2. No painel de navegação à esquerda, navegue até a página Capacidades.
3. Na página Capacidades, clique no botão Personalizar limites de site.
4. No tipo de capacidade de um site específico, insira um novo limite de capacidade ou clique na seta para cima ou para baixo para ajustar o limite de capacidade.
    
    **Nota:** o valor inserido não pode exceder os limites disponíveis para esse tipo de capacidade específico.

![Imagem da página de configuração “Personalizar limites de site” na página Capacidades do TCM.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_customize_limits.png)

### Alterar limites de capacidade padrão

Cada novo site criado no locatário recebe a alocação de limites de capacidade padrão.Você pode modificar esses limites.

**Nota:** novos sites são criados com capacidade mínima se não houver capacidade padrão suficiente disponível para o site.Sem a capacidade mínima, a criação do site falhará e mostrará um erro até que o administrador da nuvem disponibilize a capacidade movendo-a de sites existentes.Para obter mais informações, consulte [Adicionar, renomear, excluir ou ativar sites](https://help.tableau.com/current/online/pt-br/cloud_manager_sites.htm).

1. Faça logon no [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como um administrador de nuvem.
2. No painel de navegação à esquerda, navegue até a página Capacidades.
3. Na página Capacidades, clique no botão Editar limites padrão do site.
4. No tipo de capacidade, insira um novo limite de capacidade.

![Imagem da página de configuração “Editar limites de site padrão” na página Capacidades do TCM.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_default_limits.png)

## Monitoramento de gerenciamento de capacidade

Você pode usar os registros de eventos chamados de [Registro de atividade](https://help.tableau.com/current/online/pt-br/activity_log_overview.htm) para monitorar alterações de alocação de capacidade.Por exemplo, você pode consultar os seguintes tipos de eventos:

- `[site_capacity_change](https://help.tableau.com/current/online/pt-br/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/pt-br/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Solução de problemas de gerenciamento de capacidade

Use esta seção para ajudar a solucionar de gerenciamento de capacidade no TCM.

### Não é possível adicionar um novo site

Ao adicionar um site ao seu locatário, você vê o seguinte erro:

_“O site não pôde ser criado porque não há capacidade disponível. Edite os limites de site padrão ou personalize os limites de nuvem e tente novamente.”_

Esse problema pode ocorrer quando não há capacidade mínima suficiente disponível para criar o novo site. Cada site no locatário requer uma alocação mínima de capacidade para ser executado. Para resolver esse problema, revise a tabela de limites mínimos de capacidade (que são definidos pelo Tableau) e disponibilize mais capacidade para o novo site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidade</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite mínimo de capacidade</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extração</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de assinatura</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicação&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultaneidade de fluxo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API do VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizações (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resumos do Pulse (se licenciado com modelo baseado em capacidade)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Para disponibilizar mais capacidade, considere transferir a capacidade de outros locais para disponibilizar mais capacidade não alocada.

1. Faça logon no [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como um administrador de nuvem.
2. No painel de navegação à esquerda, navegue até a página Capacidades.
3. Na página Capacidades, clique no botão Personalizar limites de site.
4. Identifique o site e os tipos de capacidade mais livres que você pode disponibilizar.
5. Insira um valor ou selecione o botão de seta para baixo próximo ao tipo de capacidade para reduzir o limite de capacidade.
6. Quando terminar, clique em Salvar.

Depois de disponibilizar alguma capacidade personalizando os limites de capacidade, adicione o novo site novamente. Para obter mais informações sobre como adicionar sites, consulte [Adicionar, renomear, excluir ou ativar sites](https://help.tableau.com/current/online/pt-br/cloud_manager_sites.htm).

### Mensagem de redução de limites de site

Quando o painel de gerenciamento de capacidade na página Capacidades exibe um indicador vermelho (erro) e a coluna Recomendação exibe a mensagem “Reduzir os limites de site”, os limites de site agregados excedem os limites do locatário, também conhecidos como limites de nuvem.

![](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

O motivo causador mais comum desse problema é quando a quantidade de licenças Creator muda e deve ser resolvida imediatamente para evitar problemas de conformidade.Para resolver esse problema, você pode mover a capacidade dos sites acima do limite realocando a capacidade seguindo as etapas descritas em [Capacidade gerenciada no Tableau Cloud Manager](#customize).

![Imagem da página Personalizar limites de site mostrando vários sites cuja capacidade não está em conformidade.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Observação:** se, após a personalização dos limites, as alocações totais do site continuarem a exceder os limites do seu locatário, será solicitado que você reduza as capacidades aos seus limites mínimos.Depois de aceitar os limites mínimos, você pode ajustar a capacidade entre seus sites, respeitando os limites disponíveis no nível do locatário, ao retornar à página Personalizar limites do site.

![Imagem da caixa de diálogo Redefinir para os limites mínimos do site.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_troubleshoot_reset_limits.png)

### Atualizar erros da API de capacidade

Quando você usa o método da API REST [Atualizar capacidades](https://help.tableau.com/current/api/cloud-manager/pt-br/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) para realocar limites programaticamente, é possível encontrar falhas de atualização caso a solicitação tente alocar mais do que a capacidade disponível ou menos que o limite mínimo definido pelo Tableau.

A API pode retornar os seguintes códigos de erro e mensagens:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Para resolver os erros de atualização 207:**

1. Consulte a resposta de erro para identificar quais tipos de capacidade excederam os limites.
2. Verifique os limites disponíveis no nível do tenant na página de Capacidades do TCM antes de realizar chamadas de API.
3. Certifique-se de que as alocações do site não excedam os limites do locatário.

**Para resolver os erros de atualização 400:**

- Certifique-se de que esteja atualizando as capacidades de um site ativo.Atualizações de capacidade para um site com status suspenso não são aceitas.

### Excesso de notificações por e-mail

Você recebe muitas notificações por e-mail “Ação necessária: a capacidade de visualização em 150% excede o limite para '<site\_name>'”.

Se um site exceder sua capacidade de visualização, notificações por e-mail serão enviadas conforme o uso ultrapassa limites específicos.Essas notificações são limitadas a um e-mail por hora, por limite atingido, por site.Se você receber essas notificações com muita frequência, considere realocar a capacidade entre sites ou comprar blocos do Viewer baseados em capacidade adicionais para oferecer melhor suporte ao uso de suas visualizações.

Para realocar a capacidade, consulte [Personalizar limites do site](#custom).Para adquirir blocos do Viewer baseados em capacidade, entre em contato com o gerente de conta do Tableau (se disponível).