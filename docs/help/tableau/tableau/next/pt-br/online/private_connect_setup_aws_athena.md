---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f307e7f3bec210536a104a683eb15fd3bb0aa3746c2474da3dbbbc57ce86fc7d
title: Conexão privada de saída para Athena
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2841267be4f52d465f36fce35fbb3fca935e19861d3b1ae1239d8066221b36da
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para Athena

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_tableau_cloud.htm).

## Pré-requisitos

- Seu site do Tableau Cloud e o provedor de dados hospedado na AWS devem estar na mesma região AWS. Para obter uma tabela que inclui pods do Tableau Cloud e regiões associadas, consulte [Endereços IP para o Tableau Cloud](https://help.tableau.com/v0.0/online/pt-br/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Informações do Tableau Cloud para o provedor de dados

Não aplicável. O Amazon Athena não exige configuração de serviço de endpoint. Isso significa que você não precisa obter o Amazon Resource Name (ARN) do Identity and Access Management (IAM) do Tableau Cloud e adicioná-lo ao serviço de endpoint.

## Informações do provedor de dados para Tableau Cloud

O Tableau Cloud requer um nome de serviço de endpoint do Amazon Athena. Escolha um nome de serviço de endpoint para a região do seu site na lista em [endpoints e cotas do Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Use a coluna "endpoint".)

Observação: reverta os elementos do nome de domínio para ajustá-lo ao formato de nome de serviço de endpoint esperado na caixa de diálogo Criar conexão privada do Tableau Cloud.

**Exemplo**

- **Na página [Endpoints e cotas do Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html):**  
    Endpoint: athena.us-east-2.amazonaws.com
- **Na caixa de diálogo Criar conexão privada:**  
    Nome do serviço de endpoint: com.amazonaws.us-east-2.athena