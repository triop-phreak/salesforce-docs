---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a57f0495ff9c964455c023d30f5c7302e53fd4eac8ff54a762bde59405a2d3cc
title: SCIM
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/it-it/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1ace16b7dd3ba668cfe2a0206db8de04e1b8a12e11ad27274479c8b0df899f0
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# SCIM

System for Cross-domain Identity Management (SCIM) è un protocollo che standardizza l'automazione del provisioning di utenti e gruppi per applicazioni basate su cloud come Tableau Cloud. Tableau Cloud supporta SCIM, consentendo ai provider di identità (IdP) di gestire centralmente le identità degli utenti, semplificando al contempo il processo di gestione dell'appartenenza a utenti e gruppi in Tableau Cloud. L'IdP utilizza SCIM per garantire che l'accesso sia concesso e revocato in modo tempestivo e che Tableau Cloud sia sincronizzato con le assegnazioni di provisioning nell'IdP. Questo tipo di integrazione migliora la sicurezza e riduce il lavoro manuale per gli amministratori del sito in Tableau Cloud.

![Illustrazione intuitiva del provider di identità che collega a SCIM e Tableau Cloud.](/tableau/current/it-it/online/it-it/Img/scim_provisioning.jpg)

Nel diagramma in alto, l’IdP _esegue il push_ degli aggiornamenti a Tableau Cloud e controlla la frequenza con cui gli endpoint SCIM di Tableau Cloud vengono chiamati per garantire che utenti e gruppi vengano rispecchiati in modo appropriato.

## Configurazione specifica per IdP

I passaggi seguenti descritti in questo argomento forniscono informazioni generali che puoi utilizzare con la documentazione del tuo IdP per configurare SCIM per il tuo sito Tableau Cloud. Puoi ottenere i passaggi per la configurazione specifica per l’IdP per i seguenti IdP supportati:

- [Configurare SCIM con Microsoft Entra ID](https://help.tableau.com/current/online/it-it/scim_config_azure_ad.htm)
- [Configurare SCIM con Okta](https://help.tableau.com/current/online/it-it/scim_config_okta.htm)
- [Configurare SCIM con OneLogin](https://help.tableau.com/current/online/it-it/scim_config_onelogin.htm)
- [Configurare SCIM con PingFederate](https://help.tableau.com/current/online/it-it/scim_config_pingfederate.htm)

## Panoramica su come abilitare il supporto SCIM

Per abilitare l’integrazione SCIM in Tableau Cloud e il tuo IdP, procedi come segue. Per completare questo processo, avrai bisogno anche della documentazione fornita dal tuo IdP. Cerca gli argomenti inerenti alla configurazione o abilitazione di un provider di servizi per il provisioning di SCIM.

**Note:**

- Dopo aver abilitato SCIM, gli utenti e i loro attributi devono essere gestiti tramite l’IdP. Le modifiche apportate direttamente all’interno di Tableau Cloud possono causare comportamenti imprevisti e valori sovrascritti.
- A partire da gennaio 2025 (Tableau 2024.3):
    
    - È possibile scegliere la configurazione di autenticazione SAML da associare a SCIM. Tuttavia, solo una configurazione di autenticazione SAML può supportare SCIM su un sito.
    - La funzionalità SCIM non è più riservata all’amministratore del sito. In altre parole, tutti gli amministratori del sito possono configurare e modificare SCIM.
- A partire da giugno 2025 (Tableau 2025.2):
    
    - Puoi configurare una o più configurazioni SCIM in un sito.
    - Puoi ignorare il token SCIM generato da Tableau e utilizzare invece un token JWT generato esternamente (utilizzando un'app connessa a Tableau) per supportare le richieste SCIM in Tableau Cloud.
- A partire da dicembre 2025, puoi automatizzare il provisioning di utenti e gruppi utilizzando l’[API SCIM di Tableau](https://help.tableau.com/current/api/scim-api/it-it/index.html).
- A partire da febbraio 2026 (Tableau 2026.1), puoi scegliere OIDC e l’autenticazione Google da associare a SCIM.
- A partire da giugno 2026 (Tableau 2026.2), i [domini personalizzati](https://help.tableau.com/current/online/it-it/custom_domain.htm) sono supportati con l’integrazione SCIM.

### Fase 1. Completare le operazioni preliminari

Prima di abilitare l’integrazione SCIM con il sito Tableau Cloud, è necessario che tu soddisfi i seguenti requisiti:

- Disporre dell’accesso in qualità di amministratore del sito per il sito Tableau Cloud.
- Capacità di modificare le impostazioni dell’IdP per Tableau Cloud.
- Il sito è già configurato per supportare SAML, OIDC o l’accesso Single Sign-On (SSO) di Google. Se non l’hai fatto, consulta [Attivare l’autenticazione SAML su un sito o su Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/saml_config_site.htm) o [Configurare Tableau Cloud o TCM per OpenID Connect](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm), quindi segui la documentazione del tuo IdP per aggiungere Tableau Cloud come applicazione.
- Facoltativamente, se utilizzi la generazione e la gestione di token esterni, hai a disposizione quanto segue:
    
    1. Creazione e abilitazione di un’app connessa di Tableau. Se non l’hai fatto, consulta [Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni](https://help.tableau.com/current/online/it-it/connected_apps.htm).
    2. Un token JWT valido contenente i seguenti ambiti: `tableau:users:*` e `tableau:groups:*`.

### Fase 2. Abilitare il supporto di SCIM

#### In Tableau Cloud, utilizzando un token generato da Tableau

1. Accedi al tuo sito Tableau Cloud in qualità di amministratore e seleziona Impostazioni > Autenticazione.
2. Esegui queste operazioni:
    
    1. Nella pagina Autenticazione, in System for Cross-domain Identity Management (SCIM), fai clic sul pulsante **Nuova configurazione**.
    2. Nella finestra di dialogo Nuova configurazione SCIM, procedi come segue:
        
        1. Immetti un nome per la configurazione SCIM.
        2. Copia l’URL di base da utilizzare nelle impostazioni SCIM del tuo IdP.
        3. Nel menu a discesa Autenticazione, seleziona la configurazione di autenticazione da associare a SCIM.
        4. Fai clic su **Salva**.
            
            **Nota:** questa operazione popola la sezione Token SCIM.
            
            ![Una nuova configurazione SCIM](/tableau/current/it-it/online/it-it/Img/scim_config_new.png)
    3. In Token SCIM, procedi come segue:
        
        1. Fai clic sul pulsante Nuovo segreto.
        2. Nella finestra di dialogo Nuovo segreto, fai di nuovo clic sul pulsante Nuovo segreto. Verrà visualizzato un segreto appena generato.
            
            ![](/tableau/current/it-it/online/it-it/Img/scim_config_newsecret_newsecret.png)
        3. Copia il segreto e conservalo in un luogo sicuro.
            
            **Importante:**
            
            - Se chiudi la configurazione SCIM prima di aggiungere il segreto alle impostazioni SCIM dell’IdP, puoi modificare la configurazione SCIM, ma dovrai generare un nuovo segreto facendo di nuovo clic su Nuovo segreto.
            - Il segreto è legato all’utente amministratore del sito Tableau che ha creato la configurazione SCIM. Se il ruolo sul sito di quell’utente cambia o se l’utente non è più membro del sito, il segreto non è più valido. In questo caso, un altro amministratore del sito può generare un nuovo segreto per la configurazione SCIM esistente e aggiungerlo alle impostazioni SCIM dell’IdP oppure creare una nuova configurazione SCIM assicurandosi che l’URL di base e il segreto vengano aggiunti alle impostazioni SCIM dell’IdP.
            
            ![](/tableau/current/it-it/online/it-it/Img/scim_config_secret.png)
        4. Fai clic su **Chiudi**.
3. Vai alle impostazioni SCIM del tuo IdP e incolla l'URL di base e il token SCIM Tableau Cloud nei campi appropriati.

#### In Tableau Cloud, utilizzando un token esterno

1. Accedi al tuo sito Tableau Cloud in qualità di amministratore e seleziona Impostazioni > Autenticazione.
2. Esegui queste operazioni:
    
    1. In System for Cross-domain Identity Management (SCIM) fai clic sul pulsante Nuova configurazione.
    2. Nella finestra di dialogo Nuova configurazione SCIM, procedi come segue:
        
        1. Immetti un nome per la configurazione SCIM.
        2. Copia l’URL di base da utilizzare nelle impostazioni SCIM del tuo IdP.
        3. Nel menu a discesa Autenticazione, seleziona la configurazione di autenticazione da associare a SCIM.
        4. Fai clic su Salva.
            
            **Nota:** in questo modo viene popolata la sezione del token SCIM, che puoi ignorare senza problemi.
        5. Al termine, fai clic su Chiudi.
3. Vai alle impostazioni SCIM del tuo IdP e incolla l'URL di base Tableau Cloud nel campo appropriato.

#### Nell'IdP

Dopo aver soddisfatto i prerequisiti e aver abilitato SCIM in Tableau Cloud, segui i passaggi nella documentazione dell'IdP per abilitare il supporto SCIM con il tuo provider di identità (IdP). Per alcune indicazioni generali per IdP specifici, consulta [Configurazione specifica per IdP](#idp_specific).

### Fase 3. Eseguire il provisioning di utenti e gruppi

Segui la documentazione del tuo IdP per eseguire il provisioning di utenti e gruppi dopo aver abilitato il supporto SCIM. Per alcune indicazioni generali per IdP specifici, consulta [Configurazione specifica per IdP](#idp_specific).

Puoi anche automatizzare il provisioning di utenti e gruppi utilizzando l’[API SCIM di Tableau](https://help.tableau.com/current/api/scim-api/it-it/index.html).

#### Attributi utente supportati

Quando esegui il provisioning di utenti e gruppi tramite SCIM, Tableau Cloud tiene conto di un insieme di attributi inviati dall’IdP.Gli altri attributi inviati dall’IdP vengono ignorati e non vengono archiviati o aggiornati in Tableau.

| Azione SCIM | Attributi supportati da Tableau |
| --- | --- |
| Crea utente | `userName`, `siteRoles` |
| Aggiorna utente | `siteRoles`, `active` (true oppure false) |
| Crea gruppo | `displayName` |
| Aggiorna gruppo | `displayName`, `members`, `minimumSiteRole` |

**Note:** 

- In Tableau Cloud, l’attributo `userName` corrisponde all’indirizzo e-mail.Tuttavia, l’attributo `emails` non è supportato e pertanto viene ignorato.
- Se `siteRoles` non è incluso, l’utente verrà creato con il ruolo sul sito _Viewer_ in Tableau.

## Sostituire un token SCIM generato da Tableau

Quando è necessario sostituire il token SCIM generato da Tableau, procedi come segue per generare un nuovo segreto per la configurazione SCIM esistente.

**Nota:** per generare un nuovo token per una configurazione SCIM esistente, devi essere l'amministratore del sito che ha creato la configurazione SCIM.

1. In Tableau Cloud, vai su Impostazioni > Autenticazione.
2. In System for Cross-domain Identity Management (SCIM), accanto alla configurazione SCIM, seleziona **Azioni** > **Modifica configurazione**.
3. In Token SCIM, procedi come segue:
    
    1. Fai clic sul pulsante Nuovo segreto.
    2. Nella finestra di dialogo Nuovo segreto, fai di nuovo clic sul pulsante Nuovo segreto. Verrà visualizzato un segreto appena generato.
    3. Copia il segreto e conservalo in un luogo sicuro.
        
        **Importante:**
        
        - Se chiudi la configurazione SCIM prima di aggiungere il segreto alle impostazioni SCIM dell’IdP, puoi modificare la configurazione SCIM, ma dovrai generare un nuovo segreto facendo di nuovo clic su Nuovo segreto.
        - Il segreto è legato all’utente amministratore del sito Tableau che ha creato la configurazione SCIM. Se il ruolo sul sito di quell’utente cambia o se l’utente non è più membro del sito, il segreto non è più valido. In questo caso, un altro amministratore del sito può generare un nuovo segreto per la configurazione SCIM esistente e aggiungerlo alle impostazioni SCIM dell’IdP oppure creare una nuova configurazione SCIM assicurandosi che l’URL di base e il segreto vengano aggiunti alle impostazioni SCIM dell’IdP.

## Altri articoli in questa sezione