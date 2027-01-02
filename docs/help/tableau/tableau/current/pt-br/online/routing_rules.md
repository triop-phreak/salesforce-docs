---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1c2e14063119af0c5d602e8e62c5284c7af6b688f953113fc0f3ce79e80a24f
title: Gerenciar regras de roteamento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/pt-br/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28e7e25cc3348ad23a97c6ef2203fb2a72ae50cd4131f6b212e03159c0aedec6
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar regras de roteamento

As regras de roteamento determinam qual pool do Tableau Bridge gerencia o tráfego para domínios específicos e, opcionalmente, o projeto do Tableau ao qual pertence.

**Observação:** as regras de roteamento substituem a lista de permissões de rede privada e fornecem roteamento baseado em domínio e projeto.As entradas existentes da lista de permissões tornam-se regras de roteamento **Permitir** atribuídas aos mesmos pools, para que você não precise criá-las novamente.

## Pré-requisitos

- Crie pelo menos um pool não padrão antes de criar uma regra de permissão.
- Identifique os domínios de destino (por exemplo, myco.com, \*.myco.com, 172.16.0.0).

**Observação:** Domínios de propriedade do Tableau, como \*.tableau.com, não são aceitos.

## Condições da regra

Cada regra de roteamento consiste em três parâmetros configuráveis:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condição</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Obrigatório</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo de regra</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Permitir</b> roteia o tráfego correspondente para um pool específico.<b>Bloquear</b> impede que o Bridge roteie o tráfego que corresponde à regra.As regras de bloqueio não são atribuídas a um pool.As regras devem ser exclusivas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domínio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">O nome de domínio ou endereço IP ao qual a regra se aplica.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Projeto</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Um ou mais projetos do Tableau (incluindo subprojetos aninhados) para os quais definir o escopo da regra.Se deixar em branco, a regra se aplica ao domínio em todos os projetos.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Opcional</p></td></tr></tbody></table>

**Observação**: cada combinação de regras deve ser exclusiva.As condições no nível do projeto se aplicam apenas a recursos publicados do Tableau Desktop ou do Tableau Prep.O conteúdo criado na Web é avaliado apenas por domínio.

## Pools e regras de roteamento

Os pools do Bridge distribuem consultas em tempo real e atualizações de extração entre os clientes do Bridge atribuídos a eles.As regras de roteamento decidem para qual pool uma determinada consulta vai: quando uma consulta corresponde ao domínio de uma regra (e ao projeto, se especificado), o Bridge a roteia para o pool dessa regra em vez de recorrer ao pool padrão.

**Observação**: crie seus pools de destino antes de configurar regras de roteamento.Uma regra **Permitir** exige pelo menos um pool não padrão para receber tráfego.

## Criar uma regra de roteamento

1. Na página **Configurações** do seu site, vá para a seção **Regras de roteamento**.
2. Clique em **\+ Adicionar regra de roteamento**.
3. Para **Tipo de regra**, selecione **Permitir** ou **Bloquear**.
4. Em **Detalhes da regra**, insira o domínio ao qual a regra corresponde em Domínio.
5. (Opcional) Em **Projeto**, selecione um ou mais projetos para o escopo da regra.Use a caixa de pesquisa ou expanda um projeto e selecione subprojetos ou pastas específicos.
    
    Para aplicar a regra ao domínio independentemente do projeto, deixe **Projeto** em branco.
6. Se selecionou **Permitir**, selecione o **Pool** que gerencia o tráfego correspondente.
7. Clique em **Salvar**.

Se uma nova regra duplicar uma existente, ela não será salva.Um ícone de aviso aparece na regra até que ela se torne exclusiva.

![](/tableau/current/pt-br/online/pt-br/Img/routing_rule_441x449.png)

**Observação:** atualmente, as condições baseadas em projeto se aplicam apenas a recursos conectados ao Bridge publicados a partir do Tableau Desktop ou Prep.O conteúdo publicado por meio da criação na Web só pode ser filtrado por domínio, já que as informações do projeto não estão disponíveis para recursos criados na Web no momento em que uma regra é avaliada.

## Editar uma regra de roteamento

1.Na tabela **Regras de roteamento**, encontre a regra que deseja alterar.

2.Na coluna **Ações**, clique no ícone de edição..

3.Atualize o tipo de regra, o domínio, a seleção de projeto ou o pool e clique em **Salvar**.

Se a regra editada duplicar uma existente, não será possível salvá-la.O ícone de aviso permanece até que você torne a regra exclusiva.

## Excluir uma regra de roteamento

Na coluna **Ações**, clique no ícone de exclusão ao lado da regra.Não é possível restaurar regras excluídas.O tráfego segue automaticamente a próxima regra correspondente ou é roteado para o pool padrão.

**Observação:** as regras de bloqueio se aplicam a todo o site.Não há como bloquear um domínio apenas para um subconjunto de projetos.

## Exibir e organizar suas regras de roteamento

Use o menu suspenso **Exibir por** acima da tabela de regras de roteamento para agrupar as regras de maneira diferente.Agrupar regras por:

- **Regras de roteamento:** mostra uma linha por regra e é a exibição padrão.
- **Domínios:** agrupa regras por domínio e mostra o número de regras para cada domínio e um atalho para adicionar outra regra a esse domínio.
- **Pools:** agrupa regras pelo pool para o qual elas roteiam.
- **Tipo de regra:** agrupa regras por **Permitir** ou **Bloquear**.

Se uma regra incluir mais de um projeto, clique no ícone ⓘ ao lado da regra para ver a lista completa de projetos (e subprojetos) aos quais ela se aplica.Um ícone de aviso na coluna **Status** indica que a regra precisa de atenção.Por exemplo, um ícone de aviso aparece se um projeto referenciado pela regra foi excluído do seu site.Edite a regra e depois atualize ou remova o projeto afetado.

## Migração da lista de permissões de rede privada

As regras de roteamento substituem a lista de permissões de domínio de rede privada. Se usou a lista de permissões para mapear domínios para pools, suas entradas existentes tornam-se automaticamente regras de roteamento **Permitir** que apontam para os mesmos pools.Não é necessário recriar as entradas.

O **Pool padrão** permanece disponível após a migração para retrocompatibilidade, mas não é mais a maneira recomendada de gerenciar o roteamento.Para ter mais controle, crie pools dedicados e use regras de roteamento para mapeá-los para domínios e, opcionalmente, projetos.

## Como o roteamento baseado em projeto é determinado

Quando uma regra de roteamento inclui uma condição de projeto, o Bridge avalia o projeto que contém a fonte de dados ou a conexão virtual consultada.O Bridge não avalia o projeto que contém a pasta de trabalho ou o fluxo que consome a conexão.Na maioria dos casos, os projetos são os mesmos.Elas diferem quando, por exemplo, uma fonte de dados pertence a um projeto, mas pastas de trabalho em outros projetos a usam.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Tipo de conteúdo</td><td style="font-weight: bold;">Projeto usado para rotear</td></tr><tr><td>Atualização de extração de fontes de dados publicadas (PDS) ou conexões virtuais (VConns)</td><td>Projeto PDS ou VConn</td></tr><tr><td>Pasta de trabalho com uma conexão em tempo real a um PDS</td><td>Projeto PDS</td></tr><tr><td>Pasta de trabalho no VConn (em tempo real)</td><td>Projeto VConn</td></tr><tr><td>Pasta de trabalho → banco de dados direto/arquivo (EDS)</td><td>Projeto da pasta de trabalho</td></tr><tr><td>Fluxo no PDS (em tempo real)</td><td>Projeto PDS</td></tr><tr><td>Fluxo no VConn (em tempo real)</td><td>Projeto VConn</td></tr><tr><td>Fluxo → banco de dados direto/arquivo</td><td>Projeto de fluxo</td></tr><tr><td>PDS com uma conexão em tempo real a uma VConn</td><td>Projeto VConn</td></tr><tr><td>Fonte de dados componível (não no MVP) - PDS2 em PDS1(em tempo real)</td><td>Projeto PDS1</td></tr><tr><td>Pasta de trabalho no DS combinável (PDS2 no PDS1 em tempo real)</td><td>Projeto PDS1</td></tr><tr><td>Fluxo no Composable DS</td><td>Não suportado</td></tr></tbody></table>

## Impacto nas fontes de dados compartilhadas

Se uma fonte de dados em um projeto compartilhado ou central (por exemplo, “BITeam”) for usada por pastas de trabalho no projeto de um departamento diferente (por exemplo, “Finance”), as consultas a essa fonte de dados serão roteadas com base no projeto compartilhado.Para rotear consultas de diferentes departamentos para pools diferentes, publique uma cópia da fonte de dados no projeto de cada departamento, em vez de compartilhar uma fonte de dados entre projetos.

## Limitações

- As regras de roteamento não oferecem suporte a fontes de dados combináveis.O comportamento de roteamento de uma pasta de trabalho criada em uma fonte de dados combinável é indefinido.
- Para conteúdo de autoria na Web, as regras de roteamento fazem correspondência apenas por domínio.As condições baseadas em projeto não estão disponíveis.(consulte a [observação](#Note:)).
- A edição em massa de várias regras de roteamento de uma só vez não tem suporte atualmente.Por exemplo, alterar o domínio ou o pool em várias regras simultaneamente.