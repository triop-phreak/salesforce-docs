---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8be3213434931980dcddd47e254fd2926433baa1ab73d60eb3390d77b10e8889
title: Ações de conjunto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f3ef03cc01a0880a7f92fb66e1a6c2181d86aabf49f1e092a57d57103e80b5a
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Ações de conjunto

Use ações de conjunto para permitir que seu público-alvo interaja diretamente com uma visualização ou um painel para controlar os aspectos das análises. Ao selecionar marcas na visualização, as ações de conjunto podem alterar os valores em um conjunto. Para obter exemplos de como as ações de conjunto podem ser usadas, consulte [Exemplos de ações de conjunto](#Examples).

![Imagem mostrando o painel que usa ações definidas. Um usuário seleciona uma marca em uma parte do painel para controlar os valores que são exibidos em outra parte do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/setactions_overview.gif)

As ações de conjunto utilizam um conjunto existente e atualizam os valores contidos nele com base nas ações de um usuário na visualização. Você pode definir a ação do conjunto para incluir:

- as planilhas de origem aplicáveis.
- o comportamento do usuário que executa a ação (focalizar, selecionar, ou acessar o menu).
- o conjunto de destino (a fonte de dados e o conjunto a serem usados).
- o que acontecerá quando a seleção for desmarcada.

Para alterar ou afetar uma visualização, o conjunto referenciado na ação deve ser usado na visualização. Por exemplo, use o conjunto em um cálculo ou use o conjunto em uma divisória ou no cartão Marcas.

Você pode criar ações de conjunto no Tableau Desktop, no Tableau Cloud ou no Tableau Server. No entanto, a definição de ações não pode ser usada com [Histórias](https://help.tableau.com/current/public/desktop/pt-br/stories.htm).

## Etapas gerais das ações de conjunto

1. Crie um ou mais conjuntos. Os conjuntos criados serão associados à fonte de dados selecionada atualmente. Para obter detalhes sobre a criação de conjuntos, consulte [Criar conjuntos](https://help.tableau.com/current/public/desktop/pt-br/sortgroup_sets_create.htm).
2. Crie uma [ação de conjunto](#Create) que use um dos conjuntos criados. Você pode criar várias ações de conjunto para diferentes propósitos.
3. Crie um campo calculado que use o conjunto. Para obter detalhes sobre como criar campos calculados, consulte [Criar um campo calculado](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_create.htm#Create).
4. Crie uma visualização que use um conjunto referenciado por uma ação de conjunto. Por exemplo, se você criar um campo calculado que use o conjunto, crie a exibição com esse cálculo. Ou arraste o conjunto para Cor no cartão Marcas.
5. Teste a ação de conjunto e ajuste suas configurações, conforme necessário, para obter o comportamento desejado para seu público-alvo.

**Introdução**: para obter uma visão geral do que você precisa saber para criar ações de conjunto, consulte [Em suas Marcas, preparar, vá: Tudo que você precisa saber para começar a usar ações de conjunto](http://www.lindseypoulter.com/2018/12/18/getsetgo/) no blog [Linds da visualização de dados](http://www.lindseypoulter.com/category/how-to/).

## Criar uma ação de conjunto

1. Em uma planilha, selecione Planilha >Ações. Em um painel, selecione Painel > Ações.
2. Na caixa de diálogo Ações, clique em Adicionar ação e selecione Alterar valores do conjunto.
    
    ![Caixa de diálogo Ações com o botão Adicionar ação clicado e a ação Alterar valores definidos selecionada para criar uma ação definida.](/tableau/current/pt-br/public/desktop/pt-br/Img/Actions_dialog.png)
3. Na caixa de diálogo Adicionar/editar ação de conjunto, especifique um nome específico para a ação.
4. Selecione uma planilha de origem ou uma fonte de dados. Por padrão, a planilha atual é selecionada. Se você selecionar uma fonte de dados ou um painel, poderá selecionar as planilhas individuais contidas nela.
    
    ![Adicionar ou editar a caixa de diálogo Definir ação mostrando diferentes configurações para definir ações.](/tableau/current/pt-br/public/desktop/pt-br/Img/Edit_Set_Action_dialog1.png)
5. Selecione como os usuários vão executar a ação.
    
    - Focalizar — é executada quando um usuário focaliza o cursor do mouse sobre uma marca na exibição.
    - Selecionar — é executada quando um usuário clica em uma marca na exibição. Essa opção é ideal para ações de conjunto.
    - Menu — é executada quando um usuário clica com o botão direito do mouse (clica pressionando a tecla Control, no Mac) na marca selecionada na exibição, em seguida, seleciona uma opção no menu de contexto.
6. Especifique o conjunto de destino. Primeiro, selecione a fonte de dados e, em seguida, o conjunto.
    
    Os conjuntos disponíveis no Conjunto de destino vêm da fonte de dados selecionada ou dos conjuntos criados na pasta de trabalho para essa fonte de dados.
    
    ![Adicionar ou editar a caixa de diálogo Definir ação mostrando diferentes configurações para definir ações.](/tableau/current/pt-br/public/desktop/pt-br/Img/Edit_Set_Action_dialog2.png)
    
    Neste exemplo, o conjunto de destino está usando _Global Superstore 2016_ como a fonte de dados e _Pedidos com alto custo de envio_ como o conjunto.
7. Especifique o que acontecerá quando a ação for executada na exibição:
    
    - **Atribuir valores ao conjunto** — substitui todos os valores do conjunto pelos valores selecionados.
    - **Adicionar valores ao conjunto** — adiciona valores selecionados individualmente ao conjunto.
    - **Remover valores do conjunto** — remove os valores selecionados individualmente do conjunto.

**Observação:** selecionar **Adicionar valores ao conjunto** ou **Remover valores do conjunto** na caixa de diálogo Ação do conjunto modifica os valores selecionados na guia Geral da definição do conjunto, assim como **Atribuir valores ao conjunto**. Isso difere da funcionalidade **Adicionar a** e **Remover de** no modo de criação, no menu de contexto do conjunto na dica de ferramenta. Essa última une linhas ou remove valores do conjunto após a condição especificada ter sido aplicada.

9. Especifique o que acontecerá quando a seleção for desmarcada na exibição.
    
    - **Manter valores do conjunto** — os valores atuais no conjunto permanecem nele.
    - **Adicionar todos os valores ao conjunto** — adiciona todos os valores possíveis ao conjunto.
    - **Remover todos os valores do conjunto** — remove os valores previamente selecionados do conjunto.
10. Clique em OK para salvar suas alterações e retornar à exibição.
11. Para testar a ação de conjunto, interaja com a visualização. Ajuste algumas das configurações da ação para ajustar o comportamento de seleção, conforme necessário.

## Exemplos de ações de conjunto

Os exemplos a seguir mostram apenas algumas das maneiras pelas quais você pode usar as ações de conjunto. Além disso, você precisará estar familiarizado com a criação e o uso de conjuntos e campos calculados. Para obter detalhes, consulte [Criar conjuntos](https://help.tableau.com/current/public/desktop/pt-br/sortgroup_sets_create.htm) e [Criar um campo calculado](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_create.htm#Create).

**Saiba mais**: para obter exemplos mais detalhados sobre como você pode usar as ações de conjunto demonstradas no Tableau, consulte:

- [8 maneiras de trazer comparações eficientes para públicos-alvo de visualizações com ações de conjunto](https://www.tableau.com/pt-br/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) no [blog do Tableau](https://www.tableau.com/pt-br/about/blog)
- [8 conceitos analíticos para expressar com ações de conjunto do Tableau](https://www.tableau.com/pt-br/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (blog do Tableau)
- [Projetar aplicativos de análise avançada com as ações de conjunto do Tableau](https://www.tableau.com/pt-br/about/blog/2019/1/designing-advanced-analytics-applications-tableau-set-actions-100554) (blog do Tableau)
- Tópicos sobre as ações de conjunto no blog [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/).
- Defina exemplos de ação no site [Art of the Vizable](https://www.artofthevizable.com/#) por TabLabs.

**Assista a um vídeo**:

- [Preparar, apontar, agir!](https://youtu.be/rs8VpWXxhsI) (1 hora)
- [Conjuntos](https://youtu.be/MwNpmHCl19E) (1 hora)
- [Além das ações de conjunto | Estatísticas interativas](https://youtu.be/3cwTcKlRLjw) (1 hora)

### Pincel proporcional

Um caso de uso clássico para ações de conjunto é o pincel proporcional. Consulte [Como fazer destaque proporcional com as ações de conjunto](https://www.tableau.com/pt-br/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) no [blog do Tableau](https://www.tableau.com/pt-br/about/blog) e [Ações de conjunto do Tableau](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) no [blog The Information Lab](https://www.theinformationlab.com/category/blog/) (além de outros exemplos).

![Defina um exemplo de ação mostrando o pincel proporcional em um painel. Clicar em uma barra na visualização mostra a proporção dos valores no outro gráfico de barras.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb7.gif)

Detalhes de exemplo do pincel proporcional

Este exemplo usa a fonte de dados Exemplo - Superloja. Essa ação de conjunto altera a cor das marcas com base na proporção da marca que está dentro ou fora do conjunto.

1. Conecte-se aos dados **Exemplo — Superloja** no Tableau Desktop.
2. Em uma nova planilha, arraste a medida **Vendas** para Colunas e a dimensão **Segmento** para Linhas.
    
    ![Campos que são usados para criar uma visualização de Vendas por Segmento.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb1.png)
3. Em outra planilha em branco, arraste a medida **Vendas** para Colunas e a dimensão **Subcategoria** para Linhas.
    
    ![Campos usados para criar uma visualização Vendas por Subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb2.png)
4. Crie um conjunto para a dimensão Segmento chamado _Conjunto de segmentos_.
    
    ![Clique com o botão direito no campo Segmento, selecione Criar e, em seguida, Definir.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb3.png)
5. Na planilha que mostra Vendas por subcategoria, arraste Conjunto de segmentos para Cor no cartão Marcas.
    
    ![Conjunto de segmentos colocado na propriedade Cor no cartão Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb4.png)
    
    Alterne as cores usadas para mostrar marcas dentro ou fora do conjunto.
    
    ![Exemplo de uma ação definida com formatação de cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_sets_editcolors.gif)
6. Criar um novo painel. Arraste as duas planilhas para o painel.
    
    No menu Painel, selecione Ações. Clique em Adicionar ação e selecione Alterar valores do conjunto.
    
    ![Abra a caixa de diálogo Ações no menu Painéis.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb5.png)
7. Configure a ação usando estas configurações:
    
    ![Nomeie o Pincel proporcional de ação do conjunto, selecione o painel e ambas as planilhas, Executar ação em Selecionar, defina Conjunto de destinos como banco de dados Superstore e Conjunto de segmentos, defina limpar seleção para Adicionar todos os valores ao conjunto.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_pb6.png)
8. Clique em OK para salvar suas alterações e retornar à exibição.
9. Teste a ação de conjunto, clicando nas marcas de cada segmento.

### Detalhamento assimétrico

As ações de conjunto também podem ser usadas em vários conjuntos para interações mais complexas. Se um conjunto de dados tiver informações hierárquicas, como Categoria, Subcategoria e Fabricante, o detalhamento da hierarquia mostrará normalmente todos os valores em um nível específico. No entanto, você pode usar as ações de conjunto para o detalhamento assimétrico, abrindo apenas o próximo nível de hierarquia para o valor selecionado.

![Defina um exemplo de ação.](/tableau/current/pt-br/public/desktop/pt-br/Img/set-actions-demo-asymdrill.gif)

Exemplo do detalhamento assimétrico

Este exemplo usa a fonte de dados **Exemplo — Superloja**.

As ações de conjunto são usadas aqui com dois campos calculados para criar uma experiência de detalhamento assimétrico.

1. Crie um conjunto para o campo Categoria chamado _Conjunto de categorias_.
    
    Escolha qualquer categoria que fará parte desse conjunto. A associação é temporária e será substituída pela ação de conjunto.
2. Crie um campo calculado chamado _Subcategoria assimétrica_.
    
    Clique com o botão direito do mouse no campo Subcategoria, no painel Dados e selecione Criar campo calculado.
    
    Digite o seguinte cálculo:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Janela de cálculo mostrando o cálculo.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_ad1.png)
    
    Se a categoria da marca ou das marcas na exibição estiver no conjunto de Categorias, o cálculo retornará as Subcategorias dessa Categoria. Caso contrário, ele retornará novamente a Categoria.
    
    O conjunto ainda não está em uso na exibição e não tem nenhuma ação associada a ele, portanto, é estático no momento.
3. Crie a exibição arrastando os campos Categoria e Subcategoria assimétrica para Linhas (nessa ordem). Em seguida, arraste **Vendas** até Texto no cartão Marcas.
    
    ![Defina um exemplo de ação.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_ad3.png)
4. Criar uma ação de conjunto.
    
    No menu Planilha, selecione Ações. Clique em Adicionar ação e selecione Alterar valores do conjunto.
    
    Nomeie a ação _Detalhamento assimétrico para Subcategoria_.
    
    ![Adicionar caixa de diálogo Definir ação com configurações.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_ad4.png)
    
    Selecione as seguinte opções:
    
    - Planilhas de origem: assegure-se de que somente a planilha atual esteja selecionada.
    - Executar a ação ao: escolha Selecionar. Isso fará com que a ação seja aplicada quando o usuário selecionar uma ou mais marcas na exibição.
    - Conjunto de destino: selecione a fonte de dados atual na primeira lista suspensa e o conjunto Categoria na segunda.
    - Desmarcar a seleção: selecione Remove todos os valores do conjunto.
    
    Clique em OK para salvar suas alterações.
5. Teste a ação de conjunto.
    
    Ao clicar em um cabeçalho ou uma marca na exibição, ela abrirá no próximo nível. Clicar em uma barra de categoria abrirá suas respectivas subcategorias.

### Escala de cores

Os valores de cor em uma visualização frequentemente podem ser distorcidos por exceções. Quando um país tiver um valor significativamente maior do que outros, a nuance de diferenças entre esses valores não extremos poderá ser perdida.

Uma ação de conjunto pode atualizar os valores em um conjunto de país com base na seleção da visualização. Esse conjunto é então usado em um campo calculado para calcular o valor da medida relevante apenas para os países desse conjunto, e esse campo calculado é colocado na cor. Agora, quando os países são selecionados no mapa, a paleta de cores é baseada somente nesses países, mostrando diferenças visuais maiores entre esses valores.

![Exemplo mostrando a seleção de um subconjunto de marcas no mapa mundial. O intervalo do valor da cor muda dependendo da seleção.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_sets_colorscaling.gif)

Detalhes de exemplo do dimensionamento de cores

Este exemplo usa a [fonte de dados Global Superstore](http://www.tableau.com/pt-br/sites/default/files/training/global_superstore.zip).

1. Crie um conjunto no campo País chamado _Conjunto de país_es. Selecione qualquer país para ser um membro do conjunto. A associação é temporária e será substituída pela ação de conjunto.
2. Crie um campo calculado chamado _Custo de frete do país_.
    
    Clique com o botão direito do mouse no painel Dados e selecione Criar campo calculado.
    
    Digite o seguinte cálculo:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Janela de cálculos mostrando o cálculo.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_cs1.png)
    
    Se o país das marcas na exibição estiver no conjunto de Países, o cálculo retornará o Custo de frete. Caso contrário, ele não fará nada.
    
    O campo calculado vincula o conjunto à exibição.
3. Clique duas vezes na dimensão **País** para criar automaticamente um mapa.
4. Arraste o Custo de frete do país para Cor no cartão Marcas. O mapa deve atualizar automaticamente para um mapa preenchido.
    
    ![Mapa mundial com Custo de envio por país em cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_cs2.png)
5. Criar a ação de conjunto: _Escala de cores do país_.
    
    No menu Planilha, selecione Ações. Clique em Adicionar ação e selecione Alterar valores do conjunto.
    
    Nomeie a ação _Escala de cores do país_.
    
    ![Caixa de diálogo Editar ação de conjunto.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_cs3.png)
    
    Selecione as seguinte opções:
    
    - Planilhas de origem: selecione somente a planilha atual.
    - Executar a ação ao: escolha Selecionar. Isso fará com que a ação seja aplicada quando o usuário selecionar uma ou mais marcas na exibição.
    - Conjunto de destino: selecione a fonte de dados atual na primeira lista suspensa e o conjunto Categoria na segunda.
    - Desmarcar a seleção: selecione Adiciona todos os valores para o conjunto.
6. Clique em OK para salvar suas alterações.
7. Teste a ação de conjunto.
    
    Quando você seleciona uma marca ou um grupo de marcas na exibição, a paleta de cores atualiza essas marcas, e não o conjunto de dados inteiro.

### Datas relativas

Este exemplo de painel contém vários cálculos de datas relativas. Com base em uma data de referência, o painel exibe a diferença do dia anterior, a variação percentual do mesmo mês do ano anterior, as vendas do ano até a data do ano atual e as vendas do ano até a data do ano anterior.

A ação de conjunto nesse painel atualiza a data-limite e os cálculos de datas relevantes em resposta ao clique de um usuário em uma marca de uma linha do tempo.

![Exemplo que mostra como clicar em uma data da linha do tempo atualiza outras partes do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_sets_relativedate.gif)

Detalhes de exemplo de data relativa

Este exemplo usa a [fonte de dados Global Superstore](http://www.tableau.com/pt-br/sites/default/files/training/global_superstore.zip).

A ação de conjunto neste exemplo é aplicada à Linha do tempo e usa a planilha para orientar o comportamento do painel. Quando um usuário seleciona uma marca na exibição de Linha do tempo, a ação de conjunto atualiza o conjunto Data selecionada com um único valor de data.

Neste exemplo:

- Um conjunto Data selecionada é criado no campo Data do pedido.
- Uma ação de conjunto Atualizar data de referência atualiza o conjunto Data selecionada para que a data da marca selecionada seja o único valor no conjunto.
- Um campo calculado Data de referência captura o valor de data do conjunto Data selecionada. Esse campo calculado é usado por outros cálculos de data relativa na visualização.
- Cada planilha no painel usa campos calculados para atualizar seus valores.

**Observação**: como este exemplo é mais complexo, a descrição abaixo fornece um resumo das principais etapas e configurações envolvidas, em vez de detalhes específicos.

Configurações da planilha Linha do tempo

Vendas está em Linhas. Um campo calculado chamado Data-limite é colocado em Detalhe para ser disponibilizado para a linha de referência.

![Campo de vendas colocado na divisória Linhas. O campo calculado da Data-alvo é colocado em Detalhe.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_rd2.png)

**A partir do Tableau 2020.2**: a imagem anterior não reflete a interface do usuário mais recente. Em cada tabela ou pasta no painel Dados, uma linha cinza separa dimensões (acima da linha) e medida (abaixo da linha). Os rótulos Dimensões e Medidas não são mais utilizados no painel Dados.

A Data do pedido está em Colunas como Data exata.

![Data do pedido colocado na divisória Colunas. Clique com o botão direito do mouse no campo Data do pedido na exibição para definir o tipo de data como Data exata.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_rd4.png)

A linha de referência é aplicada ao campo Data do pedido e é definida como o Mínimo da data-limite.

![Linha de referência aplicada ao campo Data do pedido. A linha de referência é definida como o mínimo da data-alvo.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_rd3.png)

Uma ação de conjunto é aplicada a essa planilha, que atualiza o conjunto Data selecionada com base na marca selecionada na exibição.

![Defina a ação que atua na Data selecionada definida com base na marca selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/actions_set_rd1.png)