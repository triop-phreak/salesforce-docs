---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 786c7f2bc83c5522af18895bc55a77d42f179d26bb7221d44762a090f30c2a8c
title: Conexão de dados para dados de rede privada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/pt-br/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed9dbe537bc6055dea6155e485aa96a2c8e28fe6332437048c2c9f80578625f6
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão de dados para dados de rede privada

A partir de setembro de 2025, o Tableau Data Connect não estará mais disponível para novas implantações. Recomendamos que os clientes existentes migrem sua implantação do Data Connect para [Private Connect](https://help.tableau.com/current/online/pt-br/private_connect_migrate_from_bridge.htm) ou [Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm). O Data Connect será descontinuado no futuro.

O Data Connect é um serviço de assinatura paga disponível para clientes do Tableau Cloud Enterprise e do Tableau. Após adquirir o Data Connect, o administrador do site poderá configurar o serviço na página de configurações do Tableau Cloud.

O Tableau Bridge oferece uma maneira de acessar dados de rede privada protegidos por um firewall corporativo ou bloqueados em uma nuvem privada virtual. Depois que uma conexão é estabelecida com o Tableau Cloud, o Bridge consulta os dados locais conforme as solicitações chegam e envia os resultados privados de volta ao Tableau Cloud.

Semelhante ao Tableau Bridge, a Conexão de dados fornece acesso a dados de rede privada, mas com uma solução gerenciada, monitorada e simplificada remotamente para conexão com seus dados locais.

![Vários componentes do ambiente Data Connect e a responsabilidade de gerenciar esses componentes.](/tableau/current/pt-br/online/pt-br/Img/data_connect-security_656x447.png)

O Data Connect opera como um modelo de responsabilidade compartilhada. Com esse modelo, você fornece os recursos de computação, que consistem em um cluster de Kubernetes de Conexão de dados hospedado em seu ambiente, e o Tableau é responsável por gerenciar o cluster. O Tableau reduz a sobrecarga de administração gerenciando, monitorando e mantendo remotamente o cluster Kubernetes. Com a capacidade de executar ações corretivas para permitir disponibilidade contínua, o Tableau elimina a necessidade de monitorar o tráfego e o status da conexão. Além disso, para reduzir a latência e o congestionamento da rede, a Conexão de dados permite determinar o data center, os locais de borda e os ambientes que melhor atendem aos seus requisitos de desempenho.

## Outros artigos nesta seção