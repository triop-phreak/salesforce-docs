---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c1100940b120d9fedccf011a46c9ca8d4a0f4dca17f76e6b34169cbbd6c4fec
title: Segurança do Data Connect
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/data_connect_security.md
canonical_url: https://help.tableau.com/current/online/pt-br/data_connect_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6111de2367c13ea8aacc161790dffce23fa9415e5df1d7846394cc0ddd5fb91
description: Understand Data Connect security architecture, layers, and authentication.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Segurança do Data Connect

A partir de setembro de 2025, o Tableau Data Connect não estará mais disponível para novas implantações. Recomendamos que os clientes existentes migrem sua implantação do Data Connect para [Private Connect](https://help.tableau.com/current/online/pt-br/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm). O Data Connect será descontinuado no futuro.

O Data Connect opera como um modelo de responsabilidade compartilhada. Com este modelo, você fornece os recursos de computação físicos ou virtuais, e o Tableau hospeda e gerencia o cluster de Kubernetes do Data Connect nesses recursos. O Tableau reduz a sobrecarga de administração gerenciando, monitorando e mantendo remotamente o cluster Kubernetes. Com a capacidade de executar ações corretivas para permitir disponibilidade contínua, o Tableau elimina a necessidade de monitorar o tráfego e o status da conexão. Além disso, para reduzir a latência e o congestionamento da rede, o Data Connect permite determinar o data center, os locais de borda e os ambientes que melhor atendem aos seus requisitos de desempenho. Neste modelo, o Tableau é responsável por operar o serviço Data Connect com segurança e você é responsável por gerenciar as camadas de infraestrutura e rede.

![Vários componentes do ambiente Data Connect e a responsabilidade de gerenciar esses componentes.](/tableau/current/pt-br/online/pt-br/Img/data_connect-security_894x611.png)

## Projetos de segurança

O Data Connect aplica os seguintes designs de segurança:

- O Data Connect é um serviço de plano de controle e não tem acesso aos seus dados. O componente subjacente ao serviço Data Connect é o Tableau Bridge.
- Para facilitar a transferência segura de dados, o Data Connect usa o Tableau Bridge, que utiliza web sockets seguros para estabelecer conexões persistentes com o Tableau Cloud.
- O serviço Data Connect não interage com credenciais de banco de dados ou acesso ao banco de dados. As credenciais do banco de dados são armazenadas com segurança no Tableau Cloud e são repassadas ao cliente do Tableau Bridge selecionado para executar a atualização.
- Toda a comunicação é iniciada por trás do seu firewall e, portanto, não requer nenhuma regra de firewall de entrada explícita adicional para gerenciar exceções.

Entre outras operações, o cliente do Bridge é responsável por acessar seus dados e estabelecer conexões seguras de web socket com o Tableau Cloud. Consulte [Segurança do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm).

## Arquitetura

![](/tableau/current/pt-br/online/pt-br/Img/data_connect_setup_579x566.png)

1. O Tableau Cloud se comunica com o serviço de orquestração do Kubernetes para implantar, monitorar e gerenciar a orquestração do Kubernetes.
2. Ao inicializar o Data Connect, uma conexão segura é estabelecida com o serviço do provedor de orquestração pela porta 443.
3. Após a configuração do serviço, um cluster Kubernetes implanta um ou mais contêineres com clientes Bridge. Esses clientes do Bridge serão responsáveis por executar cargas de trabalho do Tableau.
4. Os usuários do Tableau Cloud fazem login no Tableau Cloud para interagir com o serviço Data Connect.
5. Na configuração, os clientes do Bridge inicializam uma conexão com o Tableau Cloud usando HTTPS. Após a conexão bem-sucedida, os clientes do Bridge iniciam uma comunicação bidirecional segura com seu ambiente do Tableau Cloud usando uma conexão WebSocket (wss://).
6. Consultas iniciadas no Tableau Cloud são executadas em seu banco de dados para dar suporte à análise do usuário final.

## Camadas de Segurança

A solução Data Connect tem três camadas. O _aplicativo_ que está instalado na sua infraestrutura, a camada de _orquestração_ usada para implantar e gerenciar aplicativos e a _infraestrutura_ de rede e de hardware de suporte .

- Camada de aplicação: autenticação de banco de dados, envio de dados para o Tableau Cloud e considerações de rede, consulte [Segurança do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm).
- Camada de orquestração: veja a seção, [Orquestração de contêineres](#orchestration), abaixo.
- Camada de infraestrutura: no modelo de responsabilidade compartilhada do Data Connect, a segurança da infraestrutura em si será de sua responsabilidade. Detalhes de segurança sobre como a camada de orquestração do Data Connect interage com sua infraestrutura são abordados nas seções abaixo.

## Configuração de serviço

Durante a configuração do Data Connect, você será responsável por configurar e iniciar o serviço dentro da sua rede. Este processo fornece o nível correto de acesso e especifica quais nós de acesso a dados integrar ao seu site do Tableau Cloud. Para obter detalhes descrevendo a configuração do serviço para Data Connect, consulte [Etapa 1: configurar seu cluster](https://help.tableau.com/current/online/pt-br/data_connect_setup.htm#setup-cluster).

Na inicialização da solução Data Connect, ocorre o seguinte:

- A integridade do nó do Data Connect é validada.
- Uma conexão segura é estabelecida com o serviço do provedor de orquestração pela porta 443.
- O software de operações do Kubernetes é baixado e instalado no computador. Esse software permite que o Tableau implante e gerencie remotamente o Data Connect.
- As informações do nó Data Connect são consultadas pela conexão segura para manter a integridade do serviço.

Seus dados nunca são transferidos pela conexão de orquestração.

## Comunicação do Tableau Cloud

Toda a comunicação da infraestrutura com o Tableau Cloud é iniciada por trás do seu firewall. Você não precisa gerenciar exceções adicionais.

Para obter mais informações sobre a comunicação do Data Connect e as configurações de infraestrutura, consulte [Especificações de rede](https://help.tableau.com/current/online/pt-br/data_connect_get_started.htm#Networki).

## Autenticação do Tableau Cloud

O Data Connect cria tokens de autenticação que são usados para proteger a conexão do Tableau Bridge com Tableau Cloud. Esses tokens são específicos do site e são usados pelo pool de clientes Bridge ao qual estão associados. Os tokens são armazenados em [segredos do Kubernetes](http://kubernetes.io/docs/concepts/configuration/secret/) no cluster, que é gerenciado pelo Data Connect. Os clientes Bridge implantados nesse cluster acessam esses tokens para fazer login no Tableau Cloud, mas os tokens não são armazenados nos clientes.

Para manter o serviço do Data Connect funcionando sem problemas, os administradores de site de todos os sites que usam Data Connect precisam atualizar o token para seu pool a cada 90 dias no Tableau Cloud. Se os tokens não forem atualizados, os clientes Bridge nesse pool não poderão se autenticar no site do Tableau Cloud e os trabalhos que usam esse pool falharão.

## Autenticação de banco de dados

Você pode encontrar mais detalhes sobre autenticação em [Segurança do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm).

No contexto da autenticação de banco de dados, é importante entender que o Data Connect oferece suporte apenas a agendamentos de atualização do Bridge e não a agendamentos legados do Bridge.

## Orquestração de contêineres

A camada de orquestração é exclusivamente uma camada de controle e não tem acesso à camada de dados e, portanto, não interage com os dados do cliente. O único aspecto do Data Connect que interage com a camada de dados é o aplicativo instalado na sua infraestrutura. Este aplicativo é o cliente do Bridge.

## Perguntas frequentes sobre segurança

### Qual código é provisionado nos contêineres?

Além do software necessário para as operações do Kubernetes (kops), o Tableau Bridge for Linux for Containers é implantado. Você deve provisionar drivers de banco de dados ao criar a imagem base.

### Como posso gerenciar vulnerabilidades detectadas no software implantado pelo Data Connect?

Você fornece todo o software implantado pelo Data Connect por meio da imagem base. Para alterar o software implantado, você fornece uma nova imagem base. A imagem será então implantada em todos os nós do Data Connect naquele pool.

### Qual nível de acesso ao computador o Data Connect exige?

O Data Connect requer acesso de nível administrativo à sua infraestrutura. Esse acesso permite que o Tableau atualize e mantenha o serviço.