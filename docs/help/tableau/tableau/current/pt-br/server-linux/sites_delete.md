---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 221910d509585be64d63cb5bdf5cd16eb4755b5b398717e672c46056fce2eaac
title: Adicionar ou excluir sites
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 778dd02c71dc0129e89a2463792091a119256a418cde7d6051ed9b925070c34e
description: Add or delete sites on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar ou excluir sites

O Tableau Server é fornecido com um site chamado Padrão. Os administradores de servidor podem adicionar ou excluir sites à medida que as necessidades de uma organização mudam.

## Adicionar um site

1. Execute um destes procedimentos:
    
    - Se estiver adicionando um site ao servidor pela primeira vez, selecione **Configurações** > **Adicionar um site** e, em seguida, clique em **Adicionar um site**.
        
        ![Adicione uma opção de Site com instruções para hospedar vários sites no Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/sites_add_ss.png)
    - Se já tiver adicionado sites antes, no menu do site, clique em **Gerenciar todos os sites** e, em seguida, clique em **Novo site**.
        
        ![Opção do Tableau Cloud para adicionar um novo site.](/tableau/current/pt-br/server-linux/pt-br/Img/sites_add_multi.png)
2. [Edite as configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm)para personalizá-lo para sua organização.

## Excluir sites

Os administradores de servidor podem excluir sites que foram adicionados ao Tableau Server. A exclusão de um site também remove pastas de trabalho e fontes de dados que foram publicadas no site, bem como usuários. Se um usuário pertencer a outros sites, eles não serão removidos. Para excluir permanentemente um usuário, vá para a página Usuários do servidor.

**Observação:** O site Padrão não pode ser excluído.

1. No menu do site, clique em **Gerenciar todos os sites** e, em seguida, clique em **Sites**.
2. Selecione o site que deseja remover e, em seguida, no menu Ações, clique em Excluir.
3. Clique em **Excluir** na caixa de diálogo de confirmação exibida.