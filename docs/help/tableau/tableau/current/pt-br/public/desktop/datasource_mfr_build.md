---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caf662b1e20ecd4545cdd339465bf110947e5d17d9b3fe0a0219b4532007c984
title: Criar um modelo de dados de relacionamento de vários fatos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 807ab0bfca42d065b1287cde35336d9c0d0b081984bd1273de435e859c094949
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Criar um modelo de dados de relacionamento de vários fatos

A análise geralmente envolve reunir tabelas de dados que não têm um relacionamento direto entre si, mas que ambos se relacionam com as mesmas informações comuns, como data ou local. Este tipo de análise é por vezes denominada análise de vários fatos com dimensões compartilhadas.

Para realizar esse tipo de análise no Tableau, crie uma fonte de dados que use várias tabelas base conectadas por tabelas compartilhadas.

- _Tabelas básicas_ são as tabelas mais à esquerda no modelo de dados na guia Fonte de dados. Para obter orientação sobre como determinar quais tabelas usar como tabelas base, consulte [Quando usar um modelo de relação de vários fatos](https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_when_to_use.htm).
- _Tabelas compartilhadas_ são tabelas downstream com várias relações de entrada. Essas tabelas contêm campos que podem agrupar campos não relacionados durante a análise em uma visualização. Data e Local são exemplos de tabelas comumente compartilhadas.

## Criar o modelo

Criar um modelo de dados de relacionamento multifatorial é essencialmente o mesmo que criar qualquer outra fonte de dados que use relações, mas com duas peças adicionais: tabelas base adicionais e várias relações de entrada para tabelas compartilhadas.

1. [Conecte-se aos seus dados](https://help.tableau.com/current/pro/desktop/pt-br/basicconnectoverview.htm). Você pode usar [múltiplas conexões de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_plan.htm#tableau-data-sources) se suas tabelas não estiverem todas no mesmo banco de dados.
2. Arraste uma tabela para a tela para criar a primeira tabela base.
3. Arraste outra tabela do painel esquerdo para a área de destino Nova tabela base.
    
    ![A tela de modelagem de dados com uma tabela base existente e uma área para soltar para Nova tabela base](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_new_base_table.png)
    
    O Tableau mostra um aviso de que você está criando um modelo de dados com diversas tabelas base. Recomendamos que você configure um modelo de tabela base múltipla somente se seus dados precisarem dele. Caso contrário, use um modelo de tabela base única para evitar as complexidades que acompanham um modelo de tabela base múltipla.
    
    ![um modelo de dados com duas tabelas base, uma com um aviso para múltiplas tabelas base](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_multi_base_table_warning.png)
4. Arraste outro campo para a tela e relacione-o a uma das tabelas base. [Configure cada relação, se necessário](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm#create-and-define-relationships).
    
    ![uma tabela downstream sendo adicionada ao modelo de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_downstream.png)
5. Passe o mouse sobre a tabela base ainda não relacionada para exibir um sinal de mais (informalmente conhecido como “almôndega”).
    
    ![tabela base de Clubes com um cursor sobre ela e o sinal de mais de “almôndega” exibido](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_meatball_base.png)
6. Arraste o ícone do sinal de mais para a tabela compartilhada para criar um novo relacionamento de entrada (também conhecido como “macarrão”).
    
    ![uma almôndega arrastando um novo macarrão para uma tabela existente downstream](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_meatball.png)
7. _Opcional:_ continue adicionando tabelas downstream e tabelas base. Clique e arraste o ícone do sinal de mais para criar tabelas compartilhadas, conforme necessário.

**Observação**: em vez de começar com as tabelas base, você também pode criar primeiro um modelo de tabela base única e adicionar mais tabelas base posteriormente.

## Explorar o modelo

Um modelo de dados com múltiplas tabelas base é construído com relações, mas nem todas as tabelas estão relacionadas entre si no mesmo grau. Cada tabela base define uma _árvore_, que contém todas as tabelas relacionadas a essa tabela base, diretamente relacionadas ou downstream de uma tabela relacionada. Existem tabelas compartilhadas em diversas árvores. Para obter mais informações sobre graus de parentesco, consulte [Sobre modelos de dados de relação de vários fatos](https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_multiple_base_tables.htm).

Ao visualizar um modelo com diversas tabelas base, há diversas opções para explorar e gerenciar o modelo de dados. Essas opções são especialmente úteis quando um modelo de dados é complexo.

![um modelo de dados com quatro tabelas base e várias tabelas compartilhadas, bem como tabelas downstream não compartilhadas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_complex_model.png)

Um exemplo de modelo de dados complexo com quatro tabelas base, várias tabelas compartilhadas e tabelas downstream. As tabelas downstream são compartilhadas e não compartilhadas entre as tabelas base.

A versão 2024.2 introduziu alguns novos detalhes de layout para o modelo de dados. Em um modelo de dados de relacionamento de vários fatos, os relacionamentos são agrupados para ajudar a rastrear quantos relacionamentos de entrada uma tabela tem. As tabelas compartilhadas (e as tabelas compartilhadas downstream) têm um contorno mais pronunciado do que as tabelas que não são compartilhadas.

### Terminologia

Tabelas em um modelo de dados de tabela base múltipla têm funções específicas. Tabelas base e tabelas compartilhadas são as únicas tabelas que devem existir em um modelo de dados de relacionamento multifator. (Sem mais de uma tabela base, não é um modelo de dados de relacionamento multifator. Sem uma tabela compartilhada conectando as tabelas base, não é um modelo de dados válido.)

Devido à natureza frequentemente complexa desses modelos, é útil ter uma terminologia compartilhada:

- _Tabelas base_ estão na extrema esquerda e não têm relacionamentos futuros.
    - No exemplo, Estoque, Marketing, Vendas e Suporte são tabelas base.
- _Tabelas de sub-base_ estão entre uma tabela base e uma tabela compartilhada.
    - No exemplo, Peças é uma tabela sub-base.
- _Tabelas compartilhadas_ ter mais de um relacionamento de entrada.
    - No exemplo, Produtos, Datas, Cliente e Fornecedor são tabelas compartilhadas.
- _Tabelas compartilhadas downstream_ tem exatamente um relacionamento de entrada e tem uma tabela compartilhada em algum lugar acima deles.
    - No exemplo, Subcategoria e Categoria são tabelas compartilhadas downstream.
- _Tabelas não compartilhadas downstream_ têm exatamente um relacionamento de entrada e não têm tabelas compartilhadas a montante deles.
    - No exemplo, não há tabelas não compartilhadas downstream.

![Um modelo de dados que define os termos tabela base, tabela sub-base, tabela não compartilhada downstream, tabela compartilhada e tabela compartilhada downstream.](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_terminology.png)

Teste sua compreensão: identifique os tipos de tabelas na fonte de dados de exemplo

![um modelo de dados com quatro tabelas base e várias tabelas compartilhadas, bem como tabelas downstream não compartilhadas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_complex_model.png)

- **Tabelas base**: Inventário, Marketing, Vendas e Suporte
- **Tabela de sub-base:** Peças
- **Mesas compartilhadas:** Produtos, Datas, Cliente e Fornecedor
- **Tabelas compartilhadas downstream:** Subcategoria e Categoria
- **Tabelas não compartilhadas downstream:** nenhum

### Identificar uma árvore de relação

Passe o mouse sobre uma tabela para destacar as tabelas às quais ela está relacionada. O Tableau enfatiza a árvore dessa tabela e tira a ênfase das tabelas não relacionadas.

![o modelo complexo, com a árvore de uma tabela base destacada e as outras tabelas esmaecidas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_highlightedtree.png)

A árvore da tabela base Marketing consiste em duas tabelas compartilhadas, Datas e Produtos, e tabelas compartilhadas downstream Subcategoria e categoria.

### Ver detalhes da relação

Passe o mouse sobre uma relação ou pacote de relações para ver os detalhes em uma dica de ferramenta.

![Um pacote triplo de macarrão, com uma dica que contém uma linha para os detalhes de cada relação](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_noodle_bundle.png)

As relações de entrada para a tabela Produtos incluem três relacionamentos individuais para as tabelas base Estoque, Marketing e Vendas.

### Selecionar uma relação

Quando um relacionamento é selecionado, ele é destacado em azul na tela e seus detalhes aparecem no painel Detalhes da tabela. O painel Detalhes da tabela é onde você pode [inspecionar ou modificar a cláusula de relação](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm#create-a-relationship).

Há diversas maneiras de selecionar uma relação:

- Clique em uma linha de relação (macarrão) na tela. Toda relação tem uma zona clicável que seleciona apenas aquele macarrão.
- Clique com o botão direito ou clique com a tecla Control pressionada em uma tabela na tela para abrir seu menu. Selecione a opção Selecionar relação e escolha qual relação de tabela você deseja.
- Clique em um pacote de relacionamentos na tela para exibir uma dica de ferramenta persistente (passar o mouse sobre um pacote exibe a dica de ferramenta, clicar para fazê-la persistir). Em seguida, selecione uma linha nos detalhes da dica de ferramenta para destacar essa relação no modelo.
- Abra o menu na barra de ferramentas do painel Detalhes da tabela e selecione a relação desejada. Você também pode usar este menu para selecionar uma tabela específica e ver sua visualização no painel.
    
    ![o menu no painel Detalhes da tabela](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_table_details_menu.png)

### Trocar com tabela base

As tabelas intermediárias em uma relação entre uma tabela base e tabelas compartilhadas oferecem a opção de trocar a tabela downstream pela tabela base. Essa é uma mudança puramente visual para ajudar na compreensão conceitual e não altera a estrutura do modelo de dados.

Clique com o botão direito ou clique com a tecla Control pressionada em uma tabela downstream e selecione Trocar com tabela base (nome da tabela). A opção de troca também está presente apenas na tabela downstream e não na tabela base.

A opção de troca não está disponível para tabelas que alterariam o modelo de dados se trocadas, como tabelas compartilhadas ou tabelas compartilhadas downstream. Somente tabelas não compartilhadas downstream ou tabelas sub-base podem ser trocadas com tabelas base.

#### _Exemplo_

Neste exemplo, as tabelas **Informações do salão** e **Vendas de sorvete** podem ser trocadas sem alterar a estrutura fundamental do modelo de dados. Nenhuma outra tabela pode ser trocada.

- As vendas de sorvete estão relacionadas às informações do salão e à tabela de datas compartilhada.
- As informações do salão estão relacionadas às vendas de sorvete e à tabela de localização compartilhada.
- O clima está relacionado às tabelas compartilhadas de data e local.

Esses dois modelos são conceitualmente equivalentes:

![duas versões de modelos de dados equivalentes onde uma tabela base e sua tabela downstream não compartilhada são trocadas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_swapbase_icecream.png)

### Recolher uma tabela base

Você também pode recolher um caminho de relacionamento, ou árvore, apenas para sua tabela base para simplificar a exibição do modelo de dados temporariamente.

Clique nos botões Recolher ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_icon_collapse.png) ou Expandir ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_icon_expand.png) em uma tabela base para recolher ou expandir toda a sua árvore. Como alternativa, clique com o botão direito ou com a tecla Ctrl pressionada em uma tabela downstream e selecione Recolher este caminho ou Recolher outros caminhos. Essa opção não está disponível em tabelas compartilhadas ou em tabelas downstream de tabelas compartilhadas.

Recolher uma árvore em sua tabela base é puramente visual e não acionará o alerta de Tabelas não relacionadas. Um caminho recolhido é indicado por uma tabela base com uma tabela empilhada e um botão Expandir. O recolhimento afeta todas as tabelas e relacionamentos que são relevantes apenas para essa árvore, portanto, as tabelas compartilhadas com um caminho não recolhido não ficam ocultas.

Use o botão de Expansão ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_icon_expand.png) para reabrir a tabela base e tudo na árvore.

![a árvore da tabela base de suporte sendo recolhida e expandida](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_collapsetree_gif.gif)

## Solução de problemas

### Criar uma única fonte de dados

Todas as tabelas devem estar relacionadas de alguma forma com toda a fonte de dados. Se houver alguma tabela que não esteja relacionada ao modelo de dados geral, um alerta será exibido. O alerta permanece até que nenhuma tabela ou árvore esteja totalmente separada do restante do modelo de dados. Quando o alerta está ativo, a fonte de dados não pode ser publicada e você não pode usá-la em uma análise.

Você pode abrir o alerta e definir Tabelas não relacionadas visualmente separadas para identificar quais tabelas acionaram o alerta. Essa opção é útil quando você tem um modelo complexo e precisa identificar quais tabelas ainda não estão relacionadas ao restante do modelo de dados.

#### _Exemplo_

Nas etapas em [Criar um modelo](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm#Build), um alerta aparece na Etapa 4 antes que uma relação seja incluída para conectar a segunda tabela base.

![Uma mensagem de alerta de tabela não relacionada](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_unrelated_alert.png)

Definir Tabelas não relacionadas visualmente separadas para Habilitado move a tabela **Clubes** embaixo da linha Tabelas não relacionadas. Relacionar **Clubes** a **Alunos** resolve o alerta.

![Um modelo de dados com uma tabela não relacionada abaixo de uma linha vermelha pontilhada denominada Tabelas não relacionadas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_visuallyseparate.png)

#### Resolver um ciclo

Mesmo que algumas tabelas não estejam diretamente relacionadas entre si, todo o modelo de dados deve ser coeso. Neste exemplo, cada tabela base define uma árvore, mas não há nenhuma tabela compartilhada conectando-as. Esse não é um modelo válido para análise.

![Um modelo de dados com duas tabelas base cujas árvores distintas não se sobrepõem](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_unrelated1.png)

Os dois grupos de tabelas relacionadas precisam ser combinados através de uma tabela compartilhada...

![O mesmo modelo de dados, agora conectado a uma tabela compartilhada](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_unrelated2.png)

...ou o modelo de dados precisa ser criado como duas fontes de dados separadas.

![O mesmo modelo de dados, dividido em duas fontes de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_unrelated3.png)

### Restrições do modelo de dados

Alguns caminhos de relações entre tabelas não são aceitos em um modelo de tabela multibase. Se você não conseguir eliminar a almôndega ao tentar criar um segundo relacionamento de entrada em uma tabela, verifique se a estrutura que você está tentando criar é compatível com o Tableau. Exemplos de modelos não aceitos incluem:

#### Ciclos

Ciclos – onde há mais de um caminho de relações de uma tabela upstream para a mesma tabela downstream – não são aceitos. Essa estrutura sem suporte às vezes é chamada de gravata borboleta. Para modelar esse tipo de relacionamento entre tabelas no Tableau, use várias tabelas base em vez de uma gravata borboleta convertendo a tabela downstream em outra tabela base.

![um diagrama de uma gravata borboleta e outro diagrama com a tabela downstream alterada para uma tabela base adicional](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_bowtie_tableauified.png)

O modelo de dados deve ser um _gráfico acíclico direcionado_. Isso significa que toda relação de entrada em uma tabela deve ser rastreável upstream até uma tabela base diferente.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><b>Não aceito</b>. A Tabela X tem dois relacionamentos de entrada que são de tabelas downstream da Tabela Base A</td><td><b>Aceito</b>. As tabelas S e T têm várias relações de entrada, mas cada uma vem de uma tabela base diferente.</td><td><b>Aceito</b>. Embora possa parecer visualmente que há um ciclo, as relações de entrada da Tabela S e da Tabela T podem ser rastreadas até diferentes tabelas base.</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_build_cycle1.png" alt="modelo de dados não aceito devido a um ciclo"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_build_cycle2.png" alt="modelo de dados aceito com uma gravata borboleta convertida em uma segunda tabela base"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_build_cycle3.png" alt="um modelo de dados suportado com relações de entrada para tabelas compartilhadas rastreáveis para diferentes tabelas base"></td></tr></tbody></table>

#### Tabelas compartilhadas aninhadas

Tabelas compartilhadas aninhadas não são aceitas. Qualquer tabela downstream de uma tabela compartilhada (uma tabela com várias relações de entrada) só pode ter uma relação de entrada.

![modelo não aceito com uma tabela compartilhada aninhada](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_build_nestedshared.png)

Não aceito. A tabela T está downstream de uma tabela compartilhada e não pode receber uma relação de entrada adicional.