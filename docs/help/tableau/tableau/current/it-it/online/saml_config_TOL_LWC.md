---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b36efd0b40dc67b1d598c05442bf666b8072f6082d23904c3be9bbeae574306a
title: Configurare SAML per Tableau Viz Lightning Web Component
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/saml_config_TOL_LWC.md
canonical_url: https://help.tableau.com/current/online/it-it/saml_config_TOL_LWC.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64c3731544589633cb69e889ee9fa7d710d776f4b29e63f6143ee834588a17fe
description: Configure SAML for the Tableau Viz Lightning Web Component on Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Configurare SAML per Tableau Viz Lightning Web Component

Tableau fornisce Lightning Web Component (LWC) per incorporare una visualizzazione Tableau all’interno di una pagina Salesforce Lightning.

In questo argomento viene descritto come abilitare un’esperienza SSO per le visualizzazioni Tableau incorporate in una pagina Salesforce Lightning. La funzionalità SSO per lo scenario Tableau Viz LWC richiede la configurazione di SAML. L’IdP SAML utilizzato per l’autenticazione Tableau deve essere l’IdP Salesforce o lo stesso IdP utilizzato per l’istanza Salesforce.

In questo scenario, gli amministratori di Salesforce possono trascinare e rilasciare Tableau Viz LWC nella pagina Lightning per incorporare una visualizzazione. Qualsiasi vista disponibile in Tableau Cloud può essere visualizzata nella dashboard immettendo l’URL incorporato della vista.

Quando Single Sign-On (SSO) è configurato per Tableau Viz LWC su Tableau Cloud, l’esperienza utente è senza soluzione di continuità: dopo l’accesso dell’utente a Salesforce, le viste di Tableau incorporate funzioneranno senza un’ulteriore autenticazione in Tableau Cloud .

Quando l’accesso SSO non è configurato, gli utenti dovranno eseguire nuovamente l’autenticazione con Tableau Cloud per visualizzare le visualizzazioni incorporate da Tableau Cloud.

**Nota**: gli utenti configurati con l’[Autenticazione Salesforce](https://help.tableau.com/current/online/it-it/security_auth_sfdc.htm) dovranno eseguire nuovamente l’autenticazione con Tableau Cloud per visualizzare le visualizzazioni incorporate in Tableau Cloud.

## Requisiti

- L’IdP SAML utilizzato per l’autenticazione Tableau deve essere l’IdP Salesforce o lo stesso IdP utilizzato per l’istanza Salesforce.
- SAML deve essere configurato su Tableau Cloud. Consulta [Attivare l’autenticazione SAML su un sito o su Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/saml_config_site.htm).
- SAML deve essere configurato per Salesforce.
- Installa Tableau Viz Lightning Web Component. Consulta [Incorporare viste di Tableau in Salesforce](https://help.tableau.com/current/pro/desktop/it-it/embed_ex_lwc.htm).

## Configurazione del flusso di lavoro di autenticazione

Potrebbe essere necessario creare configurazioni aggiuntive per ottimizzare l’esperienza di accesso per gli utenti che accedono a Lightning con viste di Tableau incorporate.

Se è importante garantire un’esperienza utente di autenticazione senza soluzione di continuità, sarà necessario effettuare alcune configurazioni aggiuntive. In questo contesto, "senza soluzione di continuità" significa che gli utenti che accedono alla pagina Salesforce Lightning in cui è stata abilitata la funzionalità SSO di Tableau Viz LWC non dovranno eseguire alcuna azione per visualizzare la vista Tableau incorporata. Nello scenario senza soluzione di continuità, se l’utente è connesso a Salesforce, le viste di Tableau incorporate verranno visualizzate senza alcuna azione aggiuntiva da parte dell’utente. Questo scenario è abilitato dall’_autenticazione in-frame_.

Per un’esperienza utente senza soluzione di continuità, è necessario abilitare l’autenticazione in-frame in Tableau Cloud e nel tuo IdP. Nelle sezioni seguenti viene descritto come configurare l’autenticazione in-frame.

D’altra parte, esistono scenari in cui gli utenti interagiscono con una pagina Lightning che richiede loro di fare clic su un pulsante "Accedi" per vedere la vista di Tableau incorporata. Questo scenario, in cui un utente deve eseguire un’altra azione per vedere la vista di Tableau incorporata, è denominato autenticazione popup.

![Popup di accesso a Tableau Online.](/tableau/current/it-it/online/it-it/Img/lwc-pop-up.png)

L’autenticazione popup è l’esperienza utente predefinita se non si abilita l’autenticazione in-frame.

## Abilitare l’autenticazione in-frame in Tableau Cloud

Prima di abilitare l’autenticazione in-frame in Tableau Cloud, è necessario aver già configurato e abilitato SAML.

1. Accedi al tuo sito Tableau Cloud come amministratore e seleziona Impostazioni > Autenticazione.
2. Nella scheda **Autenticazione** fai clic sul pulsante Nuova configurazione, seleziona SAML dall’elenco a discesa Autenticazione, quindi immetti un nome per la configurazione.
3. Scorri verso il basso fino a **4\. Scegli l’impostazione predefinita per le viste incorporate (facoltativo)** e seleziona il pulsante di opzione **Effettua l’autenticazione con un elemento inline frame (iFrame)**.

![Impostazioni di Scegli l’impostazione predefinita per le viste incorporate con l’opzione per l’autenticazione con un elemento inline frame selezionata.](/tableau/current/it-it/online/it-it/Img/lwc-embedd-tol.png)

**Attenzione:** i frame inline possono essere vulnerabili a un attacco di clickjacking. Il _clickjacking_ è un tipo di attacco alle pagine Web in cui l’utente malintenzionato cerca di attrarre i normali utenti affinché facciano clic o inseriscano contenuti, visualizzando la pagina che intende attaccare in un livello trasparente applicato al di sopra di una pagina non correlata. Nel contesto di Tableau Cloud, un aggressore potrebbe tentare di utilizzare un attacco di clickjacking per acquisire le credenziali dell’utente o per ottenere l’autenticazione di un utente al fine di modificare le impostazioni. Per maggiori informazioni sugli attacchi di clickjacking, consulta [Clickjacking](https://www.owasp.org/index.php/Clickjacking) sul sito Web di Open Web Application Security Project.

## Abilitare l’autenticazione in-frame con l’IdP SAML

Come descritto in precedenza, un’esperienza utente di autenticazione senza soluzione di continuità con Salesforce Mobile richiede il supporto IdP per l’autenticazione in-frame. Questa funzionalità può anche essere definita "incorporamento iframe" o "protezione del framing" dagli IdP.

### Domini Salesforce nell’elenco di sicurezza

In alcuni casi, gli IdP consentono solo l’abilitazione dell’autenticazione in-frame in base al dominio. In questi casi, imposta i seguenti domini con caratteri jolly Salesforce quando abiliti l’autenticazione in-frame:

`*.force`

`*.visualforce`

### IdP Salesforce

L’IdP Salesforce supporta l’autenticazione in-frame per impostazione predefinita. Non è necessario abilitare o configurare l’autenticazione in-frame nella configurazione di Salesforce. È tuttavia necessario configurare Tableau Cloud per l’autenticazione in-frame come descritto in precedenza.

### IdP Okta

Consulta la sezione _Embed Okta in an iframe_ nell’argomento della documentazione di Okta [General customization options](https://help.okta.com/en/prod/Content/Topics/Settings/settings-customization-general.htm).

### IdP Ping

Consulta l’argomento del supporto di Ping [How to Disable the "X-Frame-Options=SAMEORIGIN" Header in PingFederate](https://support.pingidentity.com/s/article/How-to-Disable-the-X-Frame-Options-SAMEORIGIN-Header-in-PingFederate).

### IdP OneLogin

Consulta la sezione _Framing protection_ nell’articolo della Knowledge Base di OneLogin [Account Settings for Account Owners](https://onelogin.service-now.com/kb_view_customer.do?sysparm_article=KB0010304#:~:text=Framing%20protection%20allows%20granular%20customization,a%20user%20agent%20can%20access.).

### IdP ADFS ed Entra ID

Microsoft ha bloccato completamente l’autenticazione in-frame e non può essere abilitata. Microsoft supporta solo l’autenticazione popup in una seconda finestra. Il comportamento dei popup può essere bloccato da alcuni browser. Ciò richiederà agli utenti di accettare i popup per i siti `force.com` e `visualforce.com`.

## App per dispositivi mobili Salesforce

Se gli utenti interagiscono principalmente con Lightning nell’app per dispositivi mobili Salesforce, è necessario tenere presenti i seguenti scenari:

- L’app per dispositivi mobili Salesforce richiede la configurazione di SSO/SAML per visualizzare contenuti Tableau incorporati.
- L’app per dispositivi mobili Salesforce richiede l’autenticazione in-frame. L’autenticazione popup non funziona. Gli utenti dell’app per dispositivi mobili Salesforce vedranno il pulsante di accesso a Tableau, ma non potranno accedere a Tableau.
- L’app per dispositivi mobili non funzionerà per l’IdP di ADFS e Azure AD.
- Per gli utenti con dispositivi Android sarà necessario eseguire l’accesso per vedere per la prima volta la visualizzazione Tableau incorporata, quindi SSO funzionerà come previsto.