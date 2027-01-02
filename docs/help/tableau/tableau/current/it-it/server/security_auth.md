---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53d947e48102bcf864baed98954f1d558fa1e298dfd2a854eeadd81d7c9e4880
title: Autenticazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/it-it/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 060abb88fa2d1de90f231d267506927e9f5683cbf65ef09f63f9067f4136184d
description: Understand authentication options for signing in to Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Autenticazione

L’autenticazione consente di verificare l’identità di un utente. Chiunque abbia bisogno di accedere a Tableau Server, sia per gestire il server, sia per pubblicare, sfogliare o amministrare i contenuti, deve essere rappresentato come utente nel repository di Tableau Server. Come metodo di autenticazione è possibile utilizzare Tableau Server ("autenticazione locale") oppure un processo esterno. Nell’ultimo caso, devi configurare Tableau Server per tecnologie di autenticazione esterne come Kerberos, SSPI, SAML o OpenID. In tutti i casi, sia che l’autenticazione avvenga in locale o che sia esterna, ogni identità utente deve essere rappresentata nel repository di Tableau Server. Il repository gestisce i metadati per le identità utente.

Stai cercando Tableau Server su Linux? Consulta [Autenticazione](https://help.tableau.com/current/server-linux/it-it/security_auth.htm "Apre l’argomento in una nuova scheda del browser").

Sebbene tutte le identità utente siano rappresentate e memorizzate nel repository di Tableau Server, è necessario che tu gestisca gli account utente di Tableau Server in un archivio identità. Sono due le opzioni di archivio identità che si escludono a vicenda: LDAP e locale. Tableau Server supporta directory LDAP arbitrarie, ma è stato ottimizzato per l’implementazione LDAP di Active Directory. In alternativa, se esegui una directory LDAP, puoi utilizzare l’archivio delle identità locali di Tableau Server. Per maggiori informazioni, consulta [Archivio identità](https://help.tableau.com/current/server/it-it/plan_identity_store.htm).

Come illustrato nella tabella seguente, il tipo di archivio identità implementato, in parte, determinerà le opzioni di autenticazione.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Identità&nbsp;</p><p rowspan="2">Archivio</p></th><th colspan="9">Meccanismo di autenticazione</th></tr><tr><td>Di base</td><td>SAML</td><td>Sito SAML</td><td>Kerberos</td><td>(solo Windows)<p>Automatico</p><p>Accesso</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connetti</p></td><td>App connesse</td><td>Affidabile<p>Autenticazione</p></td><td>Reciproco<p>SSL</p></td></tr><tr><td>Locale</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Attivo<p>Directory</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>LDAP</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr></tbody></table>

Le autorizzazioni di accesso e di gestione vengono implementate tramite i ruoli del sito. I ruoli del sito definiscono quali utenti sono amministratori e quali utenti sono consumer e publisher sul server. Per maggiori informazioni sugli amministratori, sui ruoli del sito, sui gruppi, sull’utente Guest e sulle attività amministrative, consulta [Utenti](https://help.tableau.com/current/server/it-it/users.htm) e [Ruoli del sito per utenti](https://help.tableau.com/current/server/it-it/users_site_roles.htm).

**Nota**: nel contesto dell’autenticazione è importante capire che gli utenti non sono autorizzati ad accedere a fonti di dati esterne attraverso Tableau Server in virtù di un account sul server. In altre parole, nella configurazione predefinita, Tableau Server non funge da proxy per le origini dati esterne. Tale accesso richiede un’ulteriore configurazione dell’origine dati su Tableau Server o l’autenticazione all’origine dati quando l’utente si connette da Tableau Desktop.

## Compatibilità con l’autenticazione dei componenti aggiuntivi

Alcuni metodi di autenticazione possono essere usati insieme. La tabella seguente mostra i metodi di autenticazione che possono essere combinati. Le celle contrassegnate con una "X" indicano un insieme di autenticazione compatibile. Le celle vuote indicano insiemi di autenticazione non compatibili.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"></colgroup><tbody><tr><th>&nbsp;</th><td>App connesse</td><td>Autenticazione attendibile</td><td>SAML a livello di server</td><td>Sito SAML</td><td>Kerberos</td><td>(solo Windows)<p>Accesso automatico (Microsoft</p><p>SSPI)</p></td><td>Autenticazione SSL reciproca</td><td>OpenID Connect</td></tr><tr><td>App connesse di Tableau</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Autenticazione attendibile</td><td>&nbsp;</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>SAML a livello di server</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Sito SAML</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Kerberos</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Accesso automatico (Microsoft SSPI)</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Autenticazione SSL reciproca</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Non applicabile</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>OpenID Connect</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Non applicabile</td></tr><tr><td>Token di accesso personale (PAT)</td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td></tr></tbody></table>

**\*** I PAT, in base alla progettazione, non funzionano direttamente con il meccanismo di autenticazione elencato in queste colonne per l’autenticazione con l’API REST. I PAT utilizzano invece le credenziali dell’account utente di Tableau Server per l’autenticazione con l’API REST.

## Compatibilità dell’autenticazione client

### Autenticazione gestita tramite un’interfaccia utente

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Client</p></th><th colspan="9">Meccanismo di autenticazione</th><td>&nbsp;</td></tr><tr><td>Di base</td><td>SAML</td><td>Sito SAML</td><td>Kerberos</td><td>(solo Windows)<p>Automatico</p><p>Accesso</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connetti</p></td><td>App connesse</td><td>Affidabile<p>Autenticazione</p></td><td>Reciproco<p>SSL</p></td><td>Token di accesso personale (PAT)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td><p>Tableau Prep Builder</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Tableau Mobile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p>(solo iOS <b>*</b>)</p></td><td style="text-align: center;">X<p><b>**</b></p></td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Web Browser</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p><b>***</b></p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr></tbody></table>

**\*** Kerberos SSO non è supportato per Android, ma è possibile tornare a nome utente e password. Per maggiori informazioni, consulta [Nota 5: piattaforma Android](https://help.tableau.com/current/server/it-it/kerberos_browser.htm#note5).

**\*\*** SSPI non è compatibile con la versione Workspace ONE dell’app Tableau Mobile.

**\*\*\*** Solo nell’incorporamento di flussi di lavoro.

### Autenticazione gestita a livello di programmazione

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Client</p></th><th colspan="9">Meccanismo di autenticazione</th><td>&nbsp;</td></tr><tr><td>Di base</td><td>SAML</td><td>Sito SAML</td><td>Kerberos</td><td>(solo Windows)<p>Automatico</p><p>Accesso</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Connetti</p></td><td>App connesse</td><td>Affidabile<p>Autenticazione</p></td><td>Reciproco<p>SSL</p></td><td>Token di accesso personale (PAT)</td></tr><tr><td>API REST</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd 2.0</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr></tbody></table>

## Autenticazione locale

Se il server è configurato per l’utilizzo dell’autenticazione locale, Tableau Server autentica gli utenti. Quando gli utenti accedono e immettono le proprie credenziali, tramite Tableau Desktop, tabcmd, API o client Web, Tableau Server verifica le credenziali.

Per abilitare questo scenario, devi innanzitutto creare un’identità per ogni utente. Per creare un’identità, specifica un nome utente e una password. Per accedere o interagire con il contenuto del server, è inoltre necessario assegnare agli utenti un ruolo del sito. Le identità utente possono essere aggiunte a Tableau Server nell’interfaccia utente del server utilizzando i [Comandi tabcmd](https://help.tableau.com/current/server/it-it/tabcmd_cmd.htm) o l’[API REST](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api.htm).

Puoi anche creare gruppi in Tableau Server per gestire e assegnare ruoli a insiemi di utenti di grandi dimensioni (ad esempio, "Marketing").

Quando configuri Tableau Server per l’autenticazione locale, puoi impostare i criteri password e il blocco dell’account in caso di tentativi password non riusciti. Consulta [Autenticazione locale](https://help.tableau.com/current/server/it-it/local_auth.htm).

**Nota:** Tableau con l’autenticazione a più fattori (MFA) è disponibile solo per Tableau Cloud.

## Soluzioni di autenticazione esterne

Tableau Server può essere configurato per lavorare con una serie di soluzioni di autenticazione esterne.

### NTLM e SSPI

Se configuri Tableau Server per utilizzare Active Directory durante l’installazione, NTLM sarà il metodo di autenticazione utente predefinito.

Quando un utente accede a Tableau Server da Tableau Desktop o da un client Web, le credenziali vengono passate tramite Active Directory che le verifica e invia un token di accesso a Tableau Server. Tableau Server gestirà quindi l’accesso degli utenti alle risorse Tableau in base ai ruoli del sito archiviati nel repository.

Se Tableau Server è installato su un computer Windows in Active Directory, puoi abilitare l’accesso automatico. In questo scenario, Tableau Server utilizzerà Microsoft SSPI per accedere automaticamente agli utenti in base al nome utente e alla password di Windows. In questo modo viene creata un’esperienza simile a quella dell’accesso Single Sign-On (SSO).

Non abilitare SSPI se prevedi di configurare Tableau Server per SAML, autenticazione attendibile, un servizio di bilanciamento del carico o per un server proxy. SSPI non è supportato in questi scenari. Vedi [tsm authentication sspi <comandi>](https://help.tableau.com/current/server/it-it/cli_authentication_tsm.htm#TSMSspi).

### Kerberos

Puoi configurare Tableau Server per l’utilizzo di Kerberos per Active Directory. Vedi [Kerberos](https://help.tableau.com/current/server/it-it/kerberos.htm).

### SAML

Puoi configurare Tableau Server per l’autenticazione SAML (Security assertion markup language). Con SAML, un provider di identità esterna (IdP) autentica le credenziali dell’utente e quindi invia un’asserzione di sicurezza a Tableau Server che fornisce informazioni sull’identità dell’utente.

Per maggiori informazioni, consulta [SAML](https://help.tableau.com/current/server/it-it/saml.htm).

### OpenID Connect

OpenID Connect (OIDC) è un protocollo di autenticazione standard che consente agli utenti di accedere a un provider di identità (IdP) come Google. Dopo aver effettuato correttamente l’accesso al tuo IdP, l’accesso a Tableau Server è automatico. Per utilizzare OIDC su Tableau Server, il server deve essere configurato per l’utilizzo dell’archivio identità locale. Gli archivi identità Active Directory o LDAP non sono supportati con OIDC. Per maggiori informazioni, consulta [OpenID Connect](https://help.tableau.com/current/server/it-it/openid_auth.htm).

### Autenticazione SSL reciproca

Con l’autenticazione SSL reciproca puoi offrire agli utenti di Tableau Desktop, Tableau Mobile e di altri client Tableau approvati un’esperienza di accesso diretto e sicuro a Tableau Server. Con l’autenticazione SSL reciproca, quando un client con un certificato SSL valido si connette a Tableau Server, questo conferma l’esistenza del certificato client e autentica l’utente, in base al nome utente nel certificato client. Se il client non dispone di un certificato SSL valido, Tableau Server può rifiutare la connessione. Per maggiori informazioni, consulta [Configurare l’autenticazione SSL reciproca](https://help.tableau.com/current/server/it-it/ssl_config_mutual.htm).

### App connesse

#### Trust diretto

Le app connesse di Tableau consentono un’esperienza di autenticazione semplice e sicura, facilitando una relazione di trust esplicita tra il sito Tableau Server e le applicazioni esterne in cui è incorporato il contenuto di Tableau. L’utilizzo delle app connesse consente anche di definire a livello di programmazione un modo per autorizzare l’accesso all’API REST di Tableau utilizzando token Web JSON (JWT). Per maggiori informazioni, consulta [Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni](https://help.tableau.com/current/server/it-it/connected_apps.htm).

#### Trust EAS o OAuth 2.0

Puoi registrare un server di autorizzazione esterno (EAS) con Tableau Server per stabilire una relazione di trust tra la tua istanza di Tableau Server e un EAS utilizzando il protocollo standard OAuth 2.0. La relazione di trust offre ai tuoi utenti un’esperienza Single Sign-On al contenuto di Tableau incorporato tramite il tuo IdP. Inoltre, la registrazione di un EAS consente di definire a livello di programmazione un modo per autorizzare l’accesso all’API REST di Tableau utilizzando token Web JSON (JWT). Per maggiori informazioni, consulta [Configurare le app connesse con Trust OAuth 2.0](https://help.tableau.com/current/server/it-it/connected_apps_eas.htm).

### Autenticazione attendibile

L’autenticazione attendibile (nota anche come "Ticket attendibili") consente di impostare una relazione di fiducia tra Tableau Server e uno o più server Web. Quando Tableau Server riceve richieste da un server Web attendibile, presuppone che il server Web abbia già gestito qualsiasi tipo di autenticazione necessaria. Tableau Server riceve la richiesta con un token o ticket riscattabile e presenta all’utente una vista personalizzata che tiene conto del ruolo e delle autorizzazioni dell’utente. Per maggiori informazioni, consulta [Autenticazione attendibile](https://help.tableau.com/current/server/it-it/trusted_auth.htm).

### LDAP

Puoi inoltre configurare Tableau Server per l’utilizzo dell’autenticazione utente LDAP. Gli utenti vengono autenticati inviando le loro credenziali a Tableau Server, che tenterà quindi di associarli effettuare il binding all’istanza LDAP utilizzando le credenziali dell’utente. Se il binding ha esito positivo, le credenziali sono valide e Tableau Server concede all’utente una sessione.

Il "binding" è il passaggio di handshake/autenticazione che avviene quando un client tenta di accedere a un server LDAP. Tableau Server esegue questa operazione da solo quando esegue varie query non legate all’autenticazione (come l’importazione di utenti e gruppi).

Puoi configurare il tipo di binding che desideri che Tableau Server utilizzi per verificare le credenziali dell’utente. Tableau Server supporta GSSAPI e il binding semplice. Il binding semplice passa le credenziali direttamente all’istanza LDAP. Ti raccomandiamo di configurare SSL per crittografare la comunicazione di binding. L’autenticazione in questo scenario deve essere fornita dalla soluzione LDAP nativa o con un processo esterno, come SAML.

Per maggiori informazioni sulla pianificazione e la configurazione di LDAP, consulta [Archivio identità](https://help.tableau.com/current/server/it-it/plan_identity_store.htm#plan) e [Informazioni di riferimento sulla configurazione dell’archivio identità esterno](https://help.tableau.com/current/server/it-it/ldap_config.htm).

### SCIM

Il System for Cross-domain Identity Management (SCIM) in Tableau Server è uno standard per automatizzare il provisioning e la gestione di utenti e gruppi da provider di identità (IdP) esterni basati sul cloud. Sebbene SCIM non sia un metodo di autenticazione, effettua il provisioning agli utenti che poi eseguono l'autenticazione utilizzando i metodi configurati per Tableau Server. Per maggiori informazioni, consulta [SCIM](https://help.tableau.com/current/server/it-it/scim_config_online.htm).

## Altri scenari di autenticazione

- API REST: [Accesso e disconnessione (autenticazione)](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_concepts_auth.htm)
    
    **Nota:** l’API REST non supporta l’autenticazione SAML SSO.
- Autenticazione dei dispositivi mobili: [Accesso Single Sign-on per Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_sso.htm)
- Attendibilità del certificato per i client TSM: [Connettere i client TSM](https://help.tableau.com/current/server/it-it/tsm_overview.htm#Connecti)

## Accesso ai dati e autenticazione dell’origine

Puoi configurare Tableau Server per supportare diversi protocolli di autenticazione a diverse origini dati. L’autenticazione della connessione dati può essere indipendente dall’autenticazione di Tableau Server.

Ad esempio, puoi configurare l’autenticazione utente su Tableau Server con autenticazione locale, mentre puoi configurare l’autenticazione OAuth o SAML a specifiche origini dati. Vedi [Autenticazione connessione dati](https://help.tableau.com/current/server/it-it/security_data_connection_auth.htm).

## Altri articoli in questa sezione