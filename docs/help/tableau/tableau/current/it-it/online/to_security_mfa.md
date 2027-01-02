---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ecdc254f56e90ca44d5e457bc5af2649bb51f50972b1275361fce08551d0c9
title: Autenticazione a più fattori e Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/it-it/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71b530786da099e3c43d647eea85c7824949f3bf26a2556279296b0d3bbe49bb
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Autenticazione a più fattori e Tableau Cloud

[Nell’ambito dell’ecosistema Salesforce più ampio](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), richiediamo ai proprietari dei siti di configurare i meccanismi di sicurezza dell’account per loro stessi e per gli utenti. Il modo in cui puoi abilitare la sicurezza dell’account dipende dalle tecnologie disponibili nella tua organizzazione. L’autenticazione MFA è diventata un requisito di Tableau Cloud a partire dal 1° febbraio 2022. L’autenticazione a più fattori è uno strumento efficace per migliorare la sicurezza dell’accesso e proteggere la tua organizzazione e i dati dalle minacce per la sicurezza. Per maggiori informazioni, consulta le [domande frequenti sull’autenticazione a più fattori di Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) nella Guida di Salesforce.

Per soddisfare il requisito per l’autenticazione a più fattori, puoi utilizzare il tuo provider di identità (IdP) Single Sign-On (SSO). Se non lavori direttamente con un provider di identità, puoi abilitare l’autenticazione MFA per Tableau utilizzando la funzionalità Tableau con MFA.

**Importante:** se decidi di utilizzare Tableau con MFA, consulta questo argomento nella sua interezza, in particolare [Recuperare l’accesso al sito dopo essere stati bloccati](#mfa_lockedout).

## Account utente e autenticazione a più fattori

L’autenticazione a più fattori (MFA) è un metodo sicuro di autenticazione dell’account, che richiede agli utenti di dimostrare la propria identità fornendo due o più informazioni (fattori), quando accedono a Tableau Cloud. Il primo fattore sono le informazioni univoche che gli utenti conoscono: i loro nomi utente e le password. Gli altri fattori sono i metodi di verifica che gli utenti hanno a loro disposizione, come un’app di autenticazione, una chiave di sicurezza o l’autenticatore integrato.

Applicando diversi fattori durante l’accesso degli utenti a Tableau Cloud, l’autenticazione a più fattori consente di contrastare minacce comuni come attacchi di phishing e furti di account. L’autenticazione a più fattori è uno strumento efficace per migliorare la sicurezza dell’accesso e proteggere la tua organizzazione e i dati dalle minacce per la sicurezza.

> **Metodo consigliato - SSO con MFA:** se stai attualmente utilizzando l’IdP SSO della tua organizzazione con MFA per migliorare la tua sicurezza, continua a farlo. In caso contrario, per soddisfare il requisito MFA, configura il sito per l’utilizzo di SSO e abilitare MFA con il tuo IdP SSO. Puoi configurare gli utenti del sito per l’autenticazione con Google, Salesforce o un provider SAML.
> 
> **Metodo alternativo - Tableau con MFA**: se non lavori direttamente con un IdP SSO o se utilizzi TableauID, puoi soddisfare il requisito MFA abilitando MFA con l’autenticazione Tableau. Questa funzionalità consente un’ulteriore fase, che prevede l’utilizzo di un metodo di verifica per la corretta autenticazione sul sito.
> 
> Tableau con MFA supporta i seguenti metodi di verifica:
> 
> - App Salesforce Authenticator
> - App di autenticazione TOTP (Time-based One-time Passcode) di terze parti, come Google Authenticator, Microsoft Authenticator e Authy
> - Chiavi di sicurezza che supportano WebAuthn o U2F, come Yubico YubiKey o Google Titan Security Key
> - Autenticatori integrati, inclusi Touch ID, Face ID e Windows Hello
> - Codici di ripristino (solo come backup)
> 
> **Importante:** le chiavi di sicurezza che supportano WebAuthn o U2F e gli autenticatori integrati non possono essere utilizzati durante l’autenticazione a Tableau Cloud da Tableau Desktop, Tableau Prep Builder, Tableau Bridge e Tableau Content Migration Tool. Se è stato registrato uno di questi metodi di verifica, tu e i tuoi utenti potete registrare un metodo di verifica aggiuntivo dalla pagina Impostazioni account in Tableau Cloud.
> 
> Per confrontare i metodi di verifica supportati ed esaminare i requisiti per l’utilizzo, consulta l’argomento [Verification Methods for Multi-Factor Authentication](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) nella Guida di Salesforce.

## Abilitare l’autenticazione a più fattori con Tableau

Se la tua organizzazione non lavora direttamente con un IdP SSO, puoi soddisfare il requisito MFA con l’autenticazione predefinita Tableau con MFA. Per maggiori informazioni, consulta [Informazioni sull’autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/security_auth.htm#mfa_requirement).

Se Tableau non ha ancora aggiornato il tuo sito per richiedere Tableau con MFA, procedi come segue per abilitare MFA. Per una panoramica di questo processo, guarda il video [Multi-Factor Authentication Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) su YouTube.

1. Accedi a Tableau Cloud le credenziali di amministratore del sito e passa alla pagina Utenti.
2. Accanto al primo utente elencato, procedi come segue:
    
    1. Fai clic sul menu Azioni, seleziona Autenticazione, quindi seleziona Tableau con MFA.
        
        ![Finestra di dialogo con opzioni per autenticare gli utenti con o senza autenticazione a più fattori.](/tableau/current/it-it/online/it-it/Img/mfa_option_new_sites.png)
    2. Fai clic su Aggiorna per salvare le modifiche.
3. Ripeti la fase 2 per ogni utente elencato, inclusi gli amministratori del sito.

Dopo che gli utenti hanno effettuato l’accesso a Tableau Cloud con il nome utente e la password di Tableau, viene chiesto loro di scegliere un metodo di verifica supportato. Per maggiori informazioni sul processo utente per la registrazione e la gestione di un metodo di verifica, consulta [Registrarsi per l’autenticazione a più fattori](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_register_user).

Per una panoramica dell’esperienza di accesso MFA per Tableau Bridge, tabcmd 2.0 e l’API REST di Tableau, guarda il video [Multi-Factor Authentication: Post Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) su YouTube.

### Procedure consigliate relative a MFA per gli account amministratore del sito

Quando si abilita Tableau con MFA per gli utenti, è importante attenersi alle seguenti procedure consigliate per gli account amministratore del sito:

- **Registra almeno due metodi di verifica:** per ogni account amministratore del sito, registra almeno due metodi di verifica per ridurre il rischio di restare bloccato fuori dal sito. Ad esempio, dopo aver registrato un metodo di verifica principale, è consigliabile aggiungere l’opzione Codici di ripristino per generare una serie di codici di ripristino come backup.
- **Designa almeno un account amministratore del sito per gestire utenti e MFA:** designa almeno un account a livello di amministratore del sito (Creator amministratore sito o Explorer amministratore sito) che disponga delle autorizzazioni per gestire gli utenti e le impostazioni MFA. Questa ridondanza può aiutare a prevenire ritardi nell’accesso dell’amministratore se un altro amministratore rimane bloccato fuori dal sito.

### Gestire i metodi di verifica

Tu e i tuoi utenti potete gestire i metodi di verifica dalla pagina Impostazioni account. Dopo aver fatto clic sul collegamento Gestisci metodi di verifica MFA, puoi aggiungere o rimuovere ulteriori metodi di verifica, inclusa l’aggiunta di codici di ripristino.

![Una freccia curva indica un elenco di metodi di verifica.](/tableau/current/it-it/online/it-it/Img/mfa_manage_methods.png)

### Informazioni sui codici di ripristino - solo in casi di emergenza

Per ridurre il rischio di uno scenario di blocco, per te e i tuoi utenti è consigliabile aggiungere l’opzione Codici di ripristino come backup dopo la registrazione per MFA. I codici di ripristino, da utilizzare solo in casi di emergenza, ti consentono di accedere a Tableau Cloud se non hai accesso ai normali metodi di verifica MFA. Se aggiungi l’opzione Codici di ripristino, viene generato un elenco di dieci codici monouso che puoi utilizzare per accedere a Tableau Cloud.

**Importante:** 

- Poiché l’elenco dei codici non è accessibile dopo aver aggiunto l’opzione Codici di ripristino, copia e archivia immediatamente questi codici in una posizione sicura e protetta in modo da poterli utilizzare in situazioni di emergenza.
- I codici di ripristino non devono essere utilizzati come metodo di verifica principale ma solo come **backup**. I codici di ripristino dovrebbero essere utilizzati solo in situazioni di emergenza, quando non hai accesso ai normali metodi di verifica MFA.

### Recuperare l’accesso al sito dopo essere stati bloccati

**Importante:** per te e i tuoi utenti è consigliabile registrare l’opzione Codici di ripristino per evitare di restare bloccati fuori dal sito. I codici di ripristino devono essere utilizzati solo in casi di emergenza.

Se perdi tutti i normali metodi di verifica, devi reimpostare i metodi di verifica MFA per recuperare l’accesso al sito. Il processo per la reimpostazione dei metodi di verifica MFA dipende dal tuo ruolo e dalla tua appartenenza a uno o più siti. Esamina la tabella seguente per determinare le fasi successive.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Il tuo ruolo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utente di destinazione</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Appartenenza al sito di destinazione</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Impossibile reimpostare MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo o fasi successive</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Amministratore del sito</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Amministratore del sito o utente del sito</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Singolo sito</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sì</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reimposta i metodi di verifica dalla pagina <span class="uicontrol">Utenti</span>. Per maggiori informazioni, consulta <a href="#reset_verifiers" class="xref">Reimpostare i metodi di verifica</a> di seguito.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Più siti, stesso tenant</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gli amministratori del sito non possono reimpostare i metodi di verifica MFA per gli utenti multi-sito. Solo gli amministratori cloud di TCM possono reimpostare i metodi di verifica per gli utenti multi-sito. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm#reset_mfa" class="xref">Reimpostare i metodi di verifica</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Più siti, tenant diversi</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per motivi di sicurezza, gli amministratori del sito o gli amministratori cloud TCM non possono reimpostare i metodi di verifica per gli utenti su più tenant. Per maggiori informazioni, consulta <a href="#reset_verifiers_multi_tenant" class="xref">Informazioni sulla reimpostazione dei metodi di verifica per gli utenti in più tenant</a> di seguito.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Solo amministratore del sito sul sito</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Te stesso</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Singolo sito</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contatta il responsabile del tuo account Tableau. Per maggiori informazioni, consulta <a href="#reset_verifiers_only_admin" class="xref">Recuperare l’accesso al sito come unico amministratore del sito</a> di seguito.</td></tr></tbody></table>

#### Reimpostare i metodi di verifica

Per abilitare l’accesso al sito, reimposta i metodi di verifica MFA con Tableau dalla pagina Utenti in Tableau Cloud.

**Importante:** per motivi di sicurezza, un amministratore del sito può reimpostare solo i metodi di verifica di un utente che appartiene a un singolo sito. Tuttavia, se sei anche un amministratore cloud, puoi utilizzare Tableau Cloud Manager (TCM) [per reimpostare i metodi di verifica](https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm#reset_mfa) di utenti su più siti. Se non soddisfi uno di questi requisiti, contatta l’assistenza di Tableau per segnalare un caso di assistenza per reimpostare i metodi di verifica di un utente. Per maggiori informazioni, consulta l’articolo su [come creare un caso nella Guida di Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1) nella Knowledge Base.

1. Accedi a Tableau Cloud come amministratore del sito.
2. Passa alla pagina Utenti e seleziona l’utente che deve recuperare l’accesso al sito.
3. Fai clic sul menu Azioni e seleziona Reimposta verifiche MFA.
4. Nella pagina del profilo dell’utente fai clic sulla scheda Impostazioni, quindi sul pulsante Reimposta verifiche MFA.  
    **Nota:** per visualizzare il pulsante Reimposta verificatori MFA, il metodo di autenticazione dell’utente deve essere impostato su Tableau con MFA.
5. Dopo che i metodi di verifica MFA sono stati reimpostati, contatta l’utente e chiedigli di seguire la procedura descritta in [Registrarsi per l’autenticazione a più fattori](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_register_user) per registrarsi nuovamente per l’autenticazione MFA.

**Nota:** per reimpostare i metodi di verifica per gli utenti su più siti o per gli utenti di Tableau Cloud Manager (TCM), consulta [Reimpostare i metodi di verifica](https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm#reset_mfa) per gli amministratori cloud.

#### Recuperare l’accesso al sito come unico amministratore del sito

Se sei l’unico amministratore del sito e perdi tutti i normali metodi di verifica MFA con Tableau, devi contattare il responsabile del tuo account Tableau.

Per recuperare l’accesso a Tableau Cloud, Tableau deve confermare manualmente la tua identità e quindi reimpostare i metodi di verifica. Per garantire un processo di ripristino dell’account senza problemi, tieni presente quanto segue:

- Tableau potrebbe utilizzare le informazioni del tuo profilo TableauID (su [Tableau.com](http://tableau.com/it-it/)) per confermare la tua identità. Pertanto, è importante mantenere aggiornate le informazioni del tuo profilo, come il numero di telefono. Per maggiori informazioni sulla modifica del tuo profilo TableauID, consulta l’articolo su come [modificare nome, titolo o indirizzo e-mail nella community di Tableau](https://community.tableau.com/s/changing-contact-information) sul sito della community di Tableau.
- Se usufruisci dell’assistenza Premium e hai bisogno di assistenza durante il fine settimana, puoi inviare un caso all’assistenza di Tableau. Per maggiori informazioni, consulta l’articolo della Knowledge Base su come [inviare un caso dal modulo Web](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=it-it).

Per maggiori informazioni, consulta l’articolo della Knowledge Base su come [reimpostare l’app di autenticazione in Tableau Cloud per l’ID di Tableau con l’autenticazione a più fattori](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=it-it).

#### Informazioni sulla reimpostazione dei metodi di verifica per gli utenti in più tenant

Come procedura consigliata per la sicurezza, devi contattare l’assistenza di Tableau per reimpostare i metodi di verifica MFA con Tableau per gli utenti che appartengono a siti di tenant diversi.

Per contattare l’assistenza di Tableau, segui la procedura descritta nell’articolo della Knowledge Base su [come creare un caso nella Guida di Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).