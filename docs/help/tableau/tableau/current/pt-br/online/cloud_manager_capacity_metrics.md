---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d24ffed261e0505578a5aa627e375669fd2935f21795b64204cb767666bdc1e4
title: Métricas de capacidade no Tableau Cloud Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a57058d868047d316f93110b1006c15d99c5b78079a240e9536b401c7d645c7e
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Pular para o conteúdo principal](#main-content)

# Métricas de capacidade no Tableau Cloud Manager

As métricas de capacidade no Tableau Cloud Manager (TCM) fornecem aos administradores de nuvem visibilidade sobre como os recursos de capacidade do site estão sendo consumidos ao longo do tempo. Elas ajudam a identificar quando um site está se aproximando de seus limites, a entender se o uso elevado é um padrão regular ou um evento isolado e a decidir se a capacidade precisa ser realocada.

Você pode revisar e monitorar as métricas de capacidade em dois locais no TCM:

- **Página Capacidades:** mostra dados de consumo das últimas 24 horas para todos os sites do locatário.
- **Página Métricas de capacidades:** mostra dados de tendência mais detalhados nas últimas 24 e 48 horas para um site específico, incluindo métricas adicionais de simultaneidade.

## Métricas de capacidade na página Capacidades

A página Capacidades mostra uma exibição de alto nível da alocação de recursos e do consumo em todos os sites do locatário. Os dados mostrados refletem as últimas 24 horas.

O painel de gerenciamento de capacidade na página Capacidades mostra quanto da capacidade disponível está alocada para cada site e quanto está sendo consumido no momento. Cada linha de site mostra os valores de uso ao lado de seu limite configurado por tipo de capacidade. O consumo é destacado com indicadores amarelos ou laranja quando o consumo atinge Tableau limites definidos.

Para obter mais informações sobre esses indicadores, consulte a seção [Indicadores de aviso, críticos e de erro](#indicators) abaixo.

## Métricas de capacidade na página Métricas de capacidades

A página Métricas de capacidades mostra dados de consumo mais detalhados para um site específico, cobrindo as últimas 24 e 48 horas. Esse período de tempo adicional ajuda a distinguir entre picos isolados e uma tendência em potencial.

Para acessar a página Métricas de capacidades:

1. Faça logon no [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como um administrador de nuvem.
2. No painel de navegação à esquerda, navegue até a página Capacidades.
3. No painel de gerenciamento de capacidade, clique no site para o qual deseja revisar as métricas.
    
    ![Imagem da página Métricas de capacidades TCM.](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_homepage_metrics.png)

**Nota:** você pode usar várias ferramentas de administração e logs de atividade, juntamente com dados de métricas de capacidade, para correlacionar atividades específicas em seu site com o consumo geral da capacidade dele. Esse tipo de informação está disponível para simultaneidade de extração, simultaneidade de assinatura e simultaneidade de fluxo.

As métricas a seguir estão disponíveis dependendo do tipo de capacidade.

### Métricas de capacidade de simultaneidade

As métricas de capacidade de simultaneidade se aplicam a tarefas em segundo plano: simultaneidade de atualização de extração, simultaneidade de assinatura e simultaneidade de fluxo. Elas medem a duração da capacidade de tarefas simultâneas de um site que foi usada totalmente.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métricas de capacidade</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrições</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">O que indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultaneidade máxima sustentada</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A maior porcentagem de tempo dentro de um período de uma hora na qual a capacidade de simultaneidade foi usada totalmente.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Destaca o pico de consumo ou uma capacidade insuficiente.<p><b>Importante:</b> um valor de simultaneidade máximo sustentado maior que 0% indica que a capacidade máxima de simultaneidade foi atingida em algum momento. Porcentagens mais altas significam que o consumo máximo ocorreu de forma sustentada, o que pode afetar o tempo de conclusão da tarefa e o fornecimento de dados atualizados aos usuários.</p><p><b>Exemplo</b><br>Vamos supor que seu site tenha 500 tarefas de assinatura que serão executadas na segunda-feira, às 9h. Como todas as 500 assinaturas são enviadas para execução ao mesmo tempo, a simultaneidade máxima é atingida. À medida que cada assinatura é enviada, uma nova substitui, mantendo o limite de simultaneidade totalmente usado por 30 minutos consecutivos. Após 30 minutos, a simultaneidade máxima não é mais usada, e as demais assinaturas são concluídas. Ao verificar as métricas de capacidade de assinaturas, você vê 50% na métrica de capacidade, porque em 30 de 60 minutos em uma determinada janela de uma hora, a simultaneidade de assinatura foi totalmente utilizada.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultaneidade sustentada mediana</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">O valor da mediana da porcentagem de tempo dentro de um período de uma hora em que a capacidade de simultaneidade foi totalmente usada.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Omite exceções e reflete a carga típica no sistema. Use esta métrica para entender se a alta simultaneidade é normal ou uma exceção.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Simultaneidade média sustentada</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">O valor da média da porcentagem de tempo dentro de um período de uma hora em que a capacidade de simultaneidade foi totalmente usada.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sensível a exceções; reflete a tendência de carga geral no sistema. Compare com a mediana para identificar se os picos estão distorcendo a média.</td></tr></tbody></table>

### Métricas de uso

As métricas de capacidade de uso se aplicam a tipos de capacidade limitada por taxa: APIs de extração, APIs de publicação e APIs do VizQL Data Service (VDS). Eles medem quanto tempo da sua permissão de chamada de API por hora foi usado.

No modelo de licença baseada em capacidade, as métricas de capacidade de uso incluem visualizações (incluindo chamadas de API de VDS) e resumos do Pulse. As métricas de capacidade de visualizações medem quanto da sua cota de chamadas por hora já foi utilizada. As métricas de capacidade de resumos do Pulse medem quanto da sua cota diária de chamadas já foi utilizada.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métricas de capacidade</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrições</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">O que indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Uso máximo da capacidade</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">O maior percentual de capacidade utilizada no período de uma hora.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Destaca altas taxas de chamada ou capacidade insuficiente. Valores altos podem indicar que as chamadas correm risco de falhar.</td></tr></tbody></table>

## Indicadores de aviso, críticos e de erro

As páginas Capacidades e Métricas de capacidades usam destaques para ajudar você a identificar rapidamente quais sites e capacidades precisam de atenção. Os intervalos de limite que acionam um indicador dos tipos de simultaneidade e da capacidade de uso são diferentes.

**Observação:** os indicadores de aviso, críticos e de erro na página Capacidades cobrem as últimas 24 horas. Os indicadores na página Métricas de capacidade são exibidos apenas no cartão de métricas de capacidade das últimas 24 horas, não no cartão de métricas de capacidade das últimas 48 horas.

### Indicador amarelo - aviso

![Imagem do indicador amarelo (aviso).](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_indicator_yellow.png)

- **Tipo de capacidade de simultaneidade:** um indicador amarelo (aviso) é exibido quando o uso de um site de um tipo de capacidade específico atinge 50%-75% da saturação sustentada. Este é um sinal precoce de que o site está sob uma carga significativa.
- **Tipo de capacidade de uso:** um indicador amarelo (aviso) é exibido quando o consumo de um site para um tipo de capacidade atinge 85%-99% do limite alocado. Este é um sinal precoce de que o site está fazendo um alto volume de chamadas e se aproximando do limite de taxa.

Ao ver esses indicadores, considere revisar a seção [Quando você vê os indicadores aviso, crítico ou erro](#indicators_next_steps) abaixo.

### Indicador laranja - crítico

![Imagem do indicador laranja (crítico).](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_indicator_orange.png)

- **Tipo de capacidade de simultaneidade:** um indicador laranja (crítico) é exibido quando o uso de um site de um tipo de capacidade específico atinge 76%-100% da saturação sustentada. Nesse nível, é provável que ocorram atrasos impactantes nas tarefas em segundo plano e os usuários correm um alto risco de receber dados obsoletos.
- **Tipo de capacidade de uso:** um indicador laranja (crítico) é exibido quando o consumo de um site atinge 100% do limite alocado. Isso significa que o site esgotou totalmente sua capacidade disponível para esse tipo. Quando isso acontece, as chamadas podem atrasar ou falhar, o que pode causar quedas para os usuários.

Quando você vê esses indicadores, é altamente recomendável revisar a seção [Quando você vê os indicadores aviso, crítico ou erro](#indicators_next_steps) abaixo.

### Indicador vermelho - erro

![Imagem do indicador vermelho (erro).](/tableau/current/pt-br/online/pt-br/Img/tcm_ccm_indicator_red.png)

- **Todos os tipos de capacidade:** um indicador vermelho (erro) é exibido quando os limites do site no agregado excedem os limites do locatário. Isso pode ocorrer quando há alterações na quantidade de licenças Creator, o que causa problemas de conformidade. Esse problema deve ser resolvido imediatamente com a realocação da capacidade. Para obter mais informações, consulte [Mensagem de redução de limites de site](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Quando você vê os indicadores aviso, crítico ou erro

Quando você vir alertas amarelos, laranjas ou vermelhos no painel de gerenciamento de capacidade, verifique a coluna Recomendações.

Sites com Revisar limites do site são candidatos à realocação de capacidade. Ao realocar uma capacidade, considere o seguinte:

- Clique no nome do site para abrir a página Métricas de capacidade e ver uma exibição mais detalhada.
- Para ver um site específico, clique no menu Ações e selecione Personalizar limites do site. Para obter mais informações, consulte [Capacidade gerenciada no Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity.htm#allocate).

Os sites com Reduzir limites do site devem ter os limites de capacidade destacados reduzidos. Para obter mais informações, consulte [Capacidade gerenciada no Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity.htm#reduce_limits). Para reduzir os limites de capacidade, consulte [Capacidade gerenciada no Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_capacity.htm#allocate).