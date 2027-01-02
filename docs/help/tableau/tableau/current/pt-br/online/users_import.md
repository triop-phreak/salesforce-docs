---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db84a702e1d72314626b4ef08ebbe75a91a0904161fbca4f963bd5685cfdcf45
title: Importar usuários
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/users_import.md
canonical_url: https://help.tableau.com/current/online/pt-br/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4219b4b82d3483f841504915d05d647b035025b9f6ed21df51e08f5c4d49872
description: Import users to a Tableau Cloud site from a CSV file.
---
[Pular para o conteúdo principal](#main-content)

# Importar usuários

Para automatizar o processo de adição de usuários a um site, você pode criar um arquivo CSV que contenha as informações do usuário e, em seguida, importar o arquivo. Ao importar o arquivo CSV, você também especifica o tipo de autenticação dos usuários.

Este tópico destina-se a administradores de site e discute como importar usuários para um site específico. Para obter informações sobre como importar usuários no nível do locatário no Tableau Cloud Manager como administrador de nuvem, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).

**Observação:**Este tópico contém etapas para importação, pressupondo que você já tenha criado o arquivo CSV. Se você ainda não tiver criado o arquiv, consulte [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/online/pt-br/csvguidelines.htm) para obter uma lista de requisitos de formato de arquivo e opções de importação.

## Adicionar usuários por um arquivo CSV

1. Quando você tiver efetuado logon no site do Tableau Cloud, selecione **Usuários**.
2. Clique em Adicionar usuários e, em seguida, clique em Importar usuários do arquivo.
    
    ![Um administrador de site pode adicionar usuários por e-mail ou importar de um arquivo.](/tableau/current/pt-br/online/pt-br/Img/users_add_online.png)
    
    As opções que você tem na caixa de diálogo Importar usuários dependem de como os usuários entram no site.
3. Se você ainda não criou ou habilitou uma configuração de autenticação no site, pule para a próxima etapa.
    
    Se você criou ou habilitou uma configuração de autenticação no site, poderá selecionar um método de autenticação para os novos usuários.
    
    - Selecione o método de autenticação se você criou e habilitou a autenticação do Google, OIDC, SAML ou Salesforce e deseja que os usuários importados façam login no Tableau Cloud por meio desse provedor de identidade externo (IdP).
    - Selecione Tableau com MFA caso deseje que esses usuários tenham autenticação padrão de endereço de e- nome de mail e senha.
4. Para Nome do arquivo, clique em Procurar, navegue para o arquivo CSV e clique em **Abrir**.
5. Para visualizar informações específicas de conta, selecione Detalhes da exibição.
    
    Para continuar, clique em Importar usuários e clique em Sair na caixa de diálogo final.
    
    Se um usuário já existir no site do Tableau Cloud e o arquivo de importação definir uma função de site diferente para ele, a nova função de site será recebida conforme definido no arquivo CSV, mesmo que seja mais restritiva que a função de site atual. Isso inclui os administradores de site existentes.