---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd66b27fd840c19a392e51bde02864713dc0117d64e1617f95ce9f3d93def9ee
title: Conexão privada de saída para Snowflake
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59118547e8d4c4a64b038bce3607e1e9de3244b947321810d95bbd7ba8462943
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para Snowflake

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/v0.0/online/pt-br/private_connect_setup_tableau_cloud.htm).

## Pré-requisitos

- Sua edição Snowflake é Business Critical Edition.
- Sua conta Snowflake tem pelo menos um warehouse.
- Se você usar o OAuth, use um provedor Oauth externo em vez do Snowflake Oauth. Para obter mais informações sobre como usar um provedor OAuth externo com o Snowflake, consulte [OAuth externo para Snowflake.](https://help.tableau.com/current/pro/desktop/pt-br/snowflake_oauth_idp.htm)
- Opcional, mas conveniente: você tem acesso a um usuário administrador de conta Snowflake para executar a [função Snowflake SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). Se não o fizer, você poderá obter as informações do suporte do Snowflake quando necessário.

## Informações do Tableau Cloud para o provedor de dados

O suporte ao Snowflake precisa do ARN do IAM para habilitar o PrivateLink.

Para obter o ARN do IAM:

1. Faça login no Tableau Cloud Manager (TCM).
2. Vá até Configurações.
3. Selecione a guia Conexão privada.
4. Expanda regiões IAM e ARNs.
5. Encontre a região do seu site do Tableau Cloud.
6. No menu Ações (...), selecione Copiar ARN do IAM.

Depois de obter o ARN do IAM, abra um caso de suporte do Snowflake. Solicite que o PrivateLink seja ativado e forneça o ARN do IAM para permitir conexões.

## Informações do provedor de dados para Tableau Cloud

Como um administrador de conta Snowflake, invoque a [função SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) e obtenha estes valores da saída:

- link privado-vpce-id
- privatelink-account-url

Se você não tiver acesso a uma conta de administrador de conta Snowflake, use seu caso de suporte Snowflake e solicite os valores de **privatelink-vpce-id** e **privatelink-account-url**.

Depois de obter os valores, insira-os na caixa de diálogo Criar conexão privada do Tableau Cloud :

- Insira o valor de **privatelink-vpce-id** no campo Nome do serviço de endpoint .
- Insira o valor de **privatelink-account-url** no campo Endereço personalizado .