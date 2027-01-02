---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 637c96399d8255837b4f298488230b3558a7fe9f34c2a0f8306a14702e9ec71f
title: Conexão privada de saída para Teradata Vantage Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 454864556cc91e7eb8ad38082998f275c266555f004e2f82d3aaf27283018bbf
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para Teradata Vantage Cloud

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/current/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).

## Pré-requisitos

1. Você tem acesso a um banco de dados do Teradata Vantage Cloud.
2. Você pode entrar em contato com um administrador do Teradata.
3. Seu site do Tableau Cloud e o banco de dados do Teradata Vantage Cloud estão na mesma região AWS. Para obter uma tabela que inclui pods do Tableau Cloud e regiões associadas, consulte [Endereços IP para o Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. O administrador do Teradata Cloud executou as etapas das seguintes seções da documentação do Teradata:

- [Configurar o PrivateLink para AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (Para obter o número da conta a ser adicionado às contas da lista de permissões, consulte [Informações do Tableau Cloud para o provedor de dados](#Tableau).)
- [Criar endpoints para AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Informações do Tableau Cloud para o provedor de dados

O ARN do IAM precisa ser adicionado como uma entidade de segurança permitida no serviço de endpoint do AWS. O administrador do Teradata também precisará do número da conta do Tableau para a região do AWS.

Para obter o ARN do IAM:

1. Faça login no Tableau Cloud Manager (TCM).
2. Vá até Configurações.
3. Selecione a guia Conexão privada.
4. Expanda regiões IAM e ARNs.
5. Encontre a região do seu site do Tableau Cloud.
6. No menu Ações (...), selecione Copiar ARN do IAM.

Depois de copiar o ARN do IAM de Tableau Cloud, permita-o como uma entidade de segurança permitida no serviço de endpoint de acordo com as instruções em [Configurar um serviço de endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

Para obter o número da conta:

1. Cole o ARN do IAM em algum lugar onde você possa ver tudo isso (como um editor de texto).
2. Encontre o número da conta no ARN do IAM. É a sequência de números no meio. Por exemplo:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Número da conta: `012345678910`

Forneça o número da conta ao administrador do Teradata.

## Informações do provedor de dados para Tableau Cloud

Depois que o administrador do Teradata Cloud seguir as etapas na seção Pré-requisitos, ele poderá fornecer o endereço do endpoint. Use o endereço do endpoint como o Nome do serviço de endpoint na caixa de diálogo Criar conexão privada do Tableau Cloud.