---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02b56b9d6a20ca4a81030b0be8531be15cdb7fcd0e6d9a78671a663f31da6c3e
title: Instalação e configuração do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4a2b5f87a60921d415b42cd7fb10323a71e65cbebeaf805a33e93cd1a016b17
description: Install and configure Tableau Server, including the initial node setup.
---
[Pular para o conteúdo principal](#main-content)

# Instalação e configuração do Tableau Server

Os tópicos referenciados na parte inferior desta página descrevem as etapas de instalação e configuração do Tableau Server. Se estiver instalando uma implantação distribuída (cluster), use as etapas neste tópico para instalar o nó inicial e, em seguida, instalar nós adicionais, consulte [Instalações distribuída e de alta disponibilidade do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/distrib_ha.htm).

Depois de executar a instalação, é necessário continuar a configuração ao ativar uma licença, registrar o Tableau Server e configurar várias definições, inclusive a autenticação.

## Outros métodos de instalação

Há alguns métodos alternativos para a instalação do Tableau Server.

- Se quiser um procedimento de início rápido para instalar o Tableau Server em um ambiente de não produção, consulte [Começar a instalação](https://help.tableau.com/current/server-linux/pt-br/jumpstart.htm).
- Para obter um procedimento completo que descreve como implantar uma arquitetura de referência de quatro nós pronta para empresas em um data center em camadas, consulte [Guia de implantação do Tableau Server Enterprise](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_intro.htm).
- Se estiver instalando o Tableau Server em um ambiente sem conexão à Internet, consulte [Instalar o Tableau Server em um ambiente desconectado (fisicamente isolado)](https://help.tableau.com/current/server-linux/pt-br/install_air_gapped.htm).
- Além disso, é possível instalar o Tableau Server em várias plataformas de nuvem. Consulte [Auto-hospedar o Tableau Server em um serviço de nuvem pública](https://help.tableau.com/current/server-linux/pt-br/ts_tableau_server_cloud_overview.htm).

## Validando seu plano de implantação do Server

Antes de se comprometer a instalar uma nova implantação do Tableau Server em sua organização, certifique-se de avaliar atentamente suas opções. Para a maioria das organizações, o Tableau Cloud fornecerá uma solução de análise mais confiável, eficiente e econômica em comparação com o Tableau Server auto-hospedado. Para obter informações sobre a viabilidade do Tableau Cloud para sua organização, revise essa postagem no blog, [Should I move my analytics to the cloud? (Devo mover minha análise para a nuvem?)](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud)

Já está executando o Tableau Server e deseja migrar para o Tableau Cloud? Consulte [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm).

## Antes de começar

Para instalar o Tableau Server, é necessário que o seu computador atenda aos requisitos de hardware. Você receberá uma mensagem que informa se o seu computador atende os requisitos mínimos, mas não satisfaz os requisitos mínimos recomendados. Neste caso, o hardware do computador pode suportar uma instalação de avaliação do Tableau, mas não é adequada para um ambiente de produção. Para obter mais informações, consulte [Antes da instalação...](https://help.tableau.com/current/server-linux/pt-br/requ.htm).

## Etapas de instalação

As etapas a seguir descrevem como instalar o Tableau Server em um único computador. Use as etapas para instalar o Tableau Server em uma implantação de servidor único. Use as etapas para instalar o nó inicial em uma implantação de vários nós do Tableau Server. Execute as etapas em sequência.

1. [Instalar e inicializar o TSM](https://help.tableau.com/current/server-linux/pt-br/setup.htm)
2. [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm)
3. [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm)
4. [Adicionar uma conta de administrador](https://help.tableau.com/current/server-linux/pt-br/startup.htm)
5. [Confirmar a instalação](https://help.tableau.com/current/server-linux/pt-br/validate_install_linux.htm)

## Outros artigos nesta seção