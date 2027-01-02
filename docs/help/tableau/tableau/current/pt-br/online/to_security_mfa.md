---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3ecb4f5039a4147bf2565460fd9785c72a6f9e951e6cc37ed37aaf3a42529f1
title: Autenticação multifatorial e Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf9282734fbd24361831f1f7055a688a0d4abd6fbe1bec5271ace43d1b067903
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Autenticação multifatorial e Tableau Cloud

[Como parte do ecossistema mais amplo do Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), precisamos que vocês, proprietários dos sites, configurem mecanismos de segurança de conta para você e seus usuários. A maneira como você pode habilitar a segurança da conta depende de quais tecnologias estão disponíveis para você em sua organização. A autenticação MFA se tornará um requisito do Tableau Cloud a partir de 1º de fevereiro de 2022. A MFA é uma ferramenta eficaz para aprimorar a segurança de login e proteger sua empresa e seus dados contra ameaças de segurança. Para obter mais informações, consulte as [Perguntas frequentes da autenticação multifator do Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) na ajuda do Salesforce.

Para atender ao requisito MFA, você pode usar o provedor de identidade (IdP) de logon único (SSO). Se você não trabalhar diretamente com um IdP, poderá habilitar a autenticação MFA com Tableau usando o recurso Tableau com MFA.

**Importante:** se você decidir usar o Tableau com MFA, analise este tópico por completo, especialmente [Recupere o acesso ao site após ser bloqueado](#mfa_lockedout).

## Contas de usuário e autenticação multifatorial

A autenticação multifatorial (MFA) é um método de autenticação de conta seguro que exige que os usuários provem sua identidade fornecendo duas ou mais informações (fatores), quando eles entram no Tableau Cloud. O primeiro fator consistem nas informações o exclusivas que seus usuários conhecem – seus nomes de usuário e senhas. Outros fatores são métodos de verificação que os usuários possuem, como um aplicativo autenticador, chave de segurança ou autenticador incorporado.

Ao impor vários fatores quando os usuários entram no Tableau Cloud, a MFA torna mais difícil o sucesso de ameaças comuns, como ataques de phishing e controle de contas. A MFA é uma ferramenta eficaz para aprimorar a segurança de login e proteger sua empresa e seus dados contra ameaças de segurança.

> **Método recomendado – SSO com MFA:** se você estiver em usando o IdP de SSO de sua organização com MFA para aprimorar sua segurança, continue a fazê-lo. Caso contrário, para atender ao requisito de MFA, configure seu site para usar o SSO e ative o MFA com seu IdP de SSO. Você pode configurar os usuários do seu site para se autenticarem no provedor Google, Salesforce ou SAML.
> 
> **Método alternativo – Tableau com MFA**: se você não trabalhar diretamente com um IdP de SSO, ou se usar o TableauID, poderá atender ao requisito de MFA habilitando a MFA com autenticação do Tableau. Esse recurso permite uma etapa adicional de uso de um método de verificação antes de ser autenticado com êxito no site.
> 
> O Tableau com MFA oferece suporte aos seguintes métodos de verificação:
> 
> - Aplicativo Salesforce Authenticator
> - Aplicativos de terceiros que são autenticadores de senha única baseada em tempo (TOTP), incluindo Google Authenticator, Microsoft Authenticator e Authy
> - Chaves de segurança compatíveis com WebAuthn ou U2F, como Yubico YubiKey ou Google Titan Security Key
> - Autenticadores integrados, incluindo Touch ID, Face ID e Windows Hello
> - Códigos de recuperação (apenas como backup)
> 
> **Importante:** chaves de segurança compatíveis com WebAuthn ou U2F e autenticadores integrados não podem ser usadas durante a autenticação no Tableau Cloud com o Tableau Desktop, Tableau Prep Builder, Tableau Bridge e Tableau Content Migration Tool. Se um desses métodos de verificação foi registrado, você (e seus usuários) pode registrar um método de verificação adicional da página Configurações da minha conta no Tableau Cloud.
> 
> Para comparar os métodos de verificação aceitos e revisar os requisitos de uso, consulte o tópico [Métodos de verificação para autenticação multifatorial](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) na Ajuda do Salesforce.

## Habilitar MFA com autenticação Tableau

Se sua organização não trabalhar diretamente com um IdP de SSO, você pode atender ao requisito de MFA com autenticação MFA padrão do Tableau. Para obter mais informações, consulte [Sobre autenticação multifatorial e Tableau Cloud](https://help.tableau.com/current/online/pt-br/security_auth.htm#mfa_requirement).

Se o Tableau ainda não atualizou o site para exigir o Tableau com MFA, siga essas etapas para ativar a MFA. Você também pode ter uma visão geral desse processo no vídeo do YouTube [Aplicação de autenticação multifator | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI).

1. Entre no Tableau Cloud usando as credenciais de administrador de site e acesse a página de Usuários.
2. Ao lado do primeiro usuário listado, faça o seguinte:
    
    1. Clique no menu Ações, selecione Autenticação e selecione Tableau com MFA.
        
        ![Uma caixa de diálogo com opções para autenticar usuários com ou sem autenticação multifator.](/tableau/current/pt-br/online/pt-br/Img/mfa_option_new_sites.png)
    2. Clique em Atualizar para salvar alterações.
3. Repita a etapa 2 para cada usuário listado, incluindo os administradores do site.

Depois que os usuários fizerem login no Tableau Cloud com seu nome de usuário e senha do Tableau, eles serão solicitados a escolher um método de verificação compatível. Para obter mais informações sobre o processo do usuário para registrar e gerenciar um método de verificação, consulte [Registrar-se para autenticação multifatorial](https://help.tableau.com/current/online/pt-br/to_signin.htm#mfa_register_user).

Para obter uma visão geral da experiência de login da MFA para Tableau Bridge, tabcmd 2.0 e API REST do Tableau, consulte o vídeo no YouTube [Autenticação multifator: pós-aplicação | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM).

### Práticas recomendadas de MFA para contas de admin de site

Ao habilitar o Tableau com MFA para seus usuários, recomendamos as seguintes práticas recomendadas para suas contas de administrador de site:

- **Registre no mínimo dois métodos de verificação:** para cada conta de administrador do site, registre pelo menos dois métodos de verificação para reduzir o risco de bloqueio no site. Por exemplo, depois de registrar um método de verificação principal, recomendamos que você adicione a opção Códigos de recuperação para gerar um conjunto de códigos de recuperação como backup.
- **Designe pelo menos uma conta de administrador do site para gerenciar usuários e MFA:** designe pelo menos uma conta de nível de administrador do site (Creator do Administrador do site ou Explorer do Administrador do site) que tem permissões para gerenciar usuários e configurações de MFA. Essa redundância pode ajudar a evitar atrasos no acesso do administrador se outro administrador for bloqueado no site.

### Gerenciar métodos de verificação

Você (e seus usuários) podem gerenciar os métodos de verificação na página Minhas configurações da conta. Depois de clicar no link Gerenciar métodos de verificação de MFA, você pode adicionar ou remover métodos de verificação adicionais, incluindo a adição de códigos de recuperação.

![Uma seta curva aponta para uma lista de métodos de verificação.](/tableau/current/pt-br/online/pt-br/Img/mfa_manage_methods.png)

### Sobre os códigos de recuperação - apenas em casos de emergência

Para ajudar a reduzir o risco de um cenário de bloqueio, recomendamos que você (e seus usuários) adicione a opção Códigos de recuperação como backup após se registrar na MFA. Os códigos de recuperação, a serem usados apenas em casos de emergência, permitem que você entre no Tableau Cloud se não tiver acesso aos seus métodos usuais de verificação da MFA. Se você adicionar a opção Códigos de recuperação, uma lista de dez códigos de uso único é gerada que você pode usar para entrar no Tableau Cloud.

**Importante:** 

- Como a lista de códigos não fica acessível após você adicionar a opção Códigos de recuperação, copie e armazene imediatamente esses códigos em um local seguro para uso em situações de emergência.
- Os códigos de recuperação são projetados como um método de verificação principal e devem ser usados como **backup apenas**. Em vez disso, os códigos de recuperação são destinados a uso em situações de emergência apenas quando você não tem acesso aos seus métodos usuais de verificação MFA.

### Recupere o acesso ao site após ser bloqueado

**Importante:** recomendamos enfaticamente que você (e seus usuários) registrem a opção Códigos de recuperação para ajudar a evitar o bloqueio do seu site. Os códigos de recuperação devem ser usados apenas em casos de emergência.

Se você perder todos os seus métodos de verificação comuns, deverá redefinir seus métodos de verificação MFA para recuperar o acesso ao site. O processo de redefinição dos métodos de verificação MFA depende da sua função e se você pertence a um ou mais sites. Revise a tabela abaixo para determinar as próximas etapas.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sua função</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Usuário-alvo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Associação-alvo a site</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pode redefinir MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo ou próximos passos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrador de site</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrador de site ou usuário do site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site único</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sim</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Redefina os métodos de verificação na página <span class="uicontrol">Usuários</span>. Para obter mais informações, consulte <a href="#reset_verifiers" class="xref">Redefinir métodos de verificação</a> abaixo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vários sites, mesmo locatário</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Os administradores de site não podem redefinir métodos de verificação MFA para usuários de múltiplos sites. Somente administradores de nuvem do TCM podem redefinir os métodos de verificação para usuários de múltiplos sites. Para saber mais, consulte <a href="https://help.tableau.com/current/online/pt-br/cloud_manager_auth.htm#reset_mfa" class="xref">Redefinir métodos de verificação</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vários sites, locatários diferentes</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de segurança, os administradores do site ou de nuvem do TCM não podem redefinir os métodos de verificação para usuários em múltiplos locatários. Para obter mais informações, consulte <a href="#reset_verifiers_multi_tenant" class="xref">Sobre a redefinição de métodos de verificação para usuários em múltiplos locatários</a> abaixo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Somente admin de site no site</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Você mesmo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Site único</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Entre em contato com o gerente da sua conta do Tableau. Para obter mais informações, consulte <a href="#reset_verifiers_only_admin" class="xref">Recupere o acesso ao site como o único administrador do site</a> abaixo.</td></tr></tbody></table>

#### Redefinir métodos de verificação

Para habilitar o acesso ao site, redefina os métodos de verificação de MFA do Tableau da página Usuários no Tableau Cloud.

**Importante:** por motivos de segurança, um administrador de site só pode redefinir os métodos de verificação de um usuário que pertence a um único site. No entanto, se você também for um admini de nuvem, poderá usar o Tableau Cloud Manager (TCM) [para redefinir os métodos de verificação](https://help.tableau.com/current/online/pt-br/cloud_manager_auth.htm#reset_mfa) de usuários em vários sites. Se você não atender a um desses requisitos, poderá entrar em contato com o suporte do Tableau para registrar um caso de suporte para redefinir os métodos de verificação de um usuário. Para obter mais informações, consulte o artigo [Como criar um caso na Ajuda do Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1) para conhecimento.

1. Entre no Tableau Cloud como um administrador de site.
2. Navegue até a página Usuários e selecione o usuário que precisa recuperar o acesso ao site.
3. Clique no menu Ações, e selecione Redefinir verificadores de MFA.
4. Na página de perfil do usuário, clique na guia Configurações e, em seguida, clique no botão Redefinir verificadores de MFA.  
    **Observação:** para ver o botão Redefinir verificadores de MFA, o método de autenticação do usuário deve ser definido como Tableau com MFA.
5. Depois que os métodos de verificação do MFA forem redefinidos, entre em contato com o usuário e solicite que ele siga o procedimento descrito em [Registrar-se para autenticação multifatorial](https://help.tableau.com/current/online/pt-br/to_signin.htm#mfa_register_user) para se registrar no MFA novamente.

**Observação:** para redefinir métodos de verificação para usuários em vários sites ou para usuários do Tableau Cloud Manager (TCM), consulte [Redefinir métodos de verificação](https://help.tableau.com/current/online/pt-br/cloud_manager_auth.htm#reset_mfa) no caso de administradores de nuvem.

#### Recupere o acesso ao site como o único administrador do site

Se você for o único administrador do site e perder todos os seus métodos de verificação MFA com o Tableau usuais, deverá entrar em contato com o gerente da conta.

Para recuperar o acesso ao Tableau Cloud, o Tableau deve confirmar manualmente sua identidade e redefinir os métodos de verificação. Para ajudar a garantir um processo de recuperação de conta tranquilo, lembre-se do seguinte:

- O Tableau pode usar informações do seu perfil do TableauID (no [Tableau.com](http://tableau.com/) ) para validar a sua identifade. Portanto, é importante manter as informações do seu perfil, como número de telefone, atualizadas. Para obter mais informações sobre como editar seu perfil do TableauID, consulte [Alterar o nome, cargo ou endereço de e-mail na comunidade](https://community.tableau.com/s/changing-contact-information) do Tableau no site da comunidade do Tableau.
- Se você tiver o Suporte Premium e precisar de assistência em um fim de semana, poderá registrar um caso de suporte do Tableau. Para obter mais informações, consulte o artigo [Enviar um caso do formulário da Web](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=pt-br) para conhecimento.

Para obter mais informações, consulte o artigo [Autenticador de redefinição do Tableau Cloud para ID do Tableau com autenticação multifator](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=pt-br) para conhecimento.

#### Sobre a redefinição de métodos de verificação para usuários em múltiplos locatários

Como prática recomendada de segurança, você deve entrar em contato com o Suporte do Tableau para redefinir os métodos de verificação do MFA com Tableau para usuários que pertencem a sites em vários locatários.

Para entrar em contato com o suporte do Tableau, siga as etapas descritas no artigo de conhecimento [Como criar um caso na Ajuda do Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1) .