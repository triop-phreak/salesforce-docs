---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d416681a12817d82be99f0f6f02ed6236219a112847d79bb432dc84633fc6e7c
title: Criação de fluxos do Tableau Prep
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58602369f6c95997d88487d29648a3465234e5dd59691f4d9003d0ba186345b5
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Pular para o conteúdo principal](#main-content)

# Criação de fluxos do Tableau Prep

O processo de criação de fluxo do Tableau Prep fornece a experiência interativa de fluxo do Prep no navegador, que permite que os usuários criem e interajam com fluxos no Tableau Server para limpar e preparar dados. Para obter mais informações, consulte [Criar e interagir com fluxos na Web](https://help.tableau.com/current/server-linux/pt-br/web_author_flows.htm). Adicionado na versão 2020.4.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de Tableau Prep Flow Authoring é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do Tableau Prep Flow Authoring são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

A criação do fluxo do Tableau Prep está ativada por padrão. Ela usa estes componentes:

- **Serviço de fluxo de preparação do Tableau**: usado pela Criação de fluxo do Tableau Prep para consulta de fontes de dados. Por padrão, ele é habilitado automaticamente em um nó que tenha a Criação de fluxo do Tableau Prep habilitada.
- **Processador de dados**: o processador de dados cria extrações de dados e consultas de processos. Por padrão, ele é habilitado automaticamente em um nó que tenha a Criação de fluxo do Tableau Prep habilitada.
- **Gateway**: o processo do Gateway controla todas as solicitações dos navegadores para o Tableau Server, o Tableau Desktop e outros clientes. Por padrão, ele é habilitado automaticamente em um nó que tenha a Criação de fluxo do Tableau Prep habilitada.

## Recomendações de desempenho e escala

A criação de fluxo do Tableau Prep pode exigir muita CPU e RAM. Recomenda-se monitorar o servidor e ajustar sua implantação conforme necessário, isolando a criação do fluxo em um nó separado ou adicionando recursos do servidor.

### Isolar a criação de fluxo autor em um nó separado

Executar a criação de fluxo do Tableau Prep em um nó separado isolará os fluxos de trabalho de outras cargas de trabalho do Tableau. Se você tem um servidor ocupado com muitas atualizações de extração, muita edição e exibição de visualizações e não quer causar interrupção nessa carga de trabalho, então é recomendável isolar a criação de fluxo do Prep em seu próprio nó de servidor. Isso significa que toda a edição de fluxo é direcionada para um nó dedicado. Para obter mais informações, consulte [Configurar nós](https://help.tableau.com/current/server-linux/pt-br/config_nodes.htm).

**Observação:** a criação na Web do Prep usa serviços compartilhados como o Servidor de aplicativo (VizPortal), o repositório PostgreSQL, o Servidor de cache e o Hyper. Se esses serviços já estiverem no limite, eles também podem precisar de recursos adicionais devido à carga adicional da criação na Web do Prep. Para que a Criação na Web do Prep funcione, o servidor de cache deve estar em execução no nó de menor numeração onde está configurado. Por exemplo, se o servidor de cache estiver configurado nos nós 2, 3 e 4, mas estiver inativo no nó 2, a Criação na Web do Prep não funcionará. Para obter mais detalhes, consulte [O servidor de cache não está em execução no nó de menor numeração](https://help.salesforce.com/s/articleView?id=003962421&type=1) na base de dados de conhecimento.

Se você estiver executando o Tableau Server em um cluster de vários nós, poderá dedicar um ou mais nós para a execução do Processador em segundo plano. Usando o processo do Processador em segundo plano, você pode isolar cargas de trabalho em segundo plano, como Tableau Prep Conductor, de todas as suas cargas de trabalho interativas, como a Criação de fluxo do Prep e VizQL Server. Para obter mais informações, consulte [Processos do Processador em segundo plano do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_backgrounder.htm) e [Gerenciamento de carga de trabalho por meio das funções de nó](https://help.tableau.com/current/server-linux/pt-br/server_node_roles.htm)

Para obter implantações de núcleo e baseadas no usuário, é altamente recomendável que pelo menos um nó seja dedicado aos fluxos para melhor desempenho. Embora você possa executar fluxos em qualquer núcleo de servidor licenciado, as compras de núcleos de recursos adicionais devem apenas executar o Tableau Prep Conductor, e não extrair atualizações ou processos VizQL.

### Adicionar recursos

À medida que você precisar de mais recursos, é possível adicionar mais nós ao ambiente de servidor. Ao planejar seus nós, vários fatores podem influenciar a decisão sobre quanto hardware adicional você precisa alocar.

 O principal a ser considerado ao planejar seus nós é o seguinte:

- O número de usuários simultâneos ou sessões simultâneas que você espera durante os horários de pico. O número de sessões simultâneas por usuário pode ser definido usando a opção TSM `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).
- O número de nós de entrada de dados que seus fluxos têm em média, bem como a quantidade de dados que eles têm. O limite máximo de amostragem de linha pode ser definido usando a opção TSM `maestro.app_settings.sampling_max_row_limit`. Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).
- A complexidade dos fluxos que estão sendo criados e o número de nós. Em geral, tipos de nó como uniões de colunas e linhas, agregados e tabelas dinâmicas exigirão mais recursos.

### Licenciar ofertas adicionais

Licenças adicionais de Data Management e Advanced Management são necessárias para configurar nós.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>OFERTA</th><th>Permite que você:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span></td><td><p>Configure um nó para executar apenas fluxos ou configure um nó para executar todas as tarefas, exceto fluxos. O Tableau Prep Conductor deve estar em execução no nó.</p><p>A licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span> inclui Tableau Prep Conductor, que permite agendar e rastrear fluxos. Ela é para uma única implantação do Tableau Server, que pode ser baseada em funções ou em núcleo.</p><p>Como Creator, <span class="mc-variable Variables.DM_sku variable">Data Management</span> não é necessário para criar e editar fluxos diretamente em seu servidor.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Configure onde os diferentes tipos de cargas de trabalho são processados por meio de regras de nó. Por exemplo, você pode executar fluxos em um nó e assinaturas e alertas em outro nó.</td></tr></tbody></table>

## Topologia e configuração

Para tornar a criação de fluxo do Tableau Prep altamente disponível, configure duas instâncias da criação de fluxo do Tableau Prep Flow em nós ao habilitá-lo.

Veja a seguir o exemplo de uma configuração em dois nós:

![Exemplo de uma configuração em dois nós](/tableau/current/pt-br/server-linux/pt-br/Img/prep_flow_authoring_config2.png)

Veja a seguir o exemplo de uma página de status de configuração em dois nós:

![Exemplo de status de uma configuração em dois nós](/tableau/current/pt-br/server-linux/pt-br/Img/prep_flow_authoring_status2.png)

Veja a seguir o exemplo de uma configuração em quatro nós:

![Exemplo de uma configuração em dois nós](/tableau/current/pt-br/server-linux/pt-br/Img/prep_flow_authoring_config4.png)

Veja a seguir o exemplo de uma página de status de configuração em quatro nós:

![Exemplo de status de uma configuração em dois nós](/tableau/current/pt-br/server-linux/pt-br/Img/prep_flow_authoring_status4.png)