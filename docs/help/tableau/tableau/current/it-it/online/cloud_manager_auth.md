---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f13796761d687b0eb0db4cef010a3427875e5b7f7bb180f398292b31f00bc40
title: Autenticazione di Tableau Cloud Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d816b44fbf199dbd2c5ef1c5b9e574a86d0b04881efab874b9abc77de41d0f25
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Passa al contenuto principale](#main-content)

# Autenticazione di Tableau Cloud Manager

L’autenticazione fa riferimento alle opzioni tramite cui gli amministratori cloud TCM possono accedere a Tableau Cloud Manager (TCM) e alle modalità con cui vi accedono dopo il primo accesso. L’autenticazione consente di verificare l’identità di un utente.

TCM supporta più tipi di autenticazione, che puoi configurare nella pagina **Impostazioni**. Le fasi di configurazione descritte in questo argomento sono limitati a TCM, mentre gli amministratori del sito configurano l’autenticazione del sito separatamente.

## Tipi di autenticazione supportati

Tableau Cloud Manager (TCM) supporta i seguenti tipi di autenticazione:

- **SSO:** se abiliti l’autenticazione esterna in TCM, puoi selezionare quali utenti devono accedere utilizzando credenziali esterne e quali devono utilizzare le credenziali di Tableau. Puoi consentire l’utilizzo di Tableau con MFA e un provider esterno in TCM, ma ogni utente deve essere impostato per l’utilizzo di uno o più tipi. Puoi configurare le opzioni di autenticazione utente nella pagina Utenti. Per ulteriori informazioni, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).
    
    - **Google:** se l’organizzazione utilizza applicazioni Google, puoi abilitare TCM per l’utilizzo degli account Google per l’accesso Single Sign-On (SSO) con MFA tramite OpenID Connect (OIDC). Quando abiliti l’autenticazione Google, gli utenti vengono indirizzati alla pagina di accesso Google per immettere le proprie credenziali, memorizzate con Google.
    - **OpenID Connect (OIDC):** puoi abilitare Single Sign-On tramite OIDC generico. A tale scopo, utilizza un provider di identità (IdP) di terze parti con l’autenticazione a più fattori e configura il sito per stabilire una relazione di trust con l’IdP. Quando abiliti OIDC, gli utenti vengono indirizzati alla pagina di accesso di IdP, dove immettono le proprie credenziali SSO già archiviate con l’IdP. **Nota:** l’abilitazione dell’autenticazione OIDC per TCM richiede una configurazione separata e l’integrazione dell’app da Tableau Cloud.
    - **Salesforce:** se l’organizzazione utilizza Salesforce, puoi abilitare TCM per l’utilizzo degli account Salesforce per l’accesso Single Sign-On (SSO) con MFA tramite OpenID Connect (OIDC). Quando abiliti l’autenticazione Salesforce, gli utenti vengono indirizzati alla pagina di accesso Salesforce per immettere le proprie credenziali, memorizzate e gestite in Salesforce.
    - **Security Assertion Markup Language (SAML):** è infine possibile utilizzare Single Sign-On tramite SAML. A tale scopo, utilizza un provider di identità (IdP) di terze parti con l’autenticazione a più fattori e configura il sito per stabilire una relazione di trust con l’IdP. Quando abiliti SAML, gli utenti vengono indirizzati alla pagina di accesso di IdP, dove immettono le proprie credenziali SSO già archiviate con l’IdP. **Nota:** l’abilitazione dell’autenticazione SAML per TCM richiede una configurazione separata e l’integrazione dell’app da Tableau Cloud.
- **Tableau con MFA:** il tipo di autenticazione integrato e predefinito. Richiede agli utenti di fornire il loro TableauID (nome utente e password archiviati con TCM) e un metodo di verifica MFA, come un’app di autenticazione o una chiave di sicurezza, per confermare l’identità di un utente. Per maggiori informazioni sui metodi MFA supportati, consulta [Autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Importante:** in aggiunta ai requisiti di autenticazione descritti in precedenza, è consigliabile dedicare un account di amministratore del cloud configurato per l’autenticazione **Tableau con MFA**. In caso di problemi, un account dedicato **Tableau con MFA** ti assicura di avere sempre accesso a TCM.

## Requisiti di autenticazione

Indipendentemente dal tipo di autenticazione configurato, l'autenticazione a più fattori (MFA) è il metodo di autenticazione predefinito e obbligatorio quando si accede a TCM. L'autenticazione a più fattori garantisce che gli utenti forniscano un metodo di verifica aggiuntivo oltre alle credenziali primarie, migliorando in modo significativo la sicurezza di accesso e proteggendo i dati dell'organizzazione.

### Implementazione della MFA

L’autenticazione a più fattori (MFA) è un processo di accesso in più fasi che richiede agli utenti di fornire più di una semplice password per accedere ai propri account. MFA può essere implementato in due modi:

- **Single Sign-On (SSO) e MFA (metodo consigliato).** Per soddisfare il requisito relativo a MFA, abilita MFA con il provider di identità (IdP) Google, OIDC, Salesforce o SAML.
- **Tableau con MFA (metodo alternativo).** Se non utilizzi direttamente un IdP SSO, puoi invece abilitare una combinazione di 1) Tableau con credenziali MFA, che vengono archiviate in Tableau, e 2) un metodo di verifica aggiuntivo prima che gli amministratori cloud accedano a TCM È inoltre consigliabile che gli utenti impostino codici di ripristino come metodo di verifica di backup solo per i casi di emergenza. Per maggiori informazioni, consulta [Autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/to_security_mfa.htm).

### Fase 1: configurare l'autenticazione per Tableau Cloud Manager

Per configurare l'autenticazione in Tableau Cloud Manager (TCM), procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Impostazioni.
3. In Tipi di autenticazione, seleziona Abilita un metodo di autenticazione aggiuntivo.
4. Dal menu a discesa, seleziona il tipo di autenticazione preferito.
    
    ![](/tableau/current/it-it/online/it-it/Img/tcm_auth_type.png)
5. Fai clic su Salva modifiche.

### Fase 2: assegnare l'autenticazione agli amministratori cloud

Dopo aver configurato l'autenticazione TCM, è possibile assegnare il metodo di autenticazione agli amministratori cloud nella pagina Utenti. Per ulteriori informazioni sulla modifica di altri dettagli utente, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).

Per assegnare l'autenticazione, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Utenti e seleziona gli utenti da modificare.
    
    **Nota:** puoi selezionare fino a 50 utenti alla volta. Per modificare più di 50 utenti, importa un file CSV contenente le modifiche desiderate. Per ulteriori informazioni sulla modifica degli utenti in blocco, consulta [Importare utenti in blocco](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm#bulk-import-users).
3. Seleziona Azioni > Appartenenza al sito.
4. Seleziona un metodo di autenticazione dal menu a discesa Autenticazione per Tableau Cloud Manager.
    
    ![](/tableau/current/it-it/online/it-it/Img/tcm_auth_admin.png)
    
    **Nota:** se per l’autenticazione TCM è stato configurato un tipo di autenticazione diverso da Tableau con MFA, TCM utilizzerà per impostazione predefinita il tipo di autenticazione non predefinito quando aggiunge un nuovo amministratore di Tableau Cloud. Questa impostazione può essere modificata in qualsiasi momento dal menu a discesa Autenticazione per Tableau Cloud Manager nella finestra di dialogo Appartenenza al sito illustrata in precedenza.
5. Fai clic su Salva.

## Gestire Tableau con MFA

In qualità di amministratore cloud TCM, puoi gestire Tableau con i metodi di verifica MFA in TCM e reimpostare Tableau con i metodi di verifica MFA per altri amministratori cloud e utenti su siti in tutto il tenant.

### Gestire i metodi di verifica

Puoi gestire i metodi di verifica di Tableau con MFA dalla pagina Impostazioni account. Dopo aver fatto clic sul collegamento Gestisci metodi di verifica MFA, puoi aggiungere o rimuovere ulteriori metodi di verifica, inclusa l’aggiunta di codici di ripristino.

**Importante:** è consigliabile registrare l’opzione Codici di ripristino per evitare di restare bloccati fuori dal tenant. I codici di ripristino devono essere utilizzati solo in casi di emergenza.

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Nell’angolo in alto a destra nella pagina, fai clic sul profilo e seleziona Impostazioni account.
3. In Account fai clic su Gestisci metodi di verifica MFA.

![Una freccia curva indica un elenco di metodi di verifica.](/tableau/current/it-it/online/it-it/Img/mfa_manage_methods_tcm.png)

### Reimpostare i metodi di verifica

In qualità di amministratore cloud, sei responsabile degli utenti nei siti del tenant. Nell’ambito delle funzionalità di gestione, puoi reimpostare i metodi di verifica MFA per altri amministratori cloud, amministratori del sito e utenti del sito nel tenant.

Se un utente è bloccato fuori dal tenant o dal sito, reimposta il suo Tableau con metodi di verifica MFA per abilitare nuovamente l’accesso al sito o al tenant. Esamina la tabella seguente per determinare le fasi successive.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Il tuo ruolo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utente di destinazione</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Appartenenza di destinazione</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Impossibile reimpostare MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo o fasi successive</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Amministratore cloud TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Amministratore cloud TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stesso tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sì</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reimposta i metodi di verifica dalla pagina <span class="uicontrol">Utenti</span> di TCM. Per maggiori informazioni, consulta <a href="#reset-mfa-users" class="xref">Reimpostare i metodi di verifica per gli utenti del tenant</a> di seguito.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tenant diversi</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per motivi di sicurezza, gli amministratori cloud non possono reimpostare i metodi di verifica per gli utenti multi-tenant. Per maggiori informazioni, consulta <a href="#reset-mfa-multi-tenant-users" class="xref">Informazioni sulla reimpostazione dei metodi di verifica per gli utenti in più tenant</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Amministratore del sito o utente del sito</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Siti singoli o multipli, stesso tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sì</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Reimposta i metodi di verifica dalla pagina <span class="uicontrol">Utenti</span> di TCM. Per maggiori informazioni, consulta <a href="#reset-mfa-users" class="xref">Reimpostare i metodi di verifica per gli utenti del tenant</a> di seguito.</p><p><b>Nota:</b> se si reimposta il metodo di verifica per un utente a livello di sito che è anche un amministratore cloud, questo processo reimposta i metodi di verifica di Tableau con MFA per i siti a cui appartiene e per TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Più siti, tenant diversi</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per motivi di sicurezza, gli amministratori cloud non possono reimpostare i metodi di verifica per gli utenti multi-tenant. Per maggiori informazioni, consulta <a href="#reset-mfa-multi-tenant-users" class="xref">Informazioni sulla reimpostazione dei metodi di verifica per gli utenti in più tenant</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Solo amministratore cloud TCM nel tenant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Te stesso</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Singolo tenant</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contatta l’assistenza di Tableau. Per contattare l’assistenza di Tableau, segui la procedura descritta nell’articolo della Knowledge Base su <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">come creare un caso nella Guida di Salesforce</a>.</td></tr></tbody></table>

#### Reimpostare i metodi di verifica per gli utenti del tenant

Puoi reimpostare Tableau con MFA con i metodi di verifica di Tableau nella pagina Utenti in TCM per consentire ad amministratori cloud, amministratori del sito o a utenti di recuperare l’accesso a TCM e ai siti del tenant.

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Vai alla pagina Utenti e passa all’utente che deve recuperare l’accesso a TCM o ai siti.
3. Nel menu Azioni seleziona Reimposta verifiche MFA.
4. Nella finestra di dialogo Reimposta verifiche MFA fai clic sul pulsante Reimposta verifiche MFA.
    
    **Note:**
    
    - Promemoria: l’opzione per reimpostare i metodi di verifica è disponibile solo quando si verifica _una_ delle seguenti condizioni:
        
        - L’utente appartiene a uno o più siti nello stesso tenant TCM.
        - L’amministratore cloud appartiene a un solo tenant TCM.
    - Se si reimposta il metodo di verifica per un utente a livello di sito che è anche un amministratore cloud, questo processo reimposta i metodi di verifica di Tableau con MFA per i siti a cui appartiene e per TCM.

#### Informazioni sulla reimpostazione dei metodi di verifica per gli utenti in più tenant

Come procedura consigliata per la sicurezza, devi contattare l’assistenza di Tableau per reimpostare i metodi di verifica MFA con Tableau per gli amministratori cloud che appartengono a più tenant o per gli utenti che appartengono a siti di tenant diversi.

Per contattare l’assistenza di Tableau, segui la procedura descritta nell’articolo della Knowledge Base su [come creare un caso nella Guida di Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Configurare l'autenticazione per i siti Tableau Cloud

L’autenticazione del sito è configurabile solo dagli amministratori del sito direttamente a livello di sito. Se sei un amministratore cloud, devi disporre anche dei privilegi di amministratore del sito per modificare le impostazioni di autenticazione.

Per modificare l'autenticazione del sito, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Siti.
3. Fai clic sull'icona dei puntini di sospensione (**...**) accanto al sito che desideri rimuovere.
4. Dal menu Azioni, seleziona Tipo di autenticazione per reindirizzare alle impostazioni di autenticazione del sito. Per maggiori informazioni sulla configurazione dell’autenticazione del sito come amministratore del sito, consulta [Autenticazione](https://help.tableau.com/current/online/it-it/security_auth.htm).

Se non sei un amministratore del sito, verrà visualizzata una finestra di dialogo con le istruzioni su come assegnare il ruolo necessario. È necessario essere un amministratore del sito con il ruolo Explorer amministratore sito o Creator amministratore sito per procedere con la configurazione dell’autenticazione del sito.

![](/tableau/current/it-it/online/it-it/Img/tcm_auth_site_permission.png)

### Assegnare l'autenticazione utente per gli utenti del sito

In qualità di amministratore cloud, non puoi configurare direttamente le impostazioni di autenticazione del sito. Tuttavia, se nel sito sono impostati più metodi di autenticazione, puoi modificare l'autenticazione di un utente su un sito nella pagina Utenti di Tableau Cloud Manager. Per ulteriori informazioni, consulta [Gestire l’appartenenza ai siti degli utenti](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm#manage-site-membership).