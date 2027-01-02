---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 473d531abe918bc479add327810fbe828136dc24a65310952b2efcf6064ca1e9
title: Desativar a chave do produto
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 321aa966a73ac86f1300a5c43da917486b338d310af01c99512abf02f36510a1
description: Deactivate a Tableau Server product key when needed.
---
[Pular para o conteúdo principal](#main-content)

# Desativar a chave do produto

Há alguns cenários em que você deve desativar uma chave de produto:

- Ao alterar uma configuração de hardware
- Ao alterar chaves do produto
- Ao mover uma chave do produto para uma nova instalação

## Antes de começar

Verifique se você está removendo as chaves do produto apropriadas. Visualize os detalhes da licença ao executar [tsm licenses list](https://help.tableau.com/v0.0/server-linux/pt-br/cli_licenses_tsm.htm#TSMLicenseList) no CLI.

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850
2. Clique em **Configuração** e Licenciamento.
    
    ![Janela de licenciamento mostrando uma licença que vai expirar em breve.](/tableau/next/pt-br/server-linux/pt-br/Img/license_deactivate.png)
3. Selecione a chave de produto que deseja desativar e clique em Desativar licença.
4. Depois que a chave for desativada, reinicie o Tableau Server.
    
    **Observação:** se nenhuma outra chave do produto permanecer ativada antes da reinicialização, o Tableau Server não será reiniciado em um estado utilizável. Se isso ocorrer, você não poderá usar o Tableau Server até ativar uma nova chave de produto no TSM.

1. Abra um prompt de comando como administrador no nó inicial (o nó onde o TSM está instalado).
2. Execute os seguintes comandos:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`