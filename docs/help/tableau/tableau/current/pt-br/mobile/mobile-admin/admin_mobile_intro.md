---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d90c9d46d8cfa647db709777c88ccf76a16b198ea86702b7a36c7426eaa49240
title: O Guia de implantação do Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 644104bd627918a485c7d3567c569c0775faf1b6ff1c97fc2e4df7b608fc5ebf
description: Se você for um administrador do Tableau, use este guia para implantar o aplicativo Tableau Mobile em toda a organização
---
[Pular para o conteúdo principal](#main-content)

# O Guia de implantação do Tableau Mobile

Se você for um administrador do Tableau, use este guia para implantar o aplicativo Tableau Mobile em toda a organização.

> [!TIP]
> 
> **Dica:** para ver os recursos do aplicativo para usuários, consulte a [Visão geral do Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_overview.htm).

## Antes de implantar

Verifique as [Especificações técnicas do Tableau Mobile](https://www.tableau.com/pt-br/products/techspecs#mobile) para ver os requisitos do sistema operacional e da versão do Tableau.

Consulte os [Problemas conhecidos do Tableau Mobile](https://www.tableau.com/pt-br/support/known-issues) para saber sobre os problemas abertos e recentemente corrigidos.

## Implantar o aplicativo sem gerenciar dispositivos móveis

Se a sua organização não gerencia dispositivos ou aplicativos móveis, peça aos usuários que façam download do Tableau Mobile diretamente para seus dispositivos móveis da App Store ou do Google Play:

- [Tableau Mobile para iOS](https://itunes.apple.com/br/app/tableau-mobile/id434633927) na App Store
- [Tableau Mobile para Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) no Google Play

Quando as atualizações do Tableau Mobile estiverem disponíveis, elas são tratadas pelo serviço de atualização de cada dispositivo.Se você quiser que os usuários sempre tenham a versão mais recente, instrua para habilitar atualizações automáticas de aplicativos em suas configurações do sistema.

**Observação:** o Tableau Mobile não está disponível na Apple App Store na China continental.

## Implantar o aplicativo com o gerenciamento de dispositivos móveis

Os sistemas do Gerenciamento de dispositivos móveis (MDM) controlam dispositivos móveis inteiros, permitindo que os administradores monitorem remotamente, atualizem e removam quaisquer aplicativos e dados.

Para disponibilizar o Tableau Mobile aos usuários do catálogo de aplicativos interno, adicione-o ao seu sistema MDM seguindo as instruções a seguir:

- [Ajuda do Vmware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [Ajuda do MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/pt/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Ajuda de gerenciamento do endpoint do Citrix](https://docs.citrix.com/pt-br/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (antigo XenMobile)
- [Ajuda do Microsoft Intune](https://docs.microsoft.com/pt-br/mem/intune/apps/apps-add)

**Observação:** embora outros provedores de MDM possam trabalhar com o Tableau Mobile, eles não são testados ou suportados pelo Tableau.

## Implantar o aplicativo com o gerenciamento de aplicativos móveis

Com os sistemas de gerenciamento de aplicativo móvel (MAM), os administradores controlam e atualizam aplicativos específicos, deixando aplicativos e dados pessoais intactos.

Para disponibilizar o Tableau Mobile aos usuários do catálogo de aplicativos interno, siga as instruções do sistema MAM e adicione os aplicativos específicos do provedor listados a seguir.

**O aplicativo Tableau Mobile para Workspace ONE está sendo descontinuado.**

Para oferecer aos usuários acesso ininterrupto ao Tableau Mobile, peça a eles que baixem o aplicativo Tableau Mobile padrão ou implante o aplicativo Tableau Mobile para Microsoft Intune.Quando o aplicativo Tableau Mobile para Workspace ONE for descontinuado, ele será removido da App Store.Os usuários que já instalaram o aplicativo Tableau Mobile para Workspace ONE continuarão a ter acesso ao aplicativo, mas a funcionalidade do aplicativo descontinuado não é garantida.

| Sistema | Documentação | Aplicativos |
| --- | --- | --- |
| BlackBerry UEM | [Ajuda do BlackBerry UEM](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Aplicativo Android para BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[Aplicativo iOS para BlackBerry](https://apps.apple.com/br/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Ajuda do Microsoft Intune](https://docs.microsoft.com/pt-br/mem/intune/apps/apps-add) | [Aplicativo Android para Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[Aplicativo iOS para Intune](https://apps.apple.com/br/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Ajuda do Vmware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [Aplicativo iOS para Workspace ONE](https://apps.apple.com/br/app/tableau-mobile-workspace-one/id1367669730) |

Se você usar o Tableau Mobile para BlackBerry ou Tableau Mobile para Workspace ONE, incentive seus usuários a baixar a versão mais recente do aplicativo.As versões legadas (versões 19.225.1731 e anterior) não são mais suportadas.

**Isenção de responsabilidade:** as instruções detalhadas do MDM e do MAM estão além do escopo da documentação e do suporte do Tableau.Para obter ajuda, entre em contato com o fornecedor do MDM ou do MAM.

## Configurar o Tableau Mobile para Intune com Microsoft Entra ID

Conforme anunciado pelo Microsoft Intune, [Os aplicativos iOS empacotados e os aplicativos iOS que usam o SDK do aplicativo Intune exigirão o registro do aplicativo Azure AD](https://learn.microsoft.com/pt-br/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).O Tableau Mobile para Intune deve ser registrado em seu ambiente Microsoft Entra ID (anteriormente Azure Active Directory) até 31 de março de 2024.Para fazer isso, o administrador do Microsoft Entra deve consentir, em nome da sua organização, que o Tableau Mobile para Intune acesse APIs que se comunicam com os pontos de extremidade do Intune.Essas APIs permitem que o Tableau Mobile para Intune recupere políticas MAM.Se você não conceder consentimento, os usuários não poderão acessar o aplicativo Tableau Mobile para Intune após 31 de março de 2024.

As implantações novas e existentes do Tableau Mobile para Intune devem concluir o procedimento a seguir para conceder consentimento.

1. Preencha a Opção A ou a Opção B para dar consentimento.
    1. 1. Como administrador do Microsoft Entra, insira a seguinte URL, substituindo `{tenent_id}` com a ID da sua organização.Essa ID pode ser encontrada nas configurações do locatário em seu ambiente Microsoft Entra.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            O `{client_id}` na URL é a ID global do aplicativo do Tableau Mobile para Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Caixa de diálogo de permissões solicitadas da Microsoft](/tableau/current/pt-br/mobile/mobile-admin/pt-br/Img/intune_ad_consent.png)
            
            Na tela Permissões solicitadas, selecione Aceitar.
    2. 1. Como administrador do Microsoft Entra, baixe o aplicativo [Tableau Mobile para Intune](https://apps.apple.com/br/app/tableau-mobile-for-intune/id1500089067) na loja de aplicativos iOS.
        2. Faça logon no aplicativo Tableau Mobile para Intune.
        3. ![Caixa de diálogo de permissões solicitadas da Microsoft](/tableau/current/pt-br/mobile/mobile-admin/pt-br/Img/intune_app_consent.png)
            
            Na tela Permissões solicitadas, selecione Consentimento em nome da sua organização e Aceitar.
2. No centro de administração do Microsoft Entra, selecione Aplicativos empresariais > Tableau Mobile para Intune > Permissões.Certifique-se de que o consentimento seja concedido para o Microsoft Graph e o Gerenciamento de aplicativo móvel da Microsoft.
    
    ![Permissões do Tableau Mobile para Intune](/tableau/current/pt-br/mobile/mobile-admin/pt-br/Img/intune_permissions.png)
    
    Para obter mais informações sobre a concessão de consentimento, consulte os seguintes artigos de ajuda do Microsoft Entra:
    
    - [Conceder consentimento administrativo de todo o locatário para um aplicativo](https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Consentimento do usuário e do administrador no Microsoft Entra ID](https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Atribua usuários e grupos ao aplicativo Tableau Mobile para Intune e certifique-se de que os usuários adicionados tenham uma licença válida do Intune.Siga as instruções no artigo de ajuda do Microsoft Entra: [Gerenciar a atribuição de usuários e grupos a um aplicativo](https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Para validar o registro do Microsoft Entra ID, defina a chave de configuração do aplicativo `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` para `true`.Para obter informações sobre como usar chaves de configuração de aplicativo, consulte [Personalizar o Tableau Mobile com AppConfig](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_ace.htm).
5. Atribua uma política de proteção de aplicativo ao aplicativo Tableau Mobile para Intune.Ao atribuir a política, em Aplicativos públicos, selecione Tableau Mobile para Intune para direcionar o aplicativo específico.Para obter instruções sobre como atribuir políticas de proteção de aplicativos, consulte o artigo de ajuda do Microsoft Entra: [Como criar e atribuir políticas de proteção de aplicativo](https://learn.microsoft.com/pt-br/mem/intune/apps/app-protection-policies).