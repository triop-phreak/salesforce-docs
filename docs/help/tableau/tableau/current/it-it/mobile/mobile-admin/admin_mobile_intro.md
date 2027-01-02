---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ce2f952df1eb33a6012bafceed72b8724f70aa2f32ee5d3f25c4791096e0ba9
title: Guida alla distribuzione di Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 091333551c4c16ddb660868898201ec5d2e417e12a4f178b1a92eaa9b613cea2
description: Se sei un amministratore di Tableau, utilizza questa guida per distribuire l’applicazione Tableau Mobile in tutta l’organizzazione
---
[Passa al contenuto principale](#main-content)

# Guida alla distribuzione di Tableau Mobile

Se sei un amministratore di Tableau, utilizza questa guida per distribuire l’applicazione Tableau Mobile in tutta l’organizzazione.

> [!TIP]
> 
> **Suggerimento**: per visualizzare le funzioni delle applicazioni per gli utenti, consulta la [Panoramica di Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_overview.htm).

## Prima della distribuzione

Consulta le [specifiche tecniche per Tableau Mobile](https://www.tableau.com/it-it/products/techspecs#mobile) per conoscere i requisiti per il sistema operativo e la versione di Tableau.

Esamina i [problemi noti di Tableau Mobile](https://www.tableau.com/it-it/support/known-issues) per informazioni sui problemi aperti e risolti di recente.

## Distribuire l’applicazione senza gestione dei dispositivi mobili

Se la tua organizzazione non gestisce dispositivi mobili o applicazioni, chiedi ai tuoi utenti di scaricare Tableau Mobile direttamente sui loro dispositivi mobili dall’App Store o da Google Play:

- [Tableau Mobile per iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927) sull’App Store
- [Tableau Mobile per Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) su Google Play

Quando gli aggiornamenti di Tableau Mobile diventano disponibili, vengono gestiti dal servizio di aggiornamento di ogni dispositivo.Se desideri che gli utenti dispongano sempre dell’ultima versione, istruiscili per abilitare gli aggiornamenti automatici delle applicazioni nelle loro impostazioni di sistema.

**Nota:** Tableau Mobile non è disponibile nell’App Store di Apple nella Cina continentale.

## Distribuire l’applicazione con la gestione dei dispositivi mobili

I sistemi per la gestione dei dispositivi mobili (MDM) controllano l’intero dispositivo mobile, consentendo agli amministratori di monitorare, aggiornare e rimuovere applicazioni e dati in remoto.

Per rendere Tableau Mobile disponibile agli utenti dal proprio catalogo interno delle app, aggiungila al tuo sistema MDM usando le linee guida seguenti:

- [Guida di VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [Guida di MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Guida di Citrix Endpoint Management](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (precedentemente XenMobile)
- [Guida di Microsoft Intune](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add)

**Nota:** sebbene altri provider MDM possano funzionare con Tableau Mobile, non sono testati o supportati da Tableau.

## Distribuire l’app con la gestione delle applicazioni mobili

Con i sistemi per la gestione delle applicazioni mobili (MAM) gli amministratori controllano e aggiornano applicazioni specifiche, lasciando intatti dati e applicazioni personali.

Per rendere Tableau Mobile disponibile agli utenti dal catalogo interno delle app, segui le indicazioni relative al tuo sistema MAM e aggiungi le app specifiche del provider elencate di seguito.

**L’app Tableau Mobile per Workspace ONE verrà ritirata.**

Per consentire ai tuoi utenti di accedere senza interruzioni a Tableau Mobile, chiedi loro di scaricare l’app Tableau Mobile predefinita oppure distribuisci l’app Tableau Mobile per Microsoft Intune.Quando l’app Tableau Mobile per Workspace ONE verrà ritirata, sarà rimossa dall’App Store.Gli utenti che hanno già installato l’app Tableau Mobile per Workspace ONE continueranno a poter accedere all’app, ma la funzionalità dell’app ritirata non è garantita.

| Sistema | Documentazione | App |
| --- | --- | --- |
| BlackBerry UEM | [Guida di BlackBerry UEM](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [App Android per BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[App iOS per BlackBerry](https://apps.apple.com/it/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Guida di Microsoft Intune](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add) | [App Android per Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[App iOS per Intune](https://apps.apple.com/it/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Guida di VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [App iOS per Workspace ONE](https://apps.apple.com/it/app/tableau-mobile-workspace-one/id1367669730) |

Se utilizzi Tableau Mobile per BlackBerry o Tableau Mobile per Workspace ONE, invita gli utenti a scaricare la versione più recente dell’app.La versione legacy (versioni 19.225.1731 e precedenti) non è più supportata.

**Dichiarazione di non responsabilità:** una guida dettagliata ai sistemi MAM e MDM esula dall’ambito della documentazione e dell’assistenza di Tableau.Per ulteriore assistenza, contattare il proprio fornitore MDM o MAM.

## Configurare Tableau Mobile per Intune con Microsoft Entra ID

Come annunciato da Microsoft Intune, [le app iOS incapsulate e le app iOS con Intune App SDK richiedono la registrazione dell’app Azure AD](https://learn.microsoft.com/it-it/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).Tableau Mobile per Intune deve essere registrato nel tuo ambiente Microsoft Entra ID (in precedenza Azure Active Directory) entro il 31 marzo 2024.A tale scopo, l’amministratore di Microsoft Entra deve consentire, per conto della tua organizzazione, che Tableau Mobile per Intune acceda alle API che comunicano con gli endpoint Intune.Queste API consentono a Tableau Mobile per Intune di recuperare i criteri MAM.Se non concedi il consenso, gli utenti non potranno accedere all’app Tableau Mobile per Intune dopo il 31 marzo 2024.

Per concedere il consenso, è necessario eseguire la seguente procedura sia nelle distribuzioni nuove che in quelle esistenti di Tableau Mobile per Intune.

1. Completa l’opzione A o l’opzione B per concedere il consenso.
    1. 1. In qualità di amministratore di Microsoft Entra, immetti il seguente URL, sostituendo `{tenent_id}` con l’ID della tua organizzazione.Questo ID è reperibile nelle impostazioni del tenant nel tuo ambiente Microsoft Entra.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            Il valore `{client_id}` nell’URL corrisponde all’ID globale dell’applicazione per Tableau Mobile per Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Finestra di dialogo Autorizzazioni richieste Microsoft](/tableau/current/it-it/mobile/mobile-admin/it-it/Img/intune_ad_consent.png)
            
            Nella schermata Autorizzazioni richieste seleziona Accetta.
    2. 1. In qualità di amministratore di Microsoft Entra, scarica l’app [Tableau Mobile per Intune](https://apps.apple.com/it/app/tableau-mobile-for-intune/id1500089067) dall’App Store iOS.
        2. Accedi all’app Tableau Mobile per Intune.
        3. ![Finestra di dialogo Autorizzazioni richieste Microsoft](/tableau/current/it-it/mobile/mobile-admin/it-it/Img/intune_app_consent.png)
            
            Nella schermata Autorizzazioni richieste seleziona Acconsenti per conto dell’organizzazione, quindi seleziona Accetta.
2. Nell’interfaccia di amministrazione di Microsoft Entra seleziona Applicazioni aziendali > Tableau Mobile per Intune > Autorizzazioni.Assicurati che venga concesso il consenso sia per Microsoft Graph che per Microsoft Mobile Application Management.
    
    ![Autorizzazioni di Tableau Mobile per Intune](/tableau/current/it-it/mobile/mobile-admin/it-it/Img/intune_permissions.png)
    
    Per maggiori informazioni su come concedere il consenso, consulta i seguenti articoli della Guida di Microsoft Entra:
    
    - [Concedere a un’applicazione il consenso amministratore a livello di tenant](https://learn.microsoft.com/it-it/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Consenso utente e amministratore in Microsoft Entra ID](https://learn.microsoft.com/it-it/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Assegna utenti e gruppi all’app Tableau Mobile per Intune e assicurati che gli utenti aggiunti dispongano di una licenza valida di Intune.Segui le istruzioni nell’articolo della Guida di Microsoft Entra: [Gestire l’assegnazione di utenti e gruppi a un’applicazione](https://learn.microsoft.com/it-it/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Per convalidare la registrazione di Microsoft Entra ID, imposta la chiave di configurazione dell’app `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` su `true`.Per informazioni sull’utilizzo delle chiavi di configurazione dell’app, consulta [Personalizzare Tableau Mobile con AppConfig](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_ace.htm).
5. Assegna un criterio di protezione delle app all’app Tableau Mobile per Intune.Quando assegni il criterio, in App pubbliche, seleziona Tableau Mobile per Intune per indicare l’app specifica.Per istruzioni su come assegnare i criteri di protezione delle app, consulta l’articolo della Guida di Microsoft Entra: [Come creare e assegnare criteri di protezione delle app](https://learn.microsoft.com/it-it/mem/intune/apps/app-protection-policies).