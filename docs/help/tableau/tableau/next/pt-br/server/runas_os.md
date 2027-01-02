---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f1ac3f7a0b4a2e8b48b3d298056d4ce8a46a70434276629de01146948fbf384
title: Habilitar a conta de serviço Run As para atuar como sistema operacional
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 230ace5e4a1d2430ff9605d4798ebe6437935edc87fb8f89ef57a5ddd075005f
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Pular para o conteúdo principal](#main-content)

# Habilitar a conta de serviço Run As para atuar como sistema operacional

Para usar a delegação do Kerberos com o Tableau Server, você deve configurar a conta de serviço Run As para atuar como sistema operacional em cada nó do Tableau Server.

1. No computador que está executando o Tableau Server, selecione Iniciar > Painel de controle > Ferramentas administrativas > Política de segurança local.
2. Na janela Configurações locais de segurança, expanda Políticas locais, clique em Atribuições de direitos do usuário e depois clique com o botão direito do mouse em Atuar como parte de um sistema operacional e selecione Propriedades.
    
    ![A janela Política de segurança local exibe as configurações de Atribuição de direitos do usuário, com a configuração "Agir como parte do sistema operacional" destacada.](/tableau/next/pt-br/server/pt-br/Img/runas_os.png)
3. Na janela Propriedades de Atuar como um sistema operacional, clique em Adicionar usuário ou grupo.
4. Digite o `<domain>\<username>` para a conta de serviço Run As do Tableau Server (por exemplo: `MYCOMPANY\tableau_server`) e clique em Verificar nomes.
5. Quando a conta for resolvida corretamente, ela será sublinhada. Clique em OK.
6. Clique em OK para fechar as janelas Política de segurança local.