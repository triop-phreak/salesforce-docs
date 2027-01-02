---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe8c942644707856ceeddcfcc2bc7144e069ee588bc4c1cafb63763eb7999f1e
title: Conexão privada de saída para Heroku Postgres
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10165afe054f4813b9b5b83f891bef3f47179e73c0c066949b6cd2ca8a397eb1
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para Heroku Postgres

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/current/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).

Observação: não há um conector de criação na Web dedicado para Heroku Postgres. Para se conectar a Heroku Postgres, os usuários finais usam o endereço da conexão privada com o conector Postgres padrão.

## Pré-requisitos

1. Um aplicativo Heroku em execução em um espaço privado ou espaço privado protegido com um banco de dados Heroku Postgres anexado.
2. Seu site do Tableau Cloud e o banco de dados Heroku Postgres devem estar na mesma região AWS. Para obter uma tabela que inclui pods do Tableau Cloud e regiões associadas, consulte [Endereços IP para o Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. O endpoint Heroku Postgres foi provisionado. Consulte as etapas 1 a 3 de [Provisionar o endpoint Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Informações do Tableau Cloud para o provedor de dados

Para obter o número da conta necessário para provisionar o endpoint Heroku Postgres:

1. Faça login no Tableau Cloud Manager (TCM).
2. Vá até Configurações.
3. Selecione a guia Conexão privada.
4. Expanda regiões IAM e ARNs.
5. Encontre a região do seu site do Tableau Cloud.
6. Na coluna ARN do IAM, copie _apenas_ o número da conta e as informações do recurso no ARN. Por exemplo, se o ARN completo for `arn:aws:iam::012345678910:role/tab-private-connect`, copie `012345678910:role/tab-private-connect`.

## Informações do provedor de dados para Tableau Cloud

Consulte a [Etapa 4: obter o nome do serviço do seu endpoint](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (no tópico de ajuda “Conectar-se ao Heroku Postgres em um espaço privado ou protegido por meio de PrivateLink” do Heroku) para obter o nome do serviço de endpoint necessário para a caixa de diálogo Criar conexão privada do Tableau Cloud.