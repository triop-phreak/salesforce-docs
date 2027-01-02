---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a41b975152ef574d98a012510b4aa08836a312d0a4f320552585349784a73db
title: Habilitar a conta de serviço Run As para atuar como sistema operacional
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/pt-br/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbffad5b38223ea04735ce770f6979c804da3faf83483a1c8c995278f9f61220
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Pular para o conteúdo principal](#main-content)

# Habilitar a conta de serviço Run As para atuar como sistema operacional

Para usar a delegação do Kerberos com o Tableau Server, você deve configurar a conta de serviço Run As para atuar como sistema operacional em cada nó do Tableau Server.

1. No computador que está executando o Tableau Server, selecione Iniciar > Painel de controle > Ferramentas administrativas > Política de segurança local.
2. Na janela Configurações locais de segurança, expanda Políticas locais, clique em Atribuições de direitos do usuário e depois clique com o botão direito do mouse em Atuar como parte de um sistema operacional e selecione Propriedades.
    
    ![A janela Política de segurança local exibe as configurações de Atribuição de direitos do usuário, com a configuração "Agir como parte do sistema operacional" destacada.](/tableau/current/pt-br/server/pt-br/Img/runas_os.png)
3. Na janela Propriedades de Atuar como um sistema operacional, clique em Adicionar usuário ou grupo.
4. Digite o `<domain>\<username>` para a conta de serviço Run As do Tableau Server (por exemplo: `MYCOMPANY\tableau_server`) e clique em Verificar nomes.
5. Quando a conta for resolvida corretamente, ela será sublinhada. Clique em OK.
6. Clique em OK para fechar as janelas Política de segurança local.