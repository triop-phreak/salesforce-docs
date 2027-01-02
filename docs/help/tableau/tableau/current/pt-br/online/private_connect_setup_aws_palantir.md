---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37af49082e9fb55146c2bf80892e58f4ab346f4e78d86d4917c8432a7b71ba40
title: Conexão privada de saída para Palantir
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0653468d3e31918d059a24000c28f13eecd4714d70900da2151f53f84e2c0441
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada de saída para Palantir

Este tópico aborda as informações de configuração específicas do provedor de dados. Informações gerais sobre como configurar uma conexão privada estão em [Conexão privada de saída](https://help.tableau.com/current/online/pt-br/private_connect_setup_overview.htm), e informações sobre como configurar o endpoint do Tableau Cloud estão em [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).

## Pré-requisitos

- **Você tem acesso a um representante da Palantir** para as tarefas de configuração da Palantir.
- **Você tem um domínio personalizado com a Palantir.** Para obter mais informações, entre em contato com o representante da Palantir sobre como obter um domínio personalizado e consulte a documentação da Palantir: [Configurar domínios e certificados](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **O roteamento de domínio personalizado está configurado no Tableau Cloud.** Para iniciar o roteamento de domínio personalizado, forneça o domínio personalizado do pré-requisito anterior ao seu Tableau Customer Success Manager. A configuração interna do lado do Tableau depende do cronograma de lançamento do produto e leva de 2 a 8 semanas, dependendo do tempo até a próxima versão.

## Informações do Tableau Cloud para o provedor de dados

Seu representante na Palantir lida com a configuração de conexão privada do lado da Palantir. Você precisa saber o ARN do IAM e o número da conta AWS no Tableau que a Palantir deve adicionar à lista de permissões. Você também precisa do domínio personalizado que você estabeleceu nos pré-requisitos.

### ARN do IAM

Para obter o ARN do IAM:

1. Faça login no Tableau Cloud Manager (TCM).
2. Vá até Configurações.
3. Selecione a guia Conexão privada.
4. Expanda regiões IAM e ARNs.
5. Encontre a região do seu site do Tableau Cloud.
6. No menu Ações (...), selecione Copiar ARN do IAM.

### Número da conta

A Palantir precisa permitir que um número de conta AWS específico se conecte. (Não é o número da conta no ARN do IAM) Entre em contato com o Gerente de sucesso do cliente do Tableau para obter este número de conta.

## Informações do provedor de dados para Tableau Cloud

Após a conclusão da configuração do lado da Palantir, seu representante na Palantir fornecerá o endereço do endpoint. Use o endereço do endpoint como o Nome do serviço de endpoint na caixa de diálogo Criar conexão privada do Tableau Cloud. Para obter mais informações, consulte [Configuração da conexão privada de saída: Tableau Cloud](https://help.tableau.com/current/online/pt-br/private_connect_setup_tableau_cloud.htm).