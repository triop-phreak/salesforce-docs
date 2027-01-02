---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df77d17d213a3cc081cd358295c909dc41a3ffe725f20b97f0b58708dc5212ce
title: Licença Data Management
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5f649edf7833fdcff7590f5e99d892a030f4328094c77cc43841efe50c8b50a
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Licença Data Management

**Importante:** a partir de 16 de setembro de 2024, o Dados Management não estará mais disponível como uma opção complementar independente. Os recursos do Data Management só estarão disponíveis se você o adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

A Data Management inclui Tableau Catalog, Tableau Prep Conductor, conexões virtuais e políticas de dados.Está incluído nas seguintes edições.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Entre em contato com o gerente da conta (ou vá até a página de [preços](https://www.tableau.com/pt-br/pricing/teams-orgs) do Tableau) para obter mais informações.

A Data Management só pode ser ativada em uma implantação licenciada do Tableau Server.Uma implantação inclui uma instalação licenciada de produção e instalações licenciadas de não produção do Tableau Server, que oferecem suporte à instalação de produção.Para obter mais informações sobre a implantação, consulte a [Documentação do EULA](http://www.tableau.com/legal/Documentation).

## Tableau Prep Conductor

Ao adquirir licenças Enterprise ou Server+, é necessário ativar o Prep Conductor no Tableau Server.Para obter mais informações, consulte [Habilitar e configurar o Tableau Prep Conductor no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_config_server_overview.htm).

- Quando Data Management está ativo e habilitado, é possível agendar fluxos no Tableau Server ou Tableau Cloud e monitorar fluxos.
- Quando Data Management for removido ou desativado, ou se a licença do Data Management expirar, a capacidade de agendar fluxos será desabilitada.
- Se a licença do Tableau Server ou do Tableau Cloud ainda estiver ativa e válida, você poderá baixar os fluxos usando a API REST do Tableau Server.Para obter mais informações, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Após adquirir licenças Enterprise ou Server+, é necessário ativar o Catalog no Tableau Server.Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/server-linux/pt-br/dm_catalog_enable.htm).

Quando Data Management está ativo e habilitado, é possível usar o Tableau Catalog para descobrir dados, limpar ativos de dados, realizar análises de impacto e rastrear a linhagem dos dados usados no conteúdo do Tableau.

Quando Data Management é removido, desativado ou licença o expira, as informações permanecem no servidor.As informações específicas do Tableau Catalog só podem ser acessadas usando a API de metadados do Tableau, ela deixa de ser exibida no produto.As APIs de gravação para todas as novas informações do Tableau Catalog (por exemplo, descrições de tabela, avisos de qualidade de dados, descrições de coluna) são desabilitadas.Você ainda pode ler as informações usando a API de metadados, mas as permissões em tabelas e bancos de dados não podem ser gerenciadas explicitamente no produto.Para obter mais informações, consulte [API de metadados](https://help.tableau.com/current/api/metadata_api/pt-br/index.html).

## Conexões virtuais e políticas de dados

Ao adquirir licenças Enterprise ou Server+, as conexões virtuais e as políticas de dados são habilitadas automaticamente no Tableau Server.

- Quando Data Management estiver ativa e habilitada, você pode usar conexões virtuais para criar recursos compartilháveis que fornecem um ponto de acesso central aos dados.Você também pode criar políticas de dados que permitem filtrar dados para usuários usando segurança centralizada em nível de linha.
- Quando Data Management é removida, desativada ou a licença expira, as informações permanecem no servidor, mas não são acessíveis.
- Quando Data Management é reativada, as informações são restauradas no servidor e ficam acessíveis.

## Como funciona o licenciamento de Data Management

Uma implantação do Tableau Server pode ser baseada no usuário ou no núcleo, dependendo da licença adquirida.

### Baseada no usuário

Uma métrica de licença baseada no usuário permite implantar o Tableau Server em um único computador ou em vários computadores em um cluster.Cada usuário que acessa o Tableau Server deve estar licenciado.Os administradores adicionam e licenciam os usuários.A primeira chave do produto do Creator ou do Explorer adicionada ao Tableau Server vai ativá-lo e será usada pelo Administrador do servidor.

A chave do produto do Data Management habilita os recursos incluídos no nível de implantação , e esses recursos são licenciados para todos os usuários que já estão licenciados para Tableau Server.

### Baseada no núcleo

Uma métrica de licença baseada no núcleo não impõe restrições sobre o número de contas de usuário no Tableau Server.Em vez disso, a licença especifica o número máximo de núcleos do computador para que você possa executar o Tableau Server.

**Observação:** quando você compra e usa o licenciamento baseado no núcleo, aplique tanto a chave do produto Data Management quanto a chave do produto Resource Core para a implantação do Tableau.A primeira chave permite que os fluxos sejam executados no Tableau Server, embora o Tableau Prep Conductor e a segunda chave adicionem os núcleos adicionais para os nós do Tableau Prep Conductor.Todas as chaves do produto estão disponíveis no [Portal do cliente](http://customer.tableau.com/).

Normalmente, o número total de núcleos em todos os computadores não deve exceder o número total permitido pela licença do Tableau Server.Quando você ativa a chave do produto de Data Management na implantação do Tableau Server, ela inclui um número específico de núcleos do Tableau Prep Conductor.Nesse cenário, o número total de núcleos em todos os computadores não deve exceder o número total permitido pela licença do Tableau Server e pela licença do Data Management juntas.

Neste tópico, vamos consultar os núcleos licenciados por meio da licença do Tableau Server como núcleos do Tableau Server e os núcleos licenciados por meio do Data Management como núcleos do Tableau Prep Conductor.

Veja abaixo alguns conceitos aplicáveis à maneira como o licenciamento é adotado em uma métrica Baseada no núcleo:

- Um nó pode ser licenciado apenas por um dos tipos, núcleos do Tableau Server ou núcleos do Tableau Prep Conductor.
- Os núcleos do Tableau Prep Conductor são aplicados a qualquer nó dedicado a executar o Tableau Prep Conductor e quando o Processador em segundo plano desse nó é definido para executar somente trabalhos em segundo plano de fluxo.Nesse caso, o número total de núcleos nesse nó não pode exceder o número de núcleos permitido pela licença do Data Management.Se esse nó tiver algum outro processo licenciado habilitado, além do Tableau Prep Conductor, Processador em segundo plano e Processador de dados, será necessário utilizar uma licença de núcleo do Tableau Server.
- Como mencionado acima, a função de nó do Processador em segundo plano também afeta a licença usada por um nó.Por exemplo, se a função de nó do Processador em segundo plano estiver definida para executar trabalhos de todos os tipos (esse é o padrão), esse nó será licenciado por meio dos núcleos do Tableau Server.Para obter mais informações sobre as funções do nó, consulte [Funções do nó no Tableau Server](https://help.tableau.com/current/server/pt-br/server_node_roles.htm).
    
    Veja a tabela e o fluxo de decisão a seguir para entender como um nó é licenciado:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Se um nó tiver...</b></td><td><b>o núcleo no nó é contado para...</b></td><td><b>o nó é licenciado utilizando o...</b></td></tr><tr><td><p>um dos seguintes processos habilitado:</p><ul><li>Servidor de aplicativos</li><li>Processador em segundo plano (a função de nó é definida para executar todos os trabalhos)</li><li>Armazenamento de arquivo</li><li>Servidor de dados</li><li>VizQL Server</li></ul></td><td>Contagem total de núcleos do Tableau Server.</td><td>Núcleos do Tableau Server.</td></tr><tr><td><p>somente os seguintes processos habilitados:</p><ul><li>Tableau Prep Conductor</li><li>Processador em segundo plano (a função de nó é definida para executar somente fluxos)</li><li>Processador de Dados</li></ul></td><td><p>Número total de Tableau Prep Cores adquiridos por meio do <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Observação:</b> se não houver núcleos do Tableau Prep Conductor disponíveis, mas os núcleos do Tableau Server estiverem disponíveis, os núcleos do Tableau Server serão utilizados.</p></td><td><p>Núcleos do Tableau Prep incluídos no <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Observação:</b> se não houver núcleos do Tableau Prep Conductor disponíveis, mas os núcleos do Tableau Server estiverem disponíveis, os núcleos do Tableau Server serão utilizados.</p></td></tr></tbody></table>

![fluxo de decisão de licenciamento](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_licensing_flow_chart.png)

Para obter mais informações sobre os processos licenciados, consulte [Processos do Tableau Server](https://help.tableau.com/current/server/pt-br/processes.htm).

Para saber mais sobre o licenciamento do Tableau Server, consulte [Visão geral do licenciamento do Tableau Server](https://help.tableau.com/current/server/pt-br/license_server_overview.htm).