---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aeda99a6dd0ce637ab870e86a11512dfc2ebcc1d54a5ced0dad61ea227bef1d
title: Pré-requisitos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaf5049b4eef8853f924e959707c240c5c8fef28d5a73f861b64616bf13842f8
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Pré-requisitos

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Antes de implantar o Tableau Server na AWS, você deve ter o seguinte:

- Uma conta da AWS.
- Um par de chaves do Amazon EC2.
    
    Para obter mais informações, consulte [Pares de chaves do Amazon EC2](https://docs.aws.amazon.com/pt_br/AWSEC2/latest/UserGuide/ec2-key-pairs.html) nas _Instâncias do guia do usuário do Amazon EC2 para Linux_ no site da AWS.
- Uma licença do Tableau Server.
    
    - Para uma implantação autônoma do Tableau Server, você deve [entrar em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto.
    - Para uma implantação baseada em cluster, é necessário ter uma licença baseada no usuário (que cobre todos os usuários autorizados do Tableau Server), uma licença baseada em núcleo (com um mínimo de 16 núcleos) ou uma licença por assinatura do Tableau Server. Para obter uma chave do produto, [entre em contato com o departamento de vendas](https://www.tableau.com/pt-br/about/contact#contact_sales).
    
    Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm).
- (Opcional) Um domínio gerenciado pelo Amazon Route 53.
- (Opcional) Um certificado SSL gerenciado pelo AWS Certificate Manager na região onde o Tableau Server é implantado.
- Armazenamento da instância da Amazon EC2 (um SSD de uso geral (gp2) é recomendado).
- (Opcional) Um endereço IP elástico se não estiver usando ELB ou Amazon Route53.