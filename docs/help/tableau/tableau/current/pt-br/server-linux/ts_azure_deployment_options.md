---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cc0db38c72a4bdf4fa52bc3f91f917dd7cf458cc304c39212656de9001dc0a5
title: Opções de implantação do Tableau Server no Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b2fcf09a8c4263dfba7cedcdb045efc02afb667d5f413cec9c71b6640cf05fd
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Opções de implantação do Tableau Server no Microsoft Azure

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode implantar o Tableau Server no Microsoft Azure, por meio da autoimplantação, usando o nício rápido do Azure para implatar em uma única VM com Linux ou por meio de uma implantação pré-configurada em uma VM do Azure Marketplace. A tabela a seguir mostra as diferenças entre cada opção.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autoimplantação em VM do Azure</th><th style="text-align: center;">Início rápido do Azure</th><th style="text-align: center;">VM do Azure Marketplace</th></tr><tr><td>Pronto para produção</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Atualizar o Tableau sem substituir a VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Instalar no Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Instalar no Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade horizontal (adicionar nós)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td></tr><tr><td>Suporte do Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/redx.png" alt="Ícone X vermelho."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Licença BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr></tbody></table>

Cada uma das opções de implantação é descrita em mais detalhes abaixo:

- **Autoimplantação em VM do Azure**: proporciona a maior flexibilidade e oferece opções para personalizar o Tableau Server no seu ambiente. Se for iniciar um sistema que será executado apenas por um curto intervalo de tempo (ou seja, para fins de teste ou de avaliação), use o Tableau Server na VM do Azure Marketplace.
    
    A autoimplantação do Tableau Server em uma VM do Azure é recomendada para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem ser escalonados mais tarde.
    
    Para obter mais informações sobre autoimplantação, consulte [Autoimplantar um Tableau Server único no Microsoft Azure](https://help.tableau.com/current/server-linux/pt-br/ts_azure_single_server.htm). Para obter mais informações sobre a implantação em um ambiente distribuído, consulte [Autoimplantar um Tableau Server no Microsoft Azure em um ambiente distribuído](https://help.tableau.com/current/server-linux/pt-br/ts_azure_multiple_server.htm).
- **Tableau Server no início rápido do Azure** - instala o Tableau Server usando um modelo do Azure Resource Manager em uma VM do Azure independente com CentOS, Redhat Enterprise Linux (RHEL) ou Ubuntu Server, com todos os elementos de infraestrutura necessários. Esta estratégia de implantação permite ficar em tempo real rapidamente e limitar seus custos gerais.
    
    O Tableau Server no Início rápido do Azure é recomendado para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem mais tarde de escalabilidade vertical ou horizontal. Você pode usar sua própria licença (BYOL) ou [entre em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto. É possível atualizar o Tableau Server sem precisar substituir a máquina virtual. Para obter mais informações sobre como instalar o Tableau Server usando o Início rápido, consulte o [Nó único Linux do Tableau Server](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/) no site da Microsoft.
- **VM do Azure Marketplace**: uma das maneiras mais rápidas de colocar o Tableau Server em funcionamento no Microsoft Azure, com base em uma imagem pré-configurada do servidor, é pelo Azure Marketplace. Essa opção instala o Tableau Server em uma VM do Azure com o Windows em execução. O Tableau Server no Azure Marketplace está disponível apenas por meio de um modelo BYOL (Bring Your Own License). Depois que o Tableau Server estiver funcionando normalmente na VM do Azure, você poderá adquirir uma licença do Tableau Server e ativar a chave do produto associada. As VMs do Azure Marketplace do Tableau Server são recomendadas apenas para testes rápidos e para ambientes de prova de conceito.
    
    Para instalar uma VM do Azure Marketplace
    
    1. Vá para o Azure Portal Marketplace e pesquise "Tableau Server".
    2. Selecione Tableau Server e crie a imagem.
    3. Insira as informações sobre a assinatura e escolha um grupo de recursos e um local de implantação.
    4. Selecione o tamanho da máquina virtual.
    5. Configure os recursos opcionais, como tipo de disco, conta de armazenamento, sub-rede, etc.
    6. Valide a configuração do servidor.
    7. Implante o Tableau Server.

Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm).