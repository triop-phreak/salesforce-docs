---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc515348db8c7e6a42c8921ade43df91ec4d2a89c19c80afd1502761ea364bc7
title: Garantir o acesso a inscrições e alertas orientados por dados
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18b669d65525de5bd91aed08aedecc614da77328a8d14938c872e2892a878f9b
description: Ensure users can access subscriptions and data-driven alerts.
---
[Pular para o conteúdo principal](#main-content)

# Garantir o acesso a inscrições e alertas orientados por dados

Para garantir que os usuários visualizem os botões de Inscrever-se e Alerta na barra de ferramentas do Tableau Server e possam receber os e-mails relacionados, faça o seguinte:

- **Configurar SMTP e notificações de eventos no Tableau Server**: consulte [Configurar um site para assinaturas](https://help.tableau.com/v0.0/server/pt-br/subscribe.htm).
- **Verifique se os usuários têm um endereço de e-mail no Tableau Server**: os usuários podem atualizar o endereço de e-mail na [página de configurações da conta](http://onlinehelp.tableau.com/current/pro/desktop/pt-br/useracct.htm).
- **Credenciais de banco de dados inseridas ou não são exigidas**: Para enviar os dados por e-mail em uma exibição, o Tableau Server precisa acessar os dados sem o envolvimento do usuário. Isso pode ser realizado usando uma pasta de trabalho com credenciais de banco de dados inseridas, uma fonte de dados do Tableau Server ou dados que não exijam credenciais (como um arquivo incluído na pasta de trabalho no momento da publicação).
- **Verifique se os usuários podem acessar as pastas de trabalho e exibições necessárias**: o acesso a pastas de trabalho e exibições no servidor é controlado pela permissão da Exibição. Para receber imagens de conteúdo em mensagens de e-mail, os usuários também precisam da permissão Baixar imagem/PDF. Para obter mais informações, consulte [Permissões](https://help.tableau.com/v0.0/server/pt-br/permissions.htm#permissioncapabilities).
- **Evitar autenticação confiável para exibições inseridas**: se você usar tickets restritos (o padrão) para renderizar uma exibição inserida, os botões Inscrever-se e Alerta não serão exibidos.
    
    (Alertas apenas) Certifique-se de que os usuários possam acessar fontes de dados publicadas com os recursos Exibição e Conectar.