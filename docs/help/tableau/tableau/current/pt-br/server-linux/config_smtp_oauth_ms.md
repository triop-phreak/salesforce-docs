---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c2caafa1e0e5cc070481cc9f21c22411ba99a926611fcacb71c52d9099b7e51
title: Configurar OAuth do SMTP para uma caixa de correio compartilhada da Microsoft
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c19266d65b261d632006922c66f31fca47f13ec64793de49a6b1598bbe7a8b2
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Pular para o conteúdo principal](#main-content)

# Configurar OAuth do SMTP para uma caixa de correio compartilhada da Microsoft

A partir da versão 2025.1.11 do Tableau Server, é possível usar o SMTP com OAuth para enviar e-mails aos administradores do servidor sobre falhas no sistema e aos usuários do servidor sobre exibições assinadas e alertas acionados por dados.Após configurar o SMTP com OAuth, conclua as etapas para configurar notificações ([Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm)). Em seguida, ao iniciar ou reiniciar o servidor, ele acionará uma notificação de e-mail, o que confirma que as notificações foram configuradas corretamente.

Configurar o SMTP com OAuth requer reiniciar os serviços do Tableau Server.

## SMTP com OAuth

Este exemplo explica como configurar o Tableau Server para enviar e-mail usando SMTP configurado com OAuth (credenciais do cliente) em nome de uma caixa de correio compartilhada do Microsoft 365.

Aviso de isenção de responsabilidade: esta documentação inclui uma breve visão geral das etapas de configuração externa necessárias, mas se concentra na configuração no Tableau Server.Você é responsável por configurar corretamente a caixa de correio externa compartilhada.É possível encontrar instruções detalhadas na [Documentação da Microsoft](https://learn.microsoft.com/pt-br/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Autenticar um aplicativo IMAP, POP ou SMTP usando OAuth").

### Etapas externas na Microsoft para configurar o SMTP com OAuth

As etapas de configuração externa que precisam ser executadas podem incluir algumas ou todas estas:

1. Registro de um aplicativo no Microsoft Entra.As etapas incluem criar um registro de aplicativo, adicionar permissões de API e criar um segredo do cliente:
2. Instalação de quaisquer módulos necessários do PowerShell e conexão.
3. Obtenção da entidade de serviço do aplicativo Entra.
4. Criação de uma entidade de serviço do Exchange Online.
5. Criação de uma caixa de correio compartilhada (se não existir uma).
6. Atribuição de permissões ao aplicativo: Acesso total (opcional) e Enviar como (obrigatório).
7. Habilitação da autenticação SMTP.

### Configurar o Tableau Server para SMTP OAuth com o Microsoft Office 365

1. Ative o OAuth no Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configure o SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configure as credenciais do cliente:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Execute o comando `tsm pending-changes apply` para aplicar as alterações.Consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).
5. Execute o `tsm email test-smtp-connection` para exibir e verificar a configuração da conexão.Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/pt-br/cli_email.htm#tsm).