---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c07e5620c5cf7be312d24888d0f5c99366e8f3166a4ed5a1704d810f60a2493
title: Planejar sua implantação do Data Connect
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/pt-br/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c025f99f990f730fba0063760bdaf7a3de4cbf746408cb35aa67af8eb70245f9
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Planejar sua implantação do Data Connect

A partir de setembro de 2025, o Tableau Data Connect não estará mais disponível para novas implantações. Recomendamos que os clientes existentes migrem sua implantação do Data Connect para [Private Connect](https://help.tableau.com/current/online/pt-br/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm). O Data Connect será descontinuado no futuro.

O Data Connect é um serviço de assinatura paga disponível para clientes do Tableau Cloud Enterprise e do Tableau. Após adquirir o Data Connect, o administrador do site poderá configurar o serviço na página de configurações do Tableau Cloud.

### Especificações de infraestrutura

- **Calcular**: um local para hospedar o Data Connect. Pode ser bare metal ou VM e pode estar localizado em uma rede privada ou na nuvem.
- **Sistema operacional (SO)**: uma instalação atualizada e corrigida de uma distribuição Linux compatível.
- **Armazenamento**: espaço de armazenamento alocado para hospedar o sistema operacional, o Data Connect e as extrações que ele cria ao executar atualizações.
- **Rede**: a computação deve ser capaz de se conectar à sua fonte de dados e a dois locais na Internet pública.

### Especificações do nó

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Número de nós</td><td><p>Carga de trabalho de produção mínima: três nós por rede</p><p>Carga de trabalho mínima de desenvolvimento/teste: um nó por rede</p></td></tr><tr><td>vCPU</td><td>Mínimo: 8 vCPU<br>Recomendado: 16 vCPU ou mais</td></tr><tr><td>Memória</td><td>Mínimo: 16 GB<br>Recomendado: 64 GB ou mais</td></tr><tr><td>Volume raiz</td><td><p>Mínimo: 100 GB</p><p>Recomendado: 200 GB</p></td></tr><tr><td>Volume variável</td><td><p>Mínimo: 100 GB</p><p>Recomendado: 200 GB</p></td></tr><tr><td><p>Armazenamento (dois discos)</p><p><b>Importante</b>: o disco secundário deve estar bruto e não formatado.</p></td><td><p>Disco raiz <br>Mínimo: 200 GB de espaço em disco <br>Recomendado: maior que 300 GB</p><p>Disco secundário<br>Mínimo: 200 GB<br>Recomendado: maior que 500 GB</p></td></tr><tr><td>Permissão</td><td>Acesso root ao host</td></tr></tbody></table>

### Sistema operacional Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distribuições compatíveis</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Especificações de rede

Para obter mais informações sobre os relacionamentos dos componentes do Data Connect, consulte [Arquitetura](https://help.tableau.com/current/online/pt-br/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Filtragem de proxy</td><td>Consulte a <a href="https://help.tableau.com/current/online/pt-br/to_bridge_security.htm">Filtragem opcional do proxy de encaminhamento</a>.</td></tr><tr><td>Comunicação bidirecional com Tableau Cloud na porta 443 (camada de aplicação)</td><td rowspan="2">O intervalo de endereços IP é exclusivo para cada Tableau Cloud pod. Para determinar a faixa de endereço IP, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_tableau_online_ip_authorization.htm" target="_blank">Autorizar acesso aos dados na nuvem publicados no Tableau Cloud</a>.</td></tr><tr><td>Solicitações de saída para validação de certificação na porta 80 (camada de aplicativo)</td></tr><tr><td>Autenticação de cliente TLS de saída na porta 443 com autenticação TLS mútua <br>(Camada de orquestração)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Listagem de saída de nomes de domínio totalmente qualificados (FQDN)<br>(Camada de orquestração)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluented-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>evento.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Rede interna</p></td><td><p>Os nós do cluster precisarão do mesmo acesso de rede à fonte de dados exigido pelo <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Regras de rede de entrada</p><p>Para habilitar a comunicação entre os nós dentro do ambiente, configure regras de rede nos nós dessas portas.<br></p></td><td><p>Intervalos de porta:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Permissions do Tableau Cloud</td><td>Função de administrador do site e as credenciais para acessar a fonte de dados.</td></tr><tr><td>Fonte de dados</td><td>Um método de autenticação para a fonte de dados atualmente aceita pelo Conector de dados e acessível pela rede no cluster.</td></tr></tbody></table>

### Acesso ao banco de dados

O Data Connect usa conectores do Tableau para se conectar a bancos de dados diferentes para manter a atualização dos dados. Alguns desses conectores exigem que os drivers se comuniquem com os bancos de dados. Para obter drivers para conectores aceitos pelo Data Connect, vá Tableau página [Download do driver](http://www.tableau.com/pt-br/support/drivers) no site do Tableau. O Data Connect aceita apenas drivers Linux. Certifique-se de usar as instruções listadas para cada banco de dados.

### Autenticação de banco de dados

Os dados subjacentes aos quais uma fonte de dados, fluxo do Prep Conductor, ou conexão virtual se conecta, muitas vezes, exigem autenticação. Se a autenticação for necessária, o publicador ou proprietário pode configurar como as credenciais do banco de dados são obtidas.

#### Fontes de dados

As opções de configuração de autenticação _Solicitar usuário_ ou _Senha inserida_.

- Se a fonte de dados for definida para solicitar usuários, as credenciais do banco de dados não serão armazenadas com a conexão. Isso significa que um usuário que abre a fonte de dados (ou pasta de trabalho que usa a fonte de dados) deve inserir suas próprias credenciais de banco de dados para acessar os dados.
- Se uma fonte de dados for configurada com a senha inserida, as credenciais do banco de dados serão salvas com a conexão e usadas por qualquer pessoa que acesse a fonte dos dados (ou atualize a fonte de dados).

Para obter mais informações, consulte [Definir credenciais para acessar os dados de trabalho publicados](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor e conexões virtuais

As credenciais do banco de dados são armazenadas em um fluxo do Prep ou em uma conexão virtual. Para fluxos do Prep, as credenciais são usadas quando um fluxo do Prep Conductor é executado. Para conexões virtuais, essas credenciais são usadas por qualquer pessoa que acessa a conexão virtual.

Para obter mais informações sobre o gerenciamento de credenciais de fonte de dados, consulte [Segurança do Data Connect](https://help.tableau.com/current/online/pt-br/data_connect_security.htm).

## Planejamento de capacidade

Há diversas ferramentas disponíveis para os administradores gerenciarem a capacidade de suas cargas de trabalho no Data Connect.

![Os componentes do serviço Data Connect incluem rede privada, pools, clusters e nós.](/tableau/current/pt-br/online/pt-br/Img/data_connect_object_relationship.png)

### Gerenciamento de cluster

Os clusters do Data Connect são compostos de nós que acessam dados dentro de uma rede privada especificada. Esses nós podem acessar qualquer banco de dados dentro de sua rede para o qual foram configurados para acessar. Todos os clientes do Bridge em todos os nós desse cluster podem lidar com cargas de trabalho para qualquer site que tenha acesso ao cluster. Para aumentar a capacidade de um cluster, você pode adicionar nós ao cluster para aumentar a taxa de transferência ou aumentar o tamanho do computador (CPU, memória, etc.).

### Balanceamento de carga com pools

Cada cluster usa um pool para balancear a carga do tráfego entre todos os clientes do Bridge no cluster. Ter vários nós em cada cluster garante que você tenha vários clientes do Bridge disponíveis para lidar com o tráfego associado ao pool. Para cada domínio adicionado a um pool, todo o tráfego para esse domínio é balanceado em carga no cluster. Os domínios não podem ser adicionados a mais de um pool em um site. Este projeto garante que o tráfego seja roteado adequadamente.

### Limites do site

Há limites de site impostos aos trabalhos entregues pelo Data Connect para garantir uma boa experiência para todos os clientes no Tableau Cloud. Os limites impostos são os mesmos impostos para o Tableau Bridge porque o Data Connect está implantando o Tableau Bridge em seu nome para atender a consultas de banco de dados. Para obter mais informações sobre a capacidade do site, consulte [Capacidade do site do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_site_capacity.htm).

Para obter mais informações sobre o planejamento de capacidade, baixe o whitepaper, [Acesso aos seus dados de rede privada com o Tableau Cloud](https://www.tableau.com/pt-br/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).