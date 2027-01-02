---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 750282e074ec0da767fce89105b4b57042fca79cbc9fc815ff0a1b949fe0fe34
title: Visão geral das opções de segurança em nível de linha no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4a9a50bafcd39fdca703c73d9b2c955be753eb6cead74904798aeb402a3003c
description: Overview and comparison of row-level security options in Tableau.
---
[Pular para o conteúdo principal](#main-content)

# Visão geral das opções de segurança em nível de linha no Tableau

Às vezes, você quer filtrar os dados com base no usuário que os está solicitando. Por exemplo:

- Você quer que os vendedores regionais vejam os números de vendas apenas para sua região.
- Você quer que os gerentes de vendas vejam estatísticas apenas para vendedores que se reportam a eles.
- Você quer que os alunos vejam exibições com base apenas em suas próprias pontuações de teste.

Uma abordagem para filtrar dados dessa maneira é chamada de segurança em nível de linha (RLS). Existem vários métodos para alcançar a segurança em nível de linha dentro e fora do Tableau, cada um com seus prós e contras.

## Criar um filtro de usuário e mapear usuários para valores manualmente

A maneira mais simples de obter segurança em nível de linha no Tableau é por meio de um filtro de usuário, em que você mapeia manualmente os usuários para valores. Por exemplo, você pode mapear manualmente um usuário chamado “Alice” para o valor “Leste” para que ele veja apenas as linhas na fonte de dados onde a coluna “Região” é “Leste”.

Esse método é conveniente mas de manutenção difícil, e deve-se prestar atenção na segurança. Ele deve ser feito por pasta de trabalho e você deve atualizar o filtro e republicar a fonte de dados de acordo com as alterações da sua base de usuários. Ao publicar um ativo com este tipo de filtro de usuário, você precisa definir permissões, para que os usuários não possam salvá-lo ou baixá-lo, e remover o filtro, obtendo acesso a todos os dados.

Para obter mais informações, consulte [Criar um filtro de usuário e mapear manualmemnte os usuários aos valores](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#create-user-filter) na ajuda do Tableau Desktop e Criação na Web.

## Criar um filtro de usuário dinâmico usando um campo de segurança nos dados

Com este método, você cria um campo calculado que automatiza o processo de mapeamentos de usuários aos valores de dados. Este método exige que os dados subjacentes incluam as informações de segurança que deseja usar para a filtragem. Por exemplo, usando um campo calculado, a função USERNAME() e uma coluna “Gerente” na fonte de dados, você pode determinar se o usuário que está solicitando a exibição é um gerente e ajustar os dados na exibição de acordo.

Como a filtragem é definida no nível de dados e automatizada pelo campo calculado, esse método é menos propenso a erros que o mapeamento manual de usuários aos valores de dados. Ao publicar um ativo com este tipo de filtro de usuário, você precisa definir permissões, para que os usuários não possam salvá-lo ou baixá-lo, e remover o filtro, obtendo acesso a todos os dados.

Para obter mais informações, consulte [Criar um filtro dinâmico usando um campo de segurança nos dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#dynamic) na ajuda do Tableau Desktop e Criação na Web.

## Usar uma política de dados

A partir do Tableau 2021.4, quando Data Management está habilitado no Tableau Server ou Tableau Cloud, os usuários com uma licença de Criador podem implementar segurança em nível de linha por meio de políticas de dados em conexões virtuais. Como as conexões virtuais são centralizadas e reutilizáveis, você pode gerenciar a segurança em nível de linha para cada conexão em um só lugar, com segurança e proteção, em todo o conteúdo que usa essa conexão.

Ao contrário das soluções acima para segurança em nível de linha no Tableau, esse método não apresenta o mesmo risco de expor informações se um autor negligenciar a proteção adequada de permissões na pasta de trabalho ou fonte de dados, porque a política é aplicada no servidor para cada consulta .

A segurança em nível de linha por meio de políticas de dados de conexão virtual foi desenvolvida para lidar com as deficiências de outras soluções de segurança em nível de linha. Recomendamos essa solução na maioria das situações, quando é uma opção.

Para obter mais informações sobre segurança em nível de linha usando políticas de dados em conexões virtuais, consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_overview.htm).

## Usar RLS existente no banco de dados

Muitas fontes de dados têm mecanismos para RLS integrada. Se sua organização já criou a segurança em nível de linha em uma fonte de dados, você poderá tirar proveito da RLS existente.

Não é necessariamente mais fácil ou melhor implementar um modelo de RLS integrada, em comparação a criá-la tendo em mente o Tableau. Geralmente, essas técnicas são utilizadas quando uma organização já investiu nessas tecnologias e querem aproveitar esse investimento ou quando precisar aplicar as mesmas políticas de segurança a outros clientes de banco de dados além do Tableau.

O principal benefício de usar a RLS integrada é que os administradores podem implementar e controlar a respectiva política de segurança de dados em um local: nos respectivos bancos de dados.

Para obter mais informações, consulte [Segurança em nível de linha no banco de dados](https://help.tableau.com/current/server-linux/pt-br/rls_datasource.htm).

## Comparação de opção de segurança no nível de linha

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opção RLS</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Útil quando</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prós</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Contras</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro de usuário manual</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Você faz uma prova de conceito ou testando a funcionalidade de filtragem do usuário</li><li>Você cria uma pasta de trabalho estática para usar com um grupo imutável de usuários</li><li>Você entende o risco de segurança de dados de ter as permissões definidas incorretamente</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Simples em pequena escala</li><li>Mapeamento fácil de entender</li><li>Bom para teste</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Manutenção difícil</li><li>Precisa atualizar o filtro e republicar conforme as alterações da base de usuários</li><li>As permissões devem ser protegidas para evitar que os usuários vejam dados não filtrados</li><li>Deve ser replicado em cada pasta de trabalho</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro de usuário dinâmico</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Você não tem uma licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span></li><li>Os dados contêm informações que você pode usar para filtrá-los</li><li>Você entende o risco de segurança de dados de ter as permissões definidas incorretamente</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativamente fácil de configurar</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>As permissões devem ser protegidas para evitar que os usuários vejam dados não filtrados</li><li>Deve ser replicado em cada pasta de trabalho ou fonte de dados</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Política de dados</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Você não tem uma licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span></li><li>Os dados contêm informações que você pode usar para filtrá-los</li><li>A facilidade de segurança dos dados é uma preocupação significativa</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Centralizada</li><li>Segura</li><li>Manutenção fácil</li><li>As responsabilidades pela segurança e análise podem ser separadas</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span> necessária</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS no banco de dados</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Seu banco de dados tem uma segurança RLS existente embutida no banco de dados</li><li>Você não está usando extrações</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Pode já estar integrado no banco de dados da sua organização</li><li>As políticas podem ser aplicadas a clientes de banco de dados diferentes do Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Deve usar consultas ao vivo</li><li>Pode ter limitações ou requisitos. A equipe de TI pode identificá-los</li></ul></td></tr></tbody></table>

## Qual opção de segurança em nível de linha devo usar?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Sua organização tem uma solução RLS preferencial no banco de dados que funciona para este projeto?</td><td style="text-align: center;">→ Sim →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rls_datasource.htm" class="xref">Segurança em nível de linha no banco de dados</a></td></tr><tr><td><p style="text-align: center;">↓ Não ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Você tem uma licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span>?</p></td><td style="text-align: center;">→ Sim →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/dm_vconn_overview.htm" class="xref">Sobre conexões virtuais e políticas de dados</a></td></tr><tr><td><p style="text-align: center;">↓ Não ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">É uma prova de conceito, um teste básico de filtro de usuário ou uma pasta de trabalho estática com usuários imutáveis?</td><td style="text-align: center;">→ Sim →</td><td style="background-color: #f5f5f5;">Consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#create-user-filter" target="_blank">Usar um filtro de usuário manual</a></td></tr><tr><td><p style="text-align: center;">↓ Não ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#dynamic" target="_blank">Usar um filtro de usuário dinâmico</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>