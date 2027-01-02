---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf829cd331a19ffd98b981f6c56312c6f54bdc78fb4fedda102fb23a81994fc4
title: Segurança do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_security.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b23176d7d4f35bba9eefd3068420ee7135249b665adab5b2e7c4f114834afb3
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Segurança do Bridge

O Tableau Bridge aplica os seguintes designs de segurança:

- Toda a comunicação é iniciada com a proteção do firewall da rede privada e, portanto, não exige que você gerencie exceções adicionais.
- Os dados em trânsito entre o Tableau Bridge e o Tableau Cloud são criptografados.
- As credenciais do banco de dados serão armazenadas no computador usando o gerenciador de credenciais do Windows se a fonte de dados ou conexão virtual estiver configurada para usar as agendas do Bridge (herdado). Para as agendas de atualização, as credenciais são repassadas ao cliente selecionado para realizar a atualização.

Encontre mais detalhes sobre a segurança do Bridge nas seções abaixo.

## Segurança de transmissão

**Observação**: o Tableau Bridge usa a porta 443 para fazer solicitações de saída da Internet para Tableau Cloud e a porta 80 para solicitações de saída de validação do certificado.

O Tableau Bridge inicia uma comunicação bidirecional segura com seu ambiente do Tableau Cloud usando uma conexão WebSocket (wss://). A conexão WebSocket é persistente e coordena o upload de dados entre o Bridge e o Tableau Cloud. Todos os usuários são autenticados e autorizados antes da conexão ser estabelecida, e todas as entradas são validadas como provenientes de fontes confiáveis no Tableau Cloud.

## Autenticação

Há dois pontos de autenticação primários para o Bridge: Tableau Cloud e dados de rede privada.

Se o cliente estiver desvinculado ou você atualizar para uma nova versão, não será necessário fazer login novamente. Nesse cenário, o Bridge usa o token existente salvo localmente no armazenamento de credenciais do Windows.

Se o cliente for encerrado ou a opção Sair na barra de tarefas do Windows for usada, será necessário fazer login novamente e fornecer credenciais. Isso cria um novo token de atualização que é salvo no armazenamento de credenciais do Windows.  

Você pode verificar os tokens no gerenciador de credenciais e verificar as credenciais genéricas para _TABLEAU\_CONNECTIONS\_online.tableau.com_.

### Tableau Cloud

Para se conectar ao Tableau Cloud, as credenciais do usuário do Tableau Cloud são inseridas por meio do cliente Bridge.

Depois que 1) as credenciais forem inseridas, 2) o Tableau Cloud retornará um token de autorização. O 3) token é armazenado no computador no qual o cliente está em execução, usando o gerenciador de credenciais do sistema operacional Windows. O Bridge usa o token para executar várias tarefas, como baixar as informações da agenda de atualização de uma extração.

![Um diagrama ilustra a jornada das credenciais do usuário de uma máquina para o Tableau Cloud.](/tableau/current/pt-br/online/pt-br/Img/bridge_security_auth_cloud_overview_sz.png)

### Dados da rede privada

Para acessar dados de rede privada, algumas fontes de dados ou conexões virtuais requerem autenticação usando credenciais de banco de dados. Dependendo do tipo de conexão do conteúdo, o cliente lida com as credenciais de banco de dados de uma das seguintes maneiras:

- Em **conexões em tempo real e conexões de extração que usam agendas de atualização**, as credenciais do banco de dados são enviadas no momento da solicitação e usam uma conexão TLS 1.2.
- Em **conexões de extração que usam agendas do Bridge herdado**, se a fonte de dados exigir credenciais de banco de dados, essas credenciais deverão ser inseridas diretamente no cliente. As credenciais de banco de dados são armazenadas no computador que utiliza o gerenciador de credenciais do sistema operacional Windows. O cliente envia as credenciais de banco de dados para o banco de dados, que também está protegido pelo firewall da rede privada, no horário da atualização agendada.

O cliente suporta segurança baseada em domínio (Active Directory) e as credenciais de nome de usuário/senha para acessar dados da rede local.

## Mudanças no firewall da rede privada

O cliente Bridge não mudanças no firewall da rede privada. Isso ocorre porque o cliente faz apenas conexões de saída com o Tableau Cloud. Para permitir conexões de saída, o cliente usa os seguintes protocolos, dependendo do tipo de conexão usado pelo conteúdo:

- Em **conexões em tempo real e conexões de extração que usam agendas de atualização,** Secure WebSockets (wss://).
- Em **conexões de extração que usam agendas do Bridge (herdado),** HTTP Secure (https://).

## Acesso a dados da rede privada

O cliente Bridge inicia as conexões com dados da rede privada em nome do Tableau Cloud. O processo pelo qual a conexão é iniciada depende do tipo de conexão e de conteúdo.

- Para **fontes de dados com conexões em tempo real ou virtual**, o cliente 1) estabelece uma conexão persistente com um serviço do Tableau Bridge, que é a parte do cliente que reside no Tableau Cloud, usando Secure WebSockets (wss://). O cliente aguarda uma resposta do Tableau Cloud antes de 2) iniciar uma consulta em tempo real aos dados da rede privada. O cliente 3) transmite a consulta para os dados da rede privada e, em seguida, 4) retorna os dados da rede privada usando 5) a mesma conexão persistente.
    
    ![Um diagrama do processo de conexão entre o cliente do Tableau Bridge e o serviço do Tableau Bridge para acesso a dados de rede privada.](/tableau/current/pt-br/online/pt-br/Img/bridge_security_live_cloud_sz.png)
- Para **fontes de dados com conexões de extração que usam agendas de atualização**, o cliente 1) estabelece uma conexão persistente com um serviço do Tableau Bridge, que é a parte do cliente que reside no Tableau Cloud, usando Secure WebSockets (wss://). Em seguida, o cliente aguarda uma solicitação do Tableau Cloud para novas agendas de atualização. Quando o cliente recebe as solicitações, 2) o cliente entra em contato com o Tableau Cloud usando uma conexão segura (https://) para os arquivos de fonte de dados (.tds). 3/4) Em seguida, o cliente se conecta aos dados da rede privada usando as credenciais inseridas que estão incluídas na solicitação do trabalho. O cliente 5) criará uma extração dos dados e 6) republicará a extração no Tableau Cloud usando o serviço do Tableau Bridge. As etapas de 2 a 6 podem estar ocorrendo em paralelo para permitir a ocorrência de várias solicitações de atualização.
    
    ![Um diagrama da conexão entre um cliente do Tableau Bridge, o Tableau Cloud e um banco de dados de rede privada é exibido.](/tableau/current/pt-br/online/pt-br/Img/bridge_security_online_cloud-sz.png)
- Em **fontes de dados com conexões de extração que usam agendadas do Bridge herdado**, o cliente 1) entra em contato com o Tableau Cloud por uma conexão segura (https://) para novas agendas de atualização e arquivos de fonte de dados (.tds). Se 2) essas informações estiverem disponíveis no horário agendado, 3/4) o cliente se conectará aos dados da rede privada usando as credenciais armazenadas. O cliente 5) criará uma extração dos dados e 6) republicará a extração no Tableau Cloud usando um serviço do Tableau Bridge. O serviço do Tableau Bridge é uma parte do cliente que reside no Tableau Cloud.
    
    ![Um diagrama de um cliente do Tableau Bridge interage com uma rede de dados.](/tableau/current/pt-br/online/pt-br/Img/bridge_security_extract_cloud_sz.png)

## Filtragem de proxy de encaminhamento

Para garantir que os dados sejam transmitidos somente para o Tableau Cloud, recomendada implementar a filtragem baseada em domínio nas conexões de saída (filtragem de proxy de encaminhamento) no cliente do Bridge. Após a conexão de saída inicial, a comunicação é bidirecional.

O Tableau Bridge não oferece suporte à autenticação de proxy manual ou de passagem.

A lista a seguir contém os nomes de domínio parcialmente qualificados que o Bridge usa para conexões de saída:

- **\*.online.tableau.com**
- **\*.compute-1.amazonaws.com**, o nome de host DNS público do Amazon VPC, que assume o formulário ec2-<public-ipv4-address>.compute-1.amazonaws.com, para a região eua-east-1
- **\*.compute.amazonaws.com**, o nome de host DNS público da Amazon VPC, que assume o formulário ec2-<public-ipv4-address>.compute.amazonaws.com, para todas as outras regiões (fora de us-east-1)
- (Opcional) **\*.salesforce.com**, **id.tableau.com** e **identity.idp.tableau.com** se a autenticação multifator (MFA) com a autenticação do Tableau (Tableau com MFA) estiver habilitada para o site e o ambiente estiver usando proxies que impedem os clientes de acessar outros serviços necessários
- (Opcional) **crash-artifacts-747369.s3.amazonaws.com**, usado para receber relatórios de despejo de falha
- (Opcional) **s3-us-west-2-w.amazonaws.com**, usado para receber relatórios de despejo de falha
- (Opcional) **s3-w-a.us-west-2.amazonaws.com**, usado para receber relatórios de despejo de falha
- (Opcional) **bam.nr-data.net**, usado para as plataformas analíticas da Web da New Relic
- (Opcional) **js-agent.newrelic.com**, envia dados de desempenho para a New Relic