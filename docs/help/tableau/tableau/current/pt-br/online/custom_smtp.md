---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8761b9a5f27fe9fcff507dc41b96f35d8398d19473fcc922b8cc5021f300b3b
title: Usar um servidor SMTP personalizado para notificações por e-mail
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/custom_smtp.md
canonical_url: https://help.tableau.com/current/online/pt-br/custom_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92160240ce3f7cc04c045cce78e078a273ba6c52a26bee921a8e879a3c6f32a9
description: Route Tableau Cloud email notifications through your own custom SMTP server.
---
[Pular para o conteúdo principal](#main-content)

# Usar um servidor SMTP personalizado para notificações por e-mail

Tableau Cloud envia notificações por e-mail quando os usuários inscrevem-se em pastas de trabalho e exibições ou recebem alertas acionados por dados. Por padrão, esses e-mails vêm de um servidor de e-mail do Tableau integrado (`@cloudmail.tableau.com`).

Você pode atualizar esta configuração para rotear e-mails por meio de seu próprio servidor de Protocolo de Transferência de Correio Simples (SMTP). Com um servidor personalizado, as notificações vêm do seu domínio e os anexos de assinatura podem ter até 10 MB em vez do padrão de 2 MB. O Tableau Cloud oferece suporte à autenticação básica e OAuth 2.0 para SMTP da Microsoft.

## Pré-requisitos

Antes de usar um servidor de e-mail personalizado, confirme se você tem acesso de administrador de site para o seu site. O gateway de e-mail e os filtros de spam da sua organização devem permitir e-mails do domínio específico e os valores de remetente que você define nas configurações do seu site.

Sua rede também deve permitir o tráfego de entrada desses Tableau Cloud Endereços IP dedicados:

- `155.226.128.24/32`
- `155.226.128.25/32`
- `155.226.128.26/32`

Dependendo do seu método de autenticação, colete as informações necessárias:

### Requisitos para a autenticação básica

- **O endereço do servidor SMTP.** Por exemplo, `mail.example.com`.
- **Número da porta.** Usar a porta `587` para uma entrega segura.
- **Nome de usuário e senha.** Esta é a identidade da conta de caixa de correio usada para envio.

### Requisitos do OAuth 2.0 para SMTP da Microsoft

- **O endereço do servidor SMTP.** Normalmente é `smtp.office365.com`.
- **Número da porta.** Usar a porta `587` para uma entrega segura.
- **Credenciais do aplicativo Microsoft Entra e permissões de API.** Você precisa de um `Tenant ID`, `Client ID` e `Client Secret`. O administrador da Microsoft deve registrar o aplicativo no centro de administração do Microsoft Entra e atribuir as permissões de e-mail específicas necessárias para acesso SMTP. Se a sua equipe ainda não configurou essas configurações, consulte [Autenticar um aplicativo Imap, POP ou SMTP usando OAuth](https://learn.microsoft.com/pt-br/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application) no Microsoft Learn para conhecer as etapas de atribuição de permissão exatas.

**Observação:** esses requisitos refletem um aplicativo de terceiros e estão sujeitas a alteração sem o nosso conhecimento. Se os nomes ou rótulos dos campos não corresponderem ao centro de administração do Microsoft Entra, consulte a documentação da Microsoft.

## Definir configurações de SMTP personalizadas no Tableau Cloud

Para usar um servidor SMTP personalizado no seu site:

1. Faça logon no seu site do Tableau Cloud como administrador de site.
2. No painel de navegação, selecione Configurações.
3. Na guia Geral, role a página até a seção Personalizar notificações de e-mail.
4. Selecione a opção Usar seu servidor SMTP (os links vão para o domínio que você definiu).
5. Insira o endereço do servidor de e-mail no campo Endereço do servidor SMTP.
6. Insira a porta de rede no campo Número da porta.
7. Selecione uma das opções de Método de autenticação SMTP:
    
    - **Autenticação básica:** insira o Nome de usuário e a Senha da conta de e-mail.
    - **OAuth 2.0 para Microsoft SMTP:** insira o valores de Locatário, ID do cliente e Segredo do cliente da Microsoft exatamente como eles aparecem no centro de administração do Microsoft Entra.
8. Insira o nome de domínio que você deseja que Tableau Cloud use nos hiperlinks de navegação no campo Domínio usado para links.
9. Insira um Nome do remetente do e-mail e um Nome local de e-mail ou endereço de e-mail para personalizar a linha De das notificações.
10. Selecione a caixa de seleção Incluir links em e-mails de notificação se desejar incluir links de volta para Tableau Cloud. Um link de cancelamento de assinatura é sempre incluído.
11. Selecione Salvar.

## Referência para os campos de SMTP

Use esta tabela para mapear suas configurações de e-mail para os campos em Tableau Cloud:

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 70%;"><col></colgroup><tbody><tr><th>Nome de campo</th><th>Descrição</th></tr><tr><td>Endereço do servidor SMTP</td><td>O endereço do servidor de e-mail de saída. Por exemplo, <code>smtp.office365.com</code>.</td></tr><tr><td>Número da porta</td><td>A porta de rede usada pelo servidor para envio seguro.</td></tr><tr><td>Método de autenticação SMTP</td><td>O tipo de segurança da sua caixa de correio. Pode ser <span class="uicontrol">Autenticação básica</span> ou <span class="uicontrol">OAuth 2.0 para SMTP da Microsoft</span>.</td></tr><tr><td>Locatário</td><td>O ID do locatário referente ao registro do aplicativo da Microsoft. Este campo aparece apenas para o OAuth 2.0.</td></tr><tr><td>ID do cliente</td><td>O ID do aplicativo referente ao registro do aplicativo da Microsoft. Este campo aparece apenas para o OAuth 2.0.</td></tr><tr><td>Segredo do cliente</td><td>O valor secreto, também conhecido como senha do aplicativo, gerado para o registro do seu aplicativo Microsoft. Este campo aparece apenas para o OAuth 2.0.</td></tr><tr><td>Domínio usado para links</td><td>O nome de domínio <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> adiciona aos links de navegação dentro dos e-mails.</td></tr><tr><td>Nome do remetente do e-mail</td><td>O nome que os usuários veem na linha De da caixa de entrada. Por exemplo, <code>Internal Analytics Alerts</code>.</td></tr><tr><td>Nome local de e-mail ou endereço de e-mail</td><td>O endereço de e-mail que envia as mensagens, como <code>no-reply@yourdomain.com</code>.</td></tr><tr><td>Incluir links em e-mails de notificação</td><td>A opção de adicionar links de volta à exibição dentro do texto de e-mail. Um link de cancelamento de assinatura é sempre incluído.</td></tr></tbody></table>

## Reverter para o servidor de e-mail padrão do Tableau

Para parar de usar a sua configuração personalizada de SMTP, selecione a opção padrão do servidor de e-mail do Tableau nas configurações do seu site.

Confirme se as políticas de segurança da sua organização permitem tráfego desses endereços para evitar que contas de usuário sejam bloqueadas e falhas de entrega:

- **Domínio padrão:** `@cloudmail.tableau.com`
- **Endereços IP padrão:** `54.240.86.205`, `54.240.86.204`, `54.240.119.142`, e `54.240.119.141`

## Solução de problemas de conexões SMTP personalizadas

### Anexos de e-mail ausentes ou parciais

Os servidores SMTP personalizados aceitam anexos de assinatura de até 10 MB. Se uma pasta de trabalho exceder esse tamanho, Tableau Cloud tenta enviar um anexo parcial. Se o anexo ainda for muito grande para ser entregue, o assinante receberá uma notificação de erro.

### E-mails que param de ser enviados

Se a senha da conta SMTP personalizada for alterada ou o segredo do cliente Microsoft expirar, o handshake de autenticação falhará e Tableau Cloud para de enviar notificações. Para evitar interrupções no serviço, revise regularmente seus ciclos de vida de credenciais.