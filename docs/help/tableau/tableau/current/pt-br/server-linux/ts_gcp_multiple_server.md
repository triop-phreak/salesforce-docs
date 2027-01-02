---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23542c1d7ec25c4fc882db8b1e913cf79b8d6b3a38ab12ed1e9ceef9bff74537
title: Autoimplantar o Tableau Server no Google Cloud Platform em um ambiente distribuído
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a4d7fd63c5654b8b1c42edfb61c066b86fb3f9a7afd043bfa53bdf203c640be
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Autoimplantar o Tableau Server no Google Cloud Platform em um ambiente distribuído

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode executar o Tableau Server em duas máquinas virtuais (VMs) em um ambiente distribuído, também conhecido como cluster. No entanto, para executar o Tableau Server em um ambiente distribuído altamente disponível (HA), é necessário iniciar três ou mais máquinas virtuais (Virtual Machines, VMs) do Google Compute Engine (GCE) do mesmo tipo e com a mesma capacidade e configurá-las como nós de trabalho. Esse cenário pressupõe que você tenha três VMs do Google Compute Engine com o Tableau Server instalado em cada instância. Uma instância é configurada como o nó inicial e as outras duas instâncias são configuradas como nós adicionais.

Use as etapas a seguir para instalar e implantar o Tableau Server em um cluster de três VMs do Google Compute Engine em uma configuração altamente disponível e escalonável.

## Etapa 1: criar uma Virtual Private Cloud (Nuvem Privada Virtual, VPC) do Google Cloud Platform

Você precisa ter uma Virtual Private Cloud (Nuvem Privada Virtual, VPC) existente do Google Cloud Platform no modo personalizado com uma sub-rede privada e pública em três zonas diferentes. Para obter mais informações sobre como planejar e criar uma rede VPC no modo personalizado com sub-redes personalizadas, consulte [Uso de redes VPC](https://cloud.google.com/vpc/docs/using-vpc) no site do Google.

![Diagrama de três zonas de disponibilidade.](/tableau/current/pt-br/server-linux/pt-br/Img/ts_gcp_three_zone.png)

## Etapa 1: crie um projeto da plataforma Google Cloud alinhado ao HIPAA

Referindo-se à [Configuração de um tutorial de projeto do Google Cloud alinhado ao HIPAA](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) e contando com o Kit de ferramentas de proteção de dados de serviços de saúde na nuvem, essa arquitetura ajuda você a construir uma infraestrutura baseada no Google Cloud com poucas etapas, tratando a configuração como código. O diagrama a seguir ilustra como a arquitetura ajuda você a atender às práticas recomendadas de segurança e conformidade usando blocos de construção reutilizáveis: um script de configuração do Geranciador de implantação na nuvem do Google Cloud e modelos de configuração parametrizados.

![Diagrama de três zonas de disponibilidade.](/tableau/current/pt-br/server-linux/pt-br/Img/ts_gcp_three_zone.png)

## Etapa 2: implantar três VMs do Google Compute Engine

Implante três máquinas virtuais (VMs) do Google Compute Engine do mesmo tipo e com a mesma capacidade, na sub-rede privada, com cada VM na sua própria zona. Selecione as VMs que atendam aos [requisitos de sistema](https://help.tableau.com/current/server-linux/pt-br/ts_gcp_virtual_machine_selection.htm) do Tableau Server. Você instalará o Tableau Server em cada uma das VMs do Google Compute Engine e usará um nó como o servidor inicial e os outros dois nós como servidores adicionais.

Para obter mais informações sobre como instalar o Tableau Server em um ambiente Linux distribuído, consulte [Instalações distribuída e de alta disponibilidade do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/distrib_ha.htm) e [Instalar e configurar nós adicionais](https://help.tableau.com/current/server-linux/pt-br/install_additional_nodes.htm).

![Diagrama de arquitetura com três zonas primárias.](/tableau/current/pt-br/server-linux/pt-br/Img/ts_gcp_three_zone_primary_worker.png)

## Etapa 3: criar um balanceador de carga do Google Cloud Platform para o cluster do Tableau Server

Leia [Configuração de um balanceador de carga](https://cloud.google.com/iap/docs/load-balancer-howto) no site do Google e siga as etapas para iniciar um balanceador de carga na Virtual Private Cloud (Nuvem Privada Virtual, VPC) do Google Cloud Platform.

1. Crie e inicie um balanceador de carga para a Internet ou um balanceador de carga acessível internamente:
    
    - Para iniciar um balanceador de carga público para a Internet, siga as etapas em [Configuração do balanceamento de carga HTTP(S)](https://cloud.google.com/compute/docs/load-balancing/http/) no site do Google e selecione as duas sub-redes públicas. Certifique-se de configurar um balanceador de carga com SSL, como explicado em [Certificados SSL](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) no site do Google.
    - Para iniciar um balanceador de carga acessível internamente, siga as etapas em [Configuração do balanceamento de carga interno](https://cloud.google.com/compute/docs/load-balancing/internal/) no site do Google e selecione as duas sub-redes privadas.
2. Verifique se as regras de firewall de rede VPC estão configuradas para permitir acesso somente na porta 80 ou 443, com a fonte limitada a hosts ou intervalos de hosts que acessarão o Tableau Server. Para obter mais informações sobre as regras de firewall, consulte [Visão geral das regras de firewall](https://cloud.google.com/vpc/docs/firewalls) no site do Google.
3. Especifique o caminho de ping como /.
4. Selecione as instâncias do Tableau Server e siga as instruções em [Criação de balanceamento de carga entre regiões](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) no site do Google, para que o balanceador de carga possa balancear o tráfego entre as instâncias em várias zonas.
5. Atualize o Tableau Server para usar o balanceador de carga. Para obter mais informações, consulte [Adicionar um balanceador de carga](https://help.tableau.com/current/server-linux/pt-br/distrib_lb.htm) na Ajuda do Tableau Server.