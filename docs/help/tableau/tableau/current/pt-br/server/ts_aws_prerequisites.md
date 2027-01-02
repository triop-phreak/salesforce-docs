---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 890eb71eb14289094e9717c7a0415dc9c584df9491eb9086e9261967e906183a
title: Pré-requisitos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae5e5d8ada917d80ed949616166a2021c3c79616499b81f43fbf6b42619b05b
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Pré-requisitos

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Antes de implantar o Tableau Server na AWS, você deve ter o seguinte:

- Uma conta da AWS.
- Um par de chaves do Amazon EC2.
    
    Para obter mais informações, consulte [Pares de chaves do Amazon EC2 e instâncias do Windows](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) no Guia de usuário do Amazon EC2 para instâncias do Windows no site da AWS.
- Uma licença do Tableau Server.
    
    - Para uma implantação autônoma do Tableau Server, você deve [entrar em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto.
    - Para uma implantação baseada em cluster, é necessário ter uma licença baseada no usuário (que cobre todos os usuários autorizados do Tableau Server), uma licença baseada em núcleo (com um mínimo de 16 núcleos) ou uma licença por assinatura do Tableau Server. Para obter uma chave do produto, [entre em contato com o departamento de vendas](https://www.tableau.com/pt-br/about/contact#contact_sales).
    
    Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server/pt-br/license_server_overview.htm).
- (Opcional) Um domínio gerenciado pelo Amazon Route 53.
- (Opcional) Um certificado SSL gerenciado pelo AWS Certificate Manager na região onde o Tableau Server é implantado.
- Armazenamento da instância da Amazon EC2 (um SSD de uso geral (gp2) é recomendado).
- (Opcional) Um endereço IP elástico se não estiver usando ELB ou Amazon Route53.