---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 492b5eb7a493c5500264bd422128bff26770f4d8562a59e739ff36be98628e55
title: Relacionar os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/relate_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/relate_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f417f39e34e850d412aa6108fe171b0171b47a06e012b5559595835db5e03298
description: Relate tables to combine data from multiple tables for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Relacionar os dados

As relações são uma forma dinâmica e flexível de combinar dados de várias tabelas para análises. Uma relação descreve como duas tabelas estão relacionadas entre si, com base nos campos comuns, mas não mescla as tabelas. Quando uma relação é criada entre tabelas, as tabelas permanecem separadas, mantendo seu nível individual de detalhe e domínios.

Pense em uma relação como um contrato entre duas tabelas. Quando você está criando uma visualização com campos dessas tabelas, o Tableau traz dados dessas tabelas usando esse contrato para criar uma consulta com as uniões de colunas apropriadas.

**Saiba mais**: a capacidade de combinar os dados usando relacionamentos é uma característica importante dos novos recursos de modelagem de dados do Tableau. Para obter mais informações, consulte [Alterações nas fontes de dados e análises](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_whatschanged.htm). Saiba mais sobre como as relações funcionam nessas publicações no blog do Tableau:

- [Relações, parte 1: apresentação da nova modelagem de dados no Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relações, parte 2: dicas e truques](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relações, parte 3: fazer perguntas em várias tabelas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Assista a um vídeo**: para obter uma introdução ao uso de relações no Tableau, assista a este vídeo de 5 minutos.

**Observação**: a interface para edição de relacionamentos mostrada neste vídeo difere um pouco da versão atual, mas tem a mesma funcionalidade.

[O Action Analytics](https://action-analytics.com/library/) também fornece pddcasts de vídeo úteis sobre o uso de relacionamentos no Tableau. Para obter uma introdução, consulte [Por que o Tableau inventou os relacionamentos?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Selecione "Podcast de vídeo" na [Biblioteca](https://action-analytics.com/library/) do site Action Analytics para ver outros podcasts.

## O que são relações?

As relações são as linhas de conexão flexíveis criadas entre as tabelas lógicas na fonte de dados. Algumas pessoas carinhosamente chamam as relações de "noodles", mas nos referimos a elas como "relações" em nossa documentação de ajuda.

Recomenda-se o uso de relacionamentos como uma primeira abordagem para combinar os dados, pois isso torna a preparação e a análise de dados mais fáceis e intuitivas. [Usar as uniões somente quando você realmente precisar](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

As relações oferecem várias vantagens em comparação ao uso de uniões de colunas para dados de várias tabelas:

- Não é necessário configurar os [tipos de união de colunas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_relationships_learnmorepage.htm#where-did-joins-go) entre as tabelas. Você só precisa selecionar os campos para definir a relação.
- As tabelas relacionadas permanecem separadas e distintas; elas não são mescladas em uma única tabela.
- As relações usam uniões de colunas, mas são automáticas. O Tableau seleciona automaticamente os tipos de união de colunas com base nos campos usados na visualização. Durante a análise, o Tableau ajusta os tipos de união de colunas de forma inteligente e preserva o nível nativo de detalhe nos dados.
- O Tableau usa relações para gerar as agregações corretas e as uniões de colunas apropriadas durante a análise, com base no contexto atual dos campos em uso em uma planilha.
- Várias tabelas em diferentes níveis de detalhe são compatíveis em uma única fonte de dados. É possível criar modelos de dados com mais tabelas e reduzir o número de fontes de dados necessárias para criar uma visualização.
- Os valores de medida sem correspondência não são descartados (não há perda acidental de dados).
- Usar relacionamentos de problemas de duplicação e filtragem de dados que às vezes podem resultar de uniões de colunas.
- O Tableau gera consultas apenas para os dados relevantes para a exibição atual.
- É possível relacionar fontes de dados publicadas.

Para obter mais informações relacionadas, consulte:

- [Usar relações para análise de dados de várias tabelas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_normalized.htm)
- [Como as relações diferem das uniões de colunas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_relationships_learnmorepage.htm)
- [Como funciona a análise para fontes de dados de várias tabelas que usam relacionamentos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_analysis_overview.htm)
- [Não tenha medo de relacionamentos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_dont_be_scared.htm)

## Requisitos para relações

- Ao relacionar tabelas, os campos que definem as relações devem ter o mesmo tipo de dados.
- Não é possível definir relações com base em campos geográficos.
- Relações circulares não são aceitos no modelo de dados.

Os fatores que limitam os benefícios do uso de tabelas relacionadas são:

- Dados sujos em tabelas (ou seja, tabelas que não foram criadas com um modelo bem estruturado em mente e contêm uma mistura de medidas e dimensões em várias tabelas) podem tornar a análise de várias tabelas mais complexa.
- O uso de filtros da fonte de dados limita a capacidade de o Tableau fazer a separação de união nos dados. A separação de união é um termo que se refere ao modo como o Tableau simplifica as consultas, removendo uniões de colunas desnecessárias.
- As tabelas com muitos valores sem correspondência entre relações.
- No Tableau versão 2024.2 e posterior, você pode modelar dimensões compartilhadas e usar várias tabelas base usando relacionamentos multifatos. Para obter mais informações, veja [Sobre modelos de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm), [Quando usar um modelo de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_when_to_use.htm), e [Construa um modelo de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm).

### Dados que não podem ser relacionados

A maioria dos tipos de conexão relacional é completamente compatível. Cubos, SAP HANA (com atributo OLAP), JSON e Google Analytics estão limitados a uma única tabela lógica no Tableau 2020.2. Os procedimentos armazenados só podem ser usados em uma única tabela lógica.

Incompatíveis

- Os bancos de dados de cubo não são compatíveis com a nova camada lógica. Conectar-se a um cubo oferece a mesma experiência que as versões anteriores à versão 2020.2.
- Procedimentos armazenados: não são compatíveis com federação, relações ou uniões de colunas. São representados em uma única tabela lógica e não permitem abrir o canvas União de colunas/União de linhas (camada física).
- Splunk: não é compatível com uniões de colunas à esquerda (e, portanto, relações de tabelas lógicas).
- JSON: não é compatível com federação, SQL personalizado, uniões de colunas ou relações (apenas uniões de linhas).
- Fontes de dados de dados que não são compatíveis com cálculos de LOD. Para obter mais informações, consulte [Restrições de fonte de dados para expressões de nível de detalhe](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_lod_constraints.htm).

Suporte limitado

- Salesforce e WDC Standard Connections: são representadas como tabelas com união de colunas dentro de uma tabela lógica. No momento, adicionar essas conexões é compatível apenas para fontes de dados de uma única tabela lógica. As conexões padrão não podem unir colunas em uma tabela existente.
- SAP HANA: no momento, não é compatível com relações de tabelas lógicas quando a conexão possui o conjunto de atributos OLAP.

**Limitações mínimas**

- As conexões virtuais são compatíveis com relacionamentos, mas nem sempre podem sugerir automaticamente em quais campos se relacionar. Você pode precisar configurar relacionamentos manualmente se estiver usando conexões virtuais.

## Criar e definir relações

Para um único modelo de tabela base, depois de arrastar a primeira tabela para a tela de nível superior da fonte de dados, cada nova tabela arrastada para a tela deve estar relacionada a uma tabela existente. Quando você cria relações entre tabelas na camada lógica, está criando o modelo de dados para sua fonte de dados.

Na versão 2024.2 e posteriores: para vários modelos de tabela base, cada nova tabela adicionada ao modelo deve estar relacionada em pelo menos uma árvore de tabela base. Para obter mais informações, veja [Construir um modelo de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm).

### Criar uma relação

Crie relações na camada lógica da fonte de dados. Esta é a exibição padrão da tela que você vê na página Fontes de dados.

As etapas deste tópico abordam especificamente como configurar relacionamentos para um modelo de tabela base único.

na versão 2024.2 e posterior, você pode construir um modelo de tabela base única ou um modelo de tabela base múltipla. Para obter informações sobre como criar relação de vários fatos com diversas tabelas base, consulte [Construir um modelo de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm).

1. Arraste uma tabela para a tela.
    - Para um modelo de tabela base única: a primeira tabela adicionada à tela se torna a tabela base. Todas as outras tabelas que você adicionar estarão relacionadas a essa tabela.
    - Para um modelo de tabela base múltipla: você precisará decidir quais tabelas são tabelas base. Para criar outra tabela base, arraste uma tabela do painel esquerdo e solte em Nova tabela base. Para obter mais informações, veja [Construir um modelo de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm).
2. Arraste outra tabela para a tela. Quando você vir a "noodle" entre as duas tabelas que deseja relacionar, solte a tabela.
    
    As configurações de relacionamento são abertas abaixo da tela no painel Detalhes da tabela. O Tableau tenta criar automaticamente a relação com base nas restrições de chave existentes e nos campos correspondentes para definir a relação. Se não for possível determinar os campos correspondentes ou se houver correspondência de vários campos entre as tabelas, você precisará definir o relacionamento manualmente.
    
    **Para alterar os campos**: selecione um par de campos e uma lista de campos abaixo para definir um novo par de campos correspondentes.
    
    **Para adicionar vários pares de campos**: depois de selecionar o primeiro par, selecione **Fechar** e, depois, selecione **Adicionar mais campos**.
    
    Se nenhuma restrição for detectada, uma relação **Muitos para muitos** será criada e a integridade referencial será definida como **Alguns registros correspondem**. Essas configurações padrão são uma escolha segura e fornecem o máximo de flexibilidade para sua fonte de dados. As configurações padrão aceitam uniões de colunas externas completas e otimizam as consultas agregando dados de tabela antes de formar as uniões de colunas durante a análise. Todos os dados de coluna e de linha em cada tabela se tornam disponíveis para análise.
    
    Em muitos cenários analíticos, o uso de configurações padrão para uma relação fornece todos os dados necessários para análise. O uso de uma relação de muitos para muitos funcionará mesmo que os dados sejam de muitos para um ou de um para um. Se você conhece a cardinalidade específica e a integridade referencial dos dados, pode ajustar as [configurações Opções de desempenho](https://help.tableau.com/current/public/desktop/pt-br/datasource_relationships_perfoptions.htm) para descrever os dados com mais precisão e otimizar como o Tableau consulta o banco de dados.
3. Adicione mais tabelas seguindo as mesmas etapas, conforme necessário.
    
    ![Processo de arrastar tabelas para o canvas ](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_createrelationship.gif)
4. (Opcional) Use o botão **Adicionar fonte de dados publicada** para trazer fontes de dados publicadas adicionais para relação. Disponível no Tableau 2026.2 e posterior.

Depois de criar sua fonte de dados relacionada de várias tabelas, você pode mergulhar na exploração desses dados. Para obter mais informações, consulte [Como funciona a análise para fontes de dados que usam relacionamentos](https://help.tableau.com/current/public/desktop/pt-br/datasource_multitable_analysis_overview.htm) e [Solucionar problemas de análise de várias tabela](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_análise_overview.htm#troubleshooting-multitable-análise).

**Observação**: o conector do Salesforce não oferece suporte a operadores de desigualdade.

### Adicionar tabelas relacionadas

Quando tiver uma tabela na tela, você poderá clicar com o botão direito nessa tabela para abrir seu menu. Se o Tableau conseguir detectar tabelas relacionadas com base nas chaves externas em seu banco de dados, duas opções estarão disponíveis:

- **Localizar e adicionar tabelas diretamente relacionadas (#)** - isso só adicionará tabelas que tenham uma relação com a tabela atual.
- **Localizar e adicionar todas as tabelas relacionadas** - isso adicionará tabelas que têm uma relação com a tabela atual e qualquer downstream adicional com o qual elas estejam relacionadas também.

Se você não vir essas opções, o Tableau não poderá detectar automaticamente as relações para você e será necessário adicionar manualmente suas tabelas.

As relações criadas automaticamente podem ser editadas e modificadas como qualquer relação manual.

### Mover uma tabela para criar uma relação diferente

Para mover uma tabela, arraste-a ao lado de uma tabela diferente. Passe o cursor do mouse sobre uma tabela, selecione a seta e selecione **Mover**.

![Processo de adicionar uma tabela ao canvas e movê-la para criar uma relação com uma tabela diferente](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_moverelationship.gif)

**Dica:** arraste uma tabela sobre a parte superior de outra tabela para substituí-la.

### Alterar a tabela raiz ou base do modelo de dados

Você pode trocar a tabela raiz ou a tabela base por outra tabela downstream. Clique com o botão direito do mouse em outra tabela lógica no modelo de dados e selecione Trocar com raiz ou Trocar com tabela base (nome da tabela) para fazer a alteração.

### Remover uma tabela de uma relação

Para mover uma tabela, passe o cursor do mouse sobre uma tabela, selecione a seta e selecione **Remover**.

![Processo de remoção de uma tabela do canvas](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_removerelationship.gif)

Excluir uma tabela na tela exclui também automaticamente seus descendentes relacionados.

### Exibir uma relação

Passe o cursor do mouse sobre a linha de relação (noodle) para ver os campos correspondentes que a definem. Você também pode passar o cursor do mouse sobre qualquer tabela lógica para ver o que ela contém.  
  
![processo de passar o cursor mouse sobre uma tabela para mostrar como as tabelas estão relacionadas entre si](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_tooltips.gif)  

### Editar uma relação

Selecionar uma linha de relação para abrir as configurações de relação no painel Detalhes da tabela. É possível adicionar, alterar ou remover os campos usados para definir a relação. Adicione mais pares de campo para criar uma relação composta.

- Para adicionar vários pares de campos: depois de selecionar o primeiro par, selecione **Fechar** e, depois, selecione **Adicionar mais campos**.  
      
    ![Processo de edição de relacionamento padrão com outro diferente](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_editfields.gif)

### Dicas sobre como criar relações

- A primeira tabela que você arrasta para a tela torna-se a tabela raiz ou base para o modelo de dados na fonte de dados. Depois de arrastar a tabela base, você pode arrastar mais tabelas em qualquer ordem. Será necessário considerar quais tabelas devem estar relacionadas entre si e os pares de campo correspondentes que você define para cada relação.
- Antes de começar a criar relações, a visualização dos dados da fonte de dados antes ou durante a análise pode ser útil para dar uma noção do escopo de cada tabela. Para obter mais informações, consulte [Visualizar dados subjacentes](https://help.tableau.com/current/public/desktop/pt-br/inspectdata_viewdata.htm). Você também pode usar Exibir dados para ver os dados subjacentes de uma tabela quando uma relação é inválida.
- Se você estiver trabalhando com dados em um esquema em estrela, pode ser útil usar relacionamentos de vários fatos. Para obter mais informações, consulte [Sobre modelos de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm)
- Cada relação deve conter pelo menos um par de campos correspondentes. Adicione vários pares de campo para criar uma relação composta. Os pares correspondentes devem ter o mesmo tipo de dados no banco de dados subjacente. Alterar o tipo de dados na página Fonte de dados não altera esse requisito. O Tableau ainda usará o tipo de dados no banco de dados para consultas.
- Elas não podem ser baseadas em campos calculados. Você também pode especificar como os campos devem ser comparados com operadores, quando você define a relação.
- Excluir uma tabela na tela exclui também automaticamente seus descendentes relacionados.
- Você pode trocar a tabela raiz (versão 2020.2 a 2024.1) ou uma tabela base (versão 2024.2 e posterior) por outra tabela downstream. Clique com o botão direito do mouse em outra tabela lógica no modelo de dados e selecione Trocar com raiz ou Trocar com tabela base (nome da tabela) para fazer a alteração.

## Validar relações na fonte de dados

Você tem várias opções para validar o modelo de dados para análise. À medida que você cria o modelo para a fonte de dados, recomendamos acessar a planilha, selecionar essa fonte de dados e criar uma visualização, para explorar contagens de registros, valores sem correspondência, nulos ou valores de medida repetidos. Tente trabalhar com campos em diferentes tabelas para garantir que tudo fique como você espera.

O que você deve analisar:

- Suas relações estão no modelo de dados que usa os campos de correspondência corretos para as tabelas?
- Quais são os resultados de arrastar diferentes dimensões e medidas para a exibição?
- Você está vendo o número esperado de linhas?
- Relações compostas tornariam a relação mais precisa?
- Se algumas [configurações de Opções de desempenho](https://help.tableau.com/current/public/desktop/pt-br/datasource_relationships_perfoptions.htm) foram alteradas nas configurações padrão, os valores na visualização são os esperados? Caso contrário, verifique as configurações ou redefina para o padrão.

Opções para validar as relações e o modelo de dados:

- Cada tabela inclui uma contagem de registros, como um campo chamado _TableName(Count)_ no nível de detalhe para essa tabela. Para ver a contagem de uma tabela, arraste o campo Contagem para a exibição. Para ver a contagem de todas as tabelas, selecione o campo Contagem de cada tabela no painel Dados e selecione a Tabela de texto em Mostre-me.
- Selecione **Exibir dados** no painel Dados para ver o número de linhas e dados por tabela. Além disso, antes de começar a criar relações, a visualização dos dados da fonte de dados antes ou durante a análise pode ser útil para dar uma noção do escopo de cada tabela. Para obter mais informações, consulte [Exibir dados subjacentes](https://help.tableau.com/current/pro/desktop/pt-br/inspectdata_viewdata.htm).
- Arraste as dimensões para as linhas para ver o Número de linhas na barra de status. Para ver os valores sem correspondência, selecione o menu **Análise** e Layout da tabela > Mostrar linhas vazias ou Mostrar colunas vazias. Você também pode arrastar diferentes medidas para a exibição, como _<YourTable>(Count)_ de uma das tabelas representadas na visualização. Isso garante que você verá todos os valores das dimensões nessa tabela.

**Dica**: se você quiser ver as consultas que estão sendo geradas para relações, poderá usar o Registrador de desempenho no Tableau Desktop.

1. Selecione o menu Ajuda e **Configurações e desempenho** > **Iniciar registro de desempenho**.
2. Arraste campos para a exibição para criar a visualização.
3. Selecione o menu Ajuda e **Configurações e desempenho** > **Parar registro de desempenho**.
4. No painel Resumo de desempenho, em Eventos classificados por tempo, selecione “Execução de consulta” na barra e visualize a consulta abaixo.

Outra opção mais avançada é usar o [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) no GitHub. Filtre uma palavra-chave específica usando `end-protocol.query`. Para obter mais informações, comece com a [página wiki do Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer/wiki) no GitHub.

### Visualizações somente de dimensões

Ao usar uma fonte de dados de várias tabelas com tabelas relacionadas: se você criar uma visualização somente de dimensões, o Tableau usará as uniões de colunas internas e você não verá o domínio sem correspondência completo.

Para ver combinações parciais dos valores de dimensão, é possível:

- Usar Mostrar linhas/colunas vazias para ver todas as linhas possíveis. Selecione o menu **Análise** e Layout da tabela > Mostrar linhas vazias ou Mostrar colunas vazias.
- Adicionar uma medida à exibição, como _<YourTable>(Count)_ de uma das tabelas representadas na visualização. Isso garante que você verá todos os valores das dimensões nessa tabela.

Para obter mais informações, consulte [Análise em fontes de dados de várias tabelas versus tabela única](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_analysis_overview.htm) e [Solucionar problemas de análise de várias tabelas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_análise_overview.htm#troubleshooting-multitable-análise).

## Relações (tabelas lógicas) versus uniões de colunas (tabelas físicas)

Embora semelhantes, as uniões de colunas e relações se comportam de forma diferente no Tableau, e são [definidas em diferentes camadas do modelo de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel.htm). Você cria relações entre tabelas lógicas na camada lógica de nível superior da fonte de dados. Você cria uniões de colunas entre tabelas físicas na camada física da fonte de dados.

As uniões de colunas mesclam os dados de duas tabelas em uma única tabela, antes do início da análise. A mesclagem das tabelas pode fazer com que os dados sejam duplicados ou filtrados de uma ou ambas as tabelas. Também pode fazer com que linhas NULAS sejam adicionadas aos dados, se você utilizar uma união de colunas externa à esquerda, à direita ou completa. Ao analisar dados unidos, você precisa garantir que pode lidar corretamente com os efeitos da união de colunas nos dados.

**Observação**: quando a duplicação ou os efeitos de filtragem de uma união podem ser desejáveis, use as uniões para mesclar tabelas em vez de relacionamentos. Clique duas vezes em uma tabela lógica para abrir a camada física e adicionar tabelas com uniões de colunas.

Uma relação descreve como duas tabelas independentes estão relacionadas entre si, mas não mescla as tabelas. Isso evita a duplicação de dados e os problemas de filtragem que podem ocorrer em uma união de colunas e pode facilitar o trabalho com os dados.

| relações | uniões de colunas |
| --- | --- |
| Definidas entre tabelas lógicas na tela Relação (camada lógica) | Definidas entre tabelas físicas na tela União de colunas/União de linhas (camada física) |
| Não exigem que você defina um tipo de união de colunas | Exigem planejamento da união de colunas e tipo de união |
| Atuam como contêineres para tabelas com união de colunas ou de linhas | São mescladas na tabela lógica |
| Somente dados relevantes para a visualização são consultados. As configurações de cardinalidade e integridade referencial podem ser ajustadas para otimizar as consultas. | Executadas como parte de cada consulta |
| O nível de detalhe está no agregado para a visualização | O nível de detalhe está no nível da linha para a tabela única |
| Os tipos de união são formados automaticamente pelo Tableau com base no contexto da análise. O Tableau determina as uniões de colunas necessárias com base nas medidas e nas dimensões da visualização. | Os tipos de união são estáticos e fixos na fonte de dados, independentemente do contexto da análise. As uniões de colunas e de linhas são estabelecidas antes da análise e não mudam. |
| As linhas não são duplicadas | Os dados da tabela mesclada podem resultar em duplicação |
| Os registros sem correspondência são incluídos nos agregados, a menos que sejam explicitamente excluídos | Os registros sem correspondência são omitidos dos dados mesclados |
| Criam domínios independentes em vários níveis de detalhe | Cenários de suporte que exigem uma única tabela de dados, como filtros de extração e agregação |

## Relações versus combinações

Embora tanto as relações quanto as combinações aceitem a análise em diferentes níveis de detalhe, elas têm diferenças. Um dos motivos pelos quais você pode usar combinações em vez de relações é combinar fontes de dados publicadas para a análise.

| relações | combinações |
| --- | --- |
| Definidas na fonte de dados | Definidas na planilha entre as fontes de dados principal e secundária |
| Podem ser publicadas | Não podem ser publicadas |
| Todas as tabelas são iguais semanticamente | Dependem da seleção de fontes de dados principal e secundárias e de como essas fontes de dados são estruturadas. |
| Aceitam uniões de colunas externas completas | Aceitam apenas uniões de colunas à esquerda |
| Calculadas localmente | Calculadas como parte da consulta SQL |
| Os campos relacionados são fixos | Os campos relacionados variam por planilha (podem ser personalizados planilha a planilha) |

## Recursos de diferentes opções para combinar dados: relações, uniões de colunas e combinações

Há muitas maneiras de combinar tabelas de dados, cada uma com seus próprios cenários e nuances preferidos.

<table style="margin-left: 0;margin-right: auto;"><colgroup><col style="width: 50px;"><col style="width: 200px;"></colgroup><tbody class="table--stripes"><tr><td><b>Relacionar</b></td><td><p>Use ao combinar dados de diferentes níveis de detalhe.</p><ul><li>Requer campos correspondentes entre duas tabelas lógicas. Vários pares de campos correspondentes podem definir a relação.</li><li>Utiliza automaticamente agregações corretas e uniões de colunas contextuais com base em como os campos são relacionados e usados na visualização.</li><li>Aceita muitos para muitos e uniões de colunas externas.</li><li>As relações são consistentes em toda a pasta de trabalho e podem ser publicadas.</li><li>Pode ser usado para combinar fontes de dados publicadas.</li><li>Não é possível definir relações com base em campos geográficos.</li><li>O uso de filtros de fonte de dados limita os benefícios da separação de união das relações.</li></ul></td></tr><tr><td><b>União de colunas</b></td><td><p>Use quando quiser adicionar mais colunas de dados na mesma estrutura de linha.</p><ul><li>Requer campos comuns entre duas tabelas físicas.</li><li>Requer a criação de uma cláusula de união e um tipo de união.</li><li>As tabelas físicas com união de colunas são mescladas em uma única tabela lógica, com uma combinação fixa de dados.</li><li>Pode causar perda de dados caso os campos ou os valores não estejam presentes em todas as tabelas (dependendo dos tipos usados de uniões de colunas).</li><li>Pode causar a duplicação de dados se os campos estiverem em diferentes níveis de detalhe.</li><li>Pode usar filtros de fonte de dados.</li></ul></td></tr><tr><td><b>União de linhas</b></td><td><p>Use quando quiser adicionar mais linha de dados com a mesma estrutura de coluna.</p><ul><li>Com base nas colunas correspondentes entre duas tabelas.</li><li>As tabelas físicas com união de linhas são mescladas em uma única tabela lógica, com uma combinação fixa de dados.</li></ul></td></tr><tr><td><b>Combinação</b></td><td><p>Use ao combinar dados de diferentes níveis de detalhe.</p><ul><li>Pode ser usada para combinar fontes de dados publicadas, mas não pode ser publicada.</li><li>Pode ser usada entre uma fonte de dados relacional e uma fonte de dados de cubo.</li><li>As fontes de dados podem ser mescladas por planilha.</li><li>Sempre unem colunas à esquerda eficazmente (podem perder dados das fontes de dados secundárias).</li></ul></td></tr></tbody></table>

## Outros artigos nesta seção