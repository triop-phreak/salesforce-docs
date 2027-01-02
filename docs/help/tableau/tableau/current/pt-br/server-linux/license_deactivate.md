---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da98be226bc25b4ba7808521fd4bef9910c1959a8859c536ddcb0565688c9370
title: Desativar a chave do produto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e363547c28c0b688069f32a97b2a46c55dc1a03c51f8f7c1773d5de9b673bcc6
description: Deactivate a Tableau Server product key when needed.
---
[Pular para o conteúdo principal](#main-content)

# Desativar a chave do produto

Há alguns cenários em que você deve desativar uma chave de produto:

- Ao alterar uma configuração de hardware
- Ao alterar chaves do produto
- Ao mover uma chave do produto para uma nova instalação

## Antes de começar

Verifique se você está removendo as chaves do produto apropriadas. Visualize os detalhes da licença ao executar [tsm licenses list](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMLicenseList) no CLI.

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850
2. Clique em **Configuração** e Licenciamento.
    
    ![Janela de licenciamento mostrando uma licença que vai expirar em breve.](/tableau/current/pt-br/server-linux/pt-br/Img/license_deactivate.png)
3. Selecione a chave de produto que deseja desativar e clique em Desativar licença.
4. Depois que a chave for desativada, reinicie o Tableau Server.
    
    **Observação:** se nenhuma outra chave do produto permanecer ativada antes da reinicialização, o Tableau Server não será reiniciado em um estado utilizável. Se isso ocorrer, você não poderá usar o Tableau Server até ativar uma nova chave de produto no TSM.

1. Abra um prompt de comando como administrador no nó inicial (o nó onde o TSM está instalado).
2. Execute os seguintes comandos:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`