---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9366c83678fc375eaf136ae3730d0d2635d2c65084abee2990995190079a8242
title: Conexão privada de saída para o Microsoft SQL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e361f1e0b9607712409bacf43976deb43d40635e4e1a9b926d936de6a98fa51d
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para o Microsoft SQL

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/current/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).

## Pré-requisitos

1. Se o banco de dados estiver hospedado no RDS: [Configurar o ambiente Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Criar e conectar-se a uma instância de banco de dados do Microsoft SQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [Crie um balanceador de carga de rede para ficar à frente da instância](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Se seu site do Tableau Cloud e sua instância Microsoft SQL estiverem em regiões diferentes, certifique-se de que o balanceador de carga esteja implantado em várias zonas de disponibilidade da AWS. Se o balanceador de carga estiver implantado em várias zonas de disponibilidade AWS, habilite o balanceamento de carga entre zonas.
4. [Crie um serviço de endpoint VPC para o balanceador de carga de rede](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Se o site do Tableau Cloud e a instância do Microsoft SQL estiverem em regiões diferentes, verifique se a região do site do Tableau Cloud está na guia Regiões compatíveis do serviço de endpoint.

## Informações do Tableau Cloud para o provedor de dados

O ARN do IAM precisa ser adicionado como uma entidade de segurança permitida no serviço de endpoint do AWS.

Para obter o ARN do IAM:

1. Faça login no Tableau Cloud Manager (TCM).
2. Vá até Configurações.
3. Selecione a guia Conexão privada.
4. Expanda regiões IAM e ARNs.
5. Encontre a região do seu site do Tableau Cloud.
6. No menu Ações (...), selecione Copiar ARN do IAM.

Depois de copiar o ARN do IAM de Tableau Cloud, permita-o como uma entidade de segurança permitida no serviço de endpoint de acordo com as instruções em [Configurar um serviço de endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Informações do provedor de dados para Tableau Cloud

Use o Console de Gerenciamento do AWS ou a CLI do AWS para obter o nome do serviço de endpoint necessário para a caixa de diálogo Criar conexão privada do Tableau Cloud.

## Abordagem alternativa

Como uma alternativa para as etapas de alto nível nos Pré-requisitos e nas seções subsequentes, você pode usar a postagem do blog [Aprimorar a segurança de dados do Agentforce com conexão privada para Salesforce Data Cloud e Amazon Redshift – Parte 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) para obter informações sobre como configurar uma conexão privada entre Redshift e Salesforce Data Cloud. Em vez disso, ajuste as instruções conforme descrito abaixo para trabalhar com o Microsoft SQL e Tableau Cloud.

Na postagem do blog, siga completamente as instruções nestas seções:

- Crie um grupo de segurança para o Balanceador de Carga de Rede
- Crie um grupo de destino
- Crie um balanceador de carga

Em seguida, na seção "Criar um serviço de endpoint" da postagem do blog:

- Em vez das etapas de 9 a 12, use a seção [Informações do Tableau Cloud para o provedor de dados](#private-connect-info-for-data-provider) acima para obter o ARN do IAM.
- Na etapa 14, use o ARN do IAM no lugar da ID principal ao adicionar entidades permitidas ao serviço de endpoint.
- Na etapa 15, anote o nome do serviço de endpoint.
- Para a etapa 17 e posterior, configure a conexão privada no Tableau Cloud por [configuração de conexão privada: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).