---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59d263aca5f68c9dfc4f32dab5f00b178839fbc7857f10ad353ed8e9142dc082
title: Opções de implantação do Tableau Server no AWS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e18a6ae69c81be091ea7c92a45bfdf7d4a2455a8d8cc9a093d41b6ba69e65da
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Opções de implantação do Tableau Server no AWS

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

É possível autoimplantar o Tableau Server em uma instância do Amazon EC2 fornecida por você, implantar o Tableau Server no Início rápido do AWS com os modelos do CloudFormation encontrados no Tableau Server ou implantar o Tableau Server no AWS usando um modelo do CloudFormation no AWS Marketplace. A tabela a seguir mostra as diferenças entre cada opção.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autoimplantação da AWS</th><th style="text-align: center;">Início rápido da AWS</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Pronto para produção</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Atualizável</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade horizontal (adicionar nós)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Suporte do Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Licença BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Suporta a versão mais recente do Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr></tbody></table>

Cada uma das opções de implantação é descrita em mais detalhes abaixo:

- **Autoimplantação para uma instância do Amazon EC2** – Fornece a maior flexibilidade e opções para personalizar o Tableau Server no seu ambiente. Se desejar iniciar um sistema rapidamente, use o Tableau Server no Início rápido do AWS ou, em vez disso, em uma oferta do Tableau Server (BYOL) no AWS Marketplace.
    
    A autoimplantação do Tableau Server para uma instância do Amazon EC2 é recomendada para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem mais tarde de escalabilidade vertical ou horizontal. É possível atualizar o Tableau Server sem precisar substituir a máquina virtual.
    
    Para obter mais informações sobre autoimplantação, consulte [Autoimplantar um Tableau Server único na AWS](https://help.tableau.com/current/server-linux/pt-br/ts_aws_single_server.htm). Para obter mais informações sobre a implantação em um ambiente distribuído, consulte [Autoimplantar um Tableau Server na AWS em um ambiente distribuído](https://help.tableau.com/current/server-linux/pt-br/ts_aws_multiple_server.htm).
- **Início rápido do Tableau Server na AWS** – instala o Tableau Server em uma instância independente do Amazon EC2 ou em um cluster de instâncias independentes do Amazon EC2 que executam o servidor do Microsoft Windows ou Ubuntu Server usando um modelo da AWS CloudFormation. Esta estratégia de implantação permite ficar em tempo real rapidamente e limitar seus custos gerais.
    
    O Tableau Server no Início rápido da AWS é recomendado para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem mais tarde de escalabilidade vertical ou horizontal. Você pode usar sua própria licença (BYOL) ou [entre em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto. É possível atualizar o Tableau Server sem precisar substituir a máquina virtual. Para obter mais informações sobre como instalar o Tableau Server usando o Início rápido, consulte o [Tableau Server no Início rápido da AWS](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    Para outros Inícios rápidos da AWS especializados na implantação do Tableau Server, consulte:
    
    - [Modernização da análise na nuvem no início rápido da AWS: análise na nuvem completa com o Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server no início rápido da AWS para serviços de saúde: Tableau Server na AWS para cargas de trabalho de HIPAA](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) no AWS Marketplace**– Instala uma instância de nó único do Tableau Server (BYOL) no AWS em apenas alguns cliques. Essa solução usa scripts CloudFormation do AWS que implementam o Tableau Server na inicialização, a fim de alinhar melhor o funcionamento dos Inícios rápidos do AWS e garantir uma experiência uniforme do cliente.
    
    Você pode [entrar em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto ou, depois que o Tableau Server estiver funcionando na instância do Amazon EC2, compre uma licença do Tableau Server e ative a chave do produto associada. Para obter mais informações sobre o AWS Marketplace, consulte [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). O AWS Marketplace para Tableau Server apresenta as seguintes limitações:
    
    - Máquina simples, escalonamento vertical somente.
    - Sem Active Directory. Apenas autenticação local. Se precisar da autenticação do Active Directory, consulte [Autoimplantação de um único Tableau Server na AWS](https://help.tableau.com/current/server-linux/pt-br/ts_aws_single_server.htm).
    - Pode ser implantado em um conjunto específico de tipos e tamanhos de instâncias do Amazon EC2 ideais.
    - Compatível com Windows e Linux.
    - Compatível com as versões mais recentes do Tableau.
    - Atualize o Tableau Server sem precisar substituir a máquina virtual.

Para obter mais informações sobre as opções de licenciamento para o Tableau Server, consulte [Visão geral de licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm).