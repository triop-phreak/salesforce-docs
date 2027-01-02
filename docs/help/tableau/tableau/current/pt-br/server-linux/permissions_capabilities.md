---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdff9f3833fbe05aac683a51fa355ee28184e2653179024d0c82eadc38fd94b5
title: Recursos e modelos de permissão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12c6977e22ea43e5364f4e9d38615b201d1ead41d52a1cf70d94f7df517cd290
description: Understand permission capabilities and templates for assigning content access.
---
[Pular para o conteúdo principal](#main-content)

# Recursos e modelos de permissão

As permissões consistem em recursos ou na capacidade de realizar determinada ação em uma parte do conteúdo, como exibir, filtrar, baixar ou excluir. Cada linha na área Regras de permissão da caixa de diálogo é uma _regra de permissão_. As Regras de permissão são a configuração de cada recurso (permitido, negado ou não especificado) do grupo ou usuário nessa linha. As regras de permissão têm _modelos_disponíveis que facilitam a atribuição de recursos rapidamente. As Regras de permissão também podem ser copiadas e coladas.

**Observação**: na caixa de diálogo de permissão para projetos, há guias para cada tipo de conteúdo: Projetos, Pastas de trabalho, Fontes de dados etc. Quando uma regra de permissão é adicionada, o padrão para todos os recursos em todos os tipos de conteúdo é Não especificado. Para permitir ou negar recursos para cada tipo de conteúdo, acesse cada guia da caixa de diálogo de permissão de cada vez. Isso define o padrão para todo o conteúdo desse tipo no projeto (como todas as pastas de trabalho). Na caixa de diálogo Permissões de uma determinada parte do conteúdo, não há guias e as regras de permissão só se aplicam a essa parte.

## Modelos

Os Modelos agrupam conjuntos de recursos que muitas vezes são atribuídos juntos com base em cenários comuns de usuários, Exibir, Explorar, Publicar e Administrar. Quando você atribui um modelo, estão incluídas as capacidades definidas como Permitido, com o resto deixado como Não especificado. Os modelos são cumulativos, então o modelo Explorar inclui tudo, desde o modelo Exibir até recursos adicionais. Todo o conteúdo também tem um modelo para **Nenhum** (que define todos os recursos para não especificados) e **Negado**(que define todos os recursos para negados).

Os modelos devem ser um ponto de partida e podem ser ajustados após serem aplicados. Os recursos também podem ser concedidos ou negados sem usar um modelo. Em ambos os casos, a coluna de modelos mostra Personalizados.

## Copiar e colar permissions

Se houver uma regra de permissão que precisa ser atribuída a vários grupos ou usuários, você pode copiar e colar de uma regra para outra. Você não pode copiar ou colar em uma regra que envolve o status de Líder de projeto.

1. Abra o menu Ação (...) da regra existente que deseja copiar e selecionar Permissões de cópia. Isso está disponível somente quando a regra não estiver no modo de edição.
2. Selecione uma regra existente na qual deseja colar. Além disso, é possível criar uma nova regra clicando e \+ Adicionar Regra de grupo/usuário e selecionar um grupo ou usuário.
3. Abra o menu Ações (...) e selecione Permissões.

## Permissões efetivas

Lembre-se, só porque um usuário recebeu um recurso em uma determinada regra, não significa que ele terá a capacidade de executar essa ação. Há limites de função no site sobre o que um usuário pode fazer (consulte [Permissões, funções de site e licenças](https://help.tableau.com/current/server-linux/pt-br/permission_license_siterole.htm)), e várias regras de permissões podem precisar ser comparadas para avaliar os recursos finais para um determinado usuário (consulte [Permissões efetivas](https://help.tableau.com/current/server-linux/pt-br/permission_effective.htm)).

## Recursos

Cada tipo de conteúdo tem recursos específicos:

### Projetos

Os projetos têm apenas dois recursos e dois modelos. Para obter mais informações sobre os líderes de projeto e como atribuí-los, consulte [Administração de projetos](https://help.tableau.com/current/server-linux/pt-br/permissions_projects.htm#projectpermissions).

#### Exibir o modelo

![Ícone Exibir.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_view_icon.png)**Exibir** permite que um usuário veja o projeto. Se um usuário não tiver recebido o recurso Exibir, o projeto não estará visível para ele. A concessão da capacidade de exibição de um projeto não significa que o usuário possa ver qualquer conteúdo no projeto, apenas a existência do projeto em si.

#### Publicar modelo

![Ícone Salvar.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_save_icon.png)**Publicar** permite que um usuário publique conteúdo no projeto do Tableau Desktop ou do Tableau Prep Builder. O recurso Publicar é necessário para mover o conteúdo para o projeto ou salvar conteúdo no projeto da criação na Web.

### Pastas de trabalho

#### Exibir o modelo

![Ícone Exibir.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_view_icon.png)**Exibir** permite que um usuário veja a pasta de trabalho ou exibição. Se um usuário não tiver recebido o recurso Exibir, a pasta de trabalho não estará visível para ele.

![Ícone Filtrar.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_filter_icon.png)**Filtrar** permite que um usuário interaja com filtros na exibição, incluindo manter apenas e excluir filtros. Os usuários que não possuem esse recurso não verão os controles de filtro na exibição.

![Ícone Exibir comentários.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_viewcomments_icon.png)**Exibir comentários** permite que um usuário visualize os comentários associados às exibições em uma pasta de trabalho.

![Ícone Adicionar comentários.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_addcomments_icon.png)**Adicionar comentários** permite que um usuário inclua comentários nas exibições em uma pasta de trabalho.

![Ícone Baixar dados completos.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_downloadimage_icon.png)**Baixar Imagem/PDF** permite que o usuário baixe cada exibição como PNG, PDF ou PowerPoint.

![Ícone Baixar dados de soma.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_downloadsumdata_icon.png)**Baixar dados de resumo** permite que um usuário visualize os dados agregados em uma exibição ou nas marcas selecionadas e baixe esses dados (como um CSV).

#### Explorar modelo

![Ícone Compartilhar personalizado.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_sharecustomized_icon.png)**Compartilhar personalizado** permite que os usuários adicionem as exibições personalizadas à lista de “Outras exibições” visível em uma pasta de trabalho.

- Quando esse recurso é negado, os usuários não verão a opção “Tornar visível para os outros” ao criar uma exibição personalizada. Para obter mais informações, consulte [Usar exibições personalizadas](https://help.tableau.com/current/pro/desktop/pt-br/customview.htm). Esse recurso não afeta a capacidade de compartilhar uma visualização personalizada com a caixa de diálogo de compartilhamento ou ao copiar o link.

![Ícone Baixar dados completos.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_downloadfulldata_icon.png)**Baixar dados completos** permite que um usuário visualize os dados subjacentes em uma exibição ou nas marcas selecionadas e baixe esses dados (como um CSV).

- Baixar dados completos não é a mesma coisa que Consultar dados completos, que é usada por APIs em nome do usuário.

![Ícone Edição na Web.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_webedit_icon.png)**Edição na Web** permite que um usuário edite a exibição em um ambiente de criação baseado em navegador.

- Criar novo conteúdo no navegador ou salvar exibições na interface de edição na Web requer uma combinação específica de recursos. Para obter mais informações, consulte [Edição na Web e criação na Web](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#webauthor).
- O recurso Edição na Web também deve estar habilitado para todo o site ou até mesmo os usuários com esse recurso permitido não poderão editar na Web. Para obter mais informações, consulte [Definir o acesso à criação na Web de um site](https://help.tableau.com/current/server/pt-br/web_author_enable.htm).

![](/tableau/current/pt-br/server-linux/pt-br/Img/perms_explain_data_icon.png)**Executar Explique os dados** permite que um usuário execute Explique os dados nas marcas no modo de edição e visualização.

- Para que Explique os dados seja exibido como uma opção quando um usuário seleciona uma marca em uma pasta de trabalho, o recurso também deve ser habilitado como uma configuração do site. Para disponibilizar Explique os dados no modo de visualização, o recurso também deve ser permitido pelo autor em uma pasta de trabalho nas configurações de Explique os dados. Para obter mais informações, consulte [Controlar acesso ao Explique os dados](https://help.tableau.com/current/pro/desktop/pt-br/explain_data_control_access.htm).

![Consultar dados completos](/tableau/current/pt-br/server-linux/pt-br/Img/perms_full_data_query.png) **Consultar dados completos** permite que uma API ou agente acesse os dados subjacentes em uma fonte de dados da pasta de trabalho.

- Consultar dados completos (FDQ) não é o mesmo que Baixar dados completos. FDQ é um recurso de permissão de passagem que funciona em conjunto com o Acesso à API ou o Acesso à IA para permitir que uma API ou um agente consulte os dados da pasta de trabalho em nome do usuário.
- O FDQ garante que os filtros de usuário sejam aplicados apenas quando são filtros de fonte de dados, não filtros no nível da pasta de trabalho ou da planilha. A segurança em nível de linha com filtros de usuário deve ser definida como filtros de fonte de dados.
- A interação do VizQL com os dados da pasta de trabalho requer recursos de permissão de acesso ao FDQ e à API.
- Se o FDQ for permitido, o Tableau Agent em painéis terá acesso apenas a dados de resumo e, portanto, capacidade limitada de descobrir informações e análises mais detalhadas. O FDQ é necessário para a funcionalidade completa do Tableau Agent.

#### Publicar modelo

![Ícone Baixar pasta de trabalho e salvar como.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_downloadwkbksaveas_icon.png)**Baixar pasta de trabalho/Salvar como uma cópia** permite que um usuário baixe uma pasta de trabalho compactada (como um TWBX). Permite que um usuário salve (publique) uma cópia da interface de edição na Web como uma nova pasta de trabalho.

![Ícone Salvar.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_save_icon.png)**Substituir** permite que um usuário substitua o conteúdo ou ativo no servidor.

- Quando permitido, o usuário pode publicar novamente uma pasta de trabalho, uma fonte de dados ou um fluxo, ou salvar uma pasta de trabalho ou fluxo na criação na Web, tornando-se assim o proprietário e adquirindo acesso a todas as permissões. Após essa alteração na propriedade, o acesso do proprietário original à pasta de trabalho é determinado por suas permissões como qualquer outro usuário.

![Ícone do acesso à API.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_api_access_icon.png)**Acesso à API** permite que um usuário consulte a fonte de dados da pasta de trabalho com o VizQL Data Service. Para obter mais informações, consulte [Serviço de Dados do VizQL](https://help.tableau.com/current/api/vizql-data-service/pt-br/index.html).

![](/tableau/current/pt-br/server-linux/pt-br/Img/perms_ai_access.png)**Acesso à IA** permite que um usuário utilize o Tableau Agent em painéis, incluindo Visão geral do painel, Dashboard Insights e Perguntas e respostas sobre painéis.

- Conceda também a permissão Consultar dados completos para que a ferramenta de IA possa acessar mais do que apenas os dados resumidos nas visualizações.

![](/tableau/current/pt-br/server-linux/pt-br/Img/perms_metrics_icon.png)**Criar/atualizar métricas** permite que um usuário crie métricas nas exibições em uma pasta de trabalho e permite que qualquer métrica que um usuário crie com essas exibições seja atualizada. O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm).

#### Modelo de administração

![Ícone Mover.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_move_icon.png)**Mover** permite que um usuário mova as pastas de trabalho entre projetos. Para obter mais informações, consulte [Mover conteúdo](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#MoveContent).

![Ícone Excluir.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_delete_icon.png)**Excluir** permite que um usuário exclua a pasta de trabalho.

![Ícone Definir permissões.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_setperms_icon.png)**Definir permissões** permite que um usuário crie regras de permissão para a pasta de trabalho.

![Ícone do recurso de permissão de atualização de extração](/tableau/current/pt-br/server-linux/pt-br/Img/perms_extract_refresh.jpg)**Atualizar extrações** permite que um usuário acione uma atualização de extração para essa pasta de trabalho.

### Exibições

Em uma pasta de trabalho que não está em um projeto bloqueado e não mostra planilhas como guias de navegação, as exibições (planilhas, painéis, histórias) herdam as permissões da pasta de trabalho na publicação, mas quaisquer alterações nas regras de permissão devem ser feitas em exibições individuais. Os recursos de exibição são iguais para as pastas de trabalho, exceto **Substituir**, **Baixar pasta de trabalho/Salvar como uma cópia** e **Mover**, que estão disponíveis apenas no nível de pasta de trabalho.

Recomendamos mostrar as guias de planilha de navegação sempre que possível, para que as exibições herdem suas permissões da pasta de trabalho.

### Fontes de dados

#### Exibir o modelo

![Ícone Exibir.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_view_icon.png)**Exibir** permite que um usuário veja a fonte de dados no servidor.

![Ícone Conectar.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_connect_icon.png)**Conectar** permite que um usuário se conecte a uma fonte de dados no Tableau Desktop, no Tableau Prep Builder, no Pergunte aos dados ou na edição na Web.

- Se um autor de pasta de trabalho inserir suas credenciais em uma fonte de dados publicada de uma pasta de trabalho publicada, ele estará basicamente inserindo seu recurso **Conectar**. Portanto, os usuários podem ver os dados na pasta de trabalho, independentemente de seu próprio recurso **Conectar** para essa fonte de dados. Se o autor da pasta de trabalho não inserir suas credenciais na fonte de dados publicada, o usuário precisará de seu próprio recurso **Conectar** da fonte de dados para consumir a pasta de trabalho. Para obter mais informações, consulte [Acesso aos dados para fontes de dados publicadas do Tableau](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#PublishedData).
- Um usuário deve ter o recurso **Conectar** de uma fonte de dados para usar o dados e criar ampliações de Pergunte aos dados. Para obter mais informações, consulte [Ativar o Pergunte aos dados para sites e fontes de dados.](https://help.tableau.com/current/pro/desktop/pt-br/ask_data_enable.htm#ensure-that-users-can-access-a-data-source).

#### Explorar modelo

![Ícone Baixar fonte de dados.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_downloaddatasource_icon.png)**Baixar fonte de dados** permite que o usuário baixe a fonte de dados no servidor (como um TDSX).

- As fontes de dados multidimensionais, como as de conexões com Microsoft Analysis Services ou Oracle Essbase, devem ser usadas localmente. Para baixar a fonte de dados publicada no Tableau Desktop, o usuário deve ter o recurso Baixar. Para obter mais informações, consulte [Fontes de dados de cubo](https://help.tableau.com/current/server-linux/pt-br/datasource_cube.htm).

#### Publicar modelo

![Ícone Salvar.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_save_icon.png)**Substituir** permite que um usuário publique a fonte de dados no servidor e substitua-a no servidor.

![](/tableau/current/pt-br/server-linux/pt-br/Img/perms_api_access_icon.png)**Acesso API** permite que um usuário consulte a fonte de dados com o Serviço de Dados do VizQL. Para obter mais informações, consulte [Serviço de Dados do VizQL](https://help.tableau.com/current/api/vizql-data-service/pt-br/index.html).

![Ícone de Criar definições de métricas](/tableau/current/pt-br/server-linux/pt-br/Img/perms_pulse_metric_icon.png) **Criar definições de métricas** permite que um usuário se conecte a uma fonte de dados para criar definições de métricas do Tableau Pulse. Para obter mais informações, consulte [Criar Métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).

#### Modelo de administração

![Ícone Excluir.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_delete_icon.png)**Excluir** permite que um usuário exclua a fonte de dados.

![Ícone Definir permissões.](/tableau/current/pt-br/server-linux/pt-br/Img/perms_setperms_icon.png)**Definir permissões** possibilita que um usuário crie e edite regras de permissão para a fonte de dados.

![Ícone do recurso de permissão de atualização de extração](/tableau/current/pt-br/server-linux/pt-br/Img/perms_extract_refresh.jpg)**Atualizar extrações** permite que um usuário acione uma atualização de extração para a fonte de dados.

### Outros tipos de ativos

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>Exibir o modelo</td><td>Explorar modelo</td><td>Publicar modelo</td><td>Modelo de administração</td></tr><tr><td>Fluxos</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário visualize o fluxo.</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_downloaddatasource_icon.png" alt="Ícone Baixar fonte de dados."><b>Baixar fluxo</b> permite que um usuário baixe o fluxo (como um TFLX).</td><td><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_connect_icon.png" alt="Ícone Conectar."><b>Executar</b> permite que um usuário execute o fluxo.</p><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário publique um fluxo e substitua o fluxo publicado.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_move_icon.png" alt="Ícone Mover."><b>Mover</b> permite que um usuário mova os ativos entre projetos. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/permissions.htm#MoveContent" class="xref">Mover conteúdo</a>.</p><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_delete_icon.png" alt="Ícone Excluir."><b>Excluir</b> permite que um usuário exclua o ativo.</p><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_setperms_icon.png" alt="Ícone Definir permissões."><b>Definir permissões</b> permite que um usuário crie regras de permissão para o ativo.</p><p>&nbsp;</p></td></tr><tr><td>Funções de dados</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário visualize as funções de dados.</td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário publique funções de dados, substitua funções de dados publicadas e edite os sinônimos de funções de dados publicadas.</td></tr><tr><td>Métricas (descontinuadas)</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário visualize as métricas.</td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário <span>substitua uma métrica e edite os detalhes de uma métrica. </span></td></tr><tr><td>Ampliações de Pergunte aos dados</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário veja a ampliação.</td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário edite as ampliações.</td></tr><tr><td>Conexões virtuais</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário veja a conexão virtual. <p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_connect_icon.png" alt="Ícone Conectar."><b>Conectar</b>* permite que um usuário se conecte aos dados usando uma conexão virtual.</p></td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário edite a conexão virtual.</td></tr><tr><td>Bancos de dados</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário veja o banco de dados.</td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário edite os metadados do banco de dados.</td></tr><tr><td>Tabelas</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário veja a tabela.</td><td>n/a</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_save_icon.png" alt="Ícone Salvar."><b>Substituir</b> permite que um usuário edite os metadados da tabela.</td></tr><tr><td>Coleções</td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_view_icon.png" alt="Ícone Exibir."><b>Exibir</b> permite que um usuário visualize as coleções.</td><td>n/a</td><td>n/a</td><td>n/a</td></tr></tbody></table>

Por padrão, as conexões virtuais têm um modelo Personalizado que define o recurso Exibir como Permitido, mas não o recurso Conectar. Certifique-se de definir o recurso Conectar como Permitido para que os usuários possam se conectar usando a conexão virtual.