---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 247a92e7ba9954229e353215d8b5c8915fa6e5b09bf6a433adaca44cfb34b3ed
title: Instalação e configuração do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/pt-br/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b3fc20257bc8af634327a25398d882e5c5558e2f65035994a572b4504ce09c8
description: Install and configure Tableau Server, including the initial node setup.
---
[Pular para o conteúdo principal](#main-content)

# Instalação e configuração do Tableau Server

Os tópicos referenciados na parte inferior desta página descrevem as etapas de instalação e configuração do Tableau Server. Se estiver instalando uma implantação distribuída (cluster), use as etapas neste tópico para instalar o nó inicial e, em seguida, instalar nós adicionais, consulte [Instalações distribuída e de alta disponibilidade do Tableau Server](https://help.tableau.com/current/server/pt-br/distrib_ha.htm).

Depois de executar a instalação, é necessário continuar a configuração ao ativar uma licença, registrar o Tableau Server e configurar várias definições, inclusive a autenticação.

## Em que versão você está instalando ou atualizando?

Começando com o Tableau Server na versão 2019.4.0 do Windows, um novo programa de configuração é usado para instalar e atualizar o Tableau Server. Se você estiver instalando ou atualizando **para** a versão 2019.3.x ou anterior, consulte a Ajuda do Tableau Server 2019.3 para obter instruções.

## Outros métodos de instalação

Há alguns métodos alternativos para a instalação do Tableau Server.

- Se quiser um procedimento de início rápido para instalar o Tableau Server em um ambiente de não produção, consulte [Começar a instalação](https://help.tableau.com/current/server/pt-br/jumpstart.htm).
- Os tópicos incluídos nesta seção de instalação descrevem como instalar o Tableau Server no Windows usando o instalador interativo. Se você quiser instalar o Tableau Server usando uma linha de comando, consulte [Instalação automatizada do Tableau Server](https://help.tableau.com/current/server/pt-br/automated_install_windows.htm).
- Se estiver instalando o Tableau Server em um ambiente sem conexão à Internet, consulte [Instalar o Tableau Server em um ambiente desconectado (fisicamente isolado)](https://help.tableau.com/current/server/pt-br/install_air_gapped.htm).
- Além disso, é possível instalar o Tableau Server em várias plataformas de nuvem. Consulte [Auto-hospedar o Tableau Server em um serviço de nuvem pública](https://help.tableau.com/current/server/pt-br/ts_tableau_server_cloud_overview.htm).

## Validando seu plano de implantação do Server

Antes de se comprometer a instalar uma nova implantação do Tableau Server em sua organização, certifique-se de avaliar atentamente suas opções. Para a maioria das organizações, o Tableau Cloud fornecerá uma solução de análise mais confiável, eficiente e econômica em comparação com o Tableau Server auto-hospedado. Para obter informações sobre a viabilidade do Tableau Cloud para sua organização, revise essa postagem no blog, [Should I move my analytics to the cloud? (Devo mover minha análise para a nuvem?)](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud)

Já está executando o Tableau Server e deseja migrar para o Tableau Cloud? Consulte [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm).

## Antes de começar

Para instalar o Tableau Server, é necessário que o seu computador atenda aos requisitos de hardware. Você receberá uma mensagem que informa se o seu computador atende os requisitos mínimos, mas não satisfaz os requisitos mínimos recomendados. Neste caso, o hardware do computador pode suportar uma instalação de avaliação do Tableau, mas não é adequada para um ambiente de produção. Para obter mais informações, consulte [Antes da instalação...](https://help.tableau.com/current/server/pt-br/requ.htm).

## Etapas de instalação

As etapas a seguir descrevem como instalar o Tableau Server em um único computador. Use as etapas para instalar o Tableau Server em uma implantação de servidor único. Use as etapas para instalar o nó inicial em uma implantação de vários nós do Tableau Server. Execute as etapas em sequência.

1. [Instalar o TSM](https://help.tableau.com/current/server/pt-br/setup.htm)
2. [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server/pt-br/activate.htm)
3. [Configurar as definições do nó inicial](https://help.tableau.com/current/server/pt-br/config_general.htm)
4. [Adicionar uma conta de administrador](https://help.tableau.com/current/server/pt-br/startup.htm)

## Outros artigos nesta seção