---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a79f053891ad517b940c3f51301891e8cc73a040aecf186a83cba03556ad6a52
title: Confirmar a instalação
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f7623fb430e281a991254a6f920938b00578a85b03d843fffff99003f43969d
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Pular para o conteúdo principal](#main-content)

# Confirmar a instalação

Para confirmar que o Tableau Server está instalado e sendo executado corretamente e consultar as exibições administrativas integradas, é necessário instalar o driver do PostgreSQL.

## Pré-requisitos

Antes de continuar com o procedimento nesse tópico, conclua os seguintes pré-requisitos, como descrito em [Instalação e configuração do Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/install_config_top.htm):

- [Instalar e inicializar o TSM](https://help.tableau.com/v0.0/server-linux/pt-br/setup.htm)
- [Ativar e registrar o Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/activate.htm)
- [Configurar as definições do nó inicial](https://help.tableau.com/v0.0/server-linux/pt-br/config_general.htm)
- [Adicionar uma conta de administrador](https://help.tableau.com/v0.0/server-linux/pt-br/startup.htm)

## Instalar o driver do PostgresSQL e confirmar a instalação

Para confirmar a instalação:

1. Baixe drivers do PostgreSQL na [página de download do driver](https://www.tableau.com/pt-br/support/drivers).
2. Copie o arquivo .jar para esta pasta (talvez seja necessário criá-la manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Reinicie o TSM:
    
    `tsm restart`
4. Para validar os drivers instalados, navegue até [Exibições administrativas](https://help.tableau.com/v0.0/server-linux/pt-br/adminview.htm) no Tableau Server.