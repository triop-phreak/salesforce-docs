---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b13be2cc638a9f27829e6646d7445cbf65ec2618c1a6540ace17edd72a9c4c0
title: Configurare SCIM con Okta
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/scim_config_okta.md
canonical_url: https://help.tableau.com/current/online/it-it/scim_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09646724487c0ce1263f3fe883f107135f58a8718f0ed0731c56a10b61186814
description: Configure SCIM user and group provisioning with Okta.
---
[Passa al contenuto principale](#main-content)

# Configurare SCIM con Okta

Puoi configurare la gestione degli utenti tramite Okta, eseguire il provisioning dei gruppi e assegnare i ruoli del sito di Tableau Cloud. Se non hai ancora familiarità con i ruoli del sito Tableau e le capacità che ciascuno di essi consente, vedi [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).

Note:

- Questi passaggi riflettono un’applicazione di terze parti e sono soggette a modifiche a nostra insaputa. Se i passaggi qui descritti non corrispondono alle schermate che vedi nel tuo account IdP, usa l’argomento generale [SCIM](https://help.tableau.com/current/online/it-it/scim_config_online.htm), insieme alla documentazione dell’IdP.
- Le fasi di configurazione nell’IdP potrebbero seguire un ordine diverso rispetto a quello indicato in Tableau.

## Fase 1. Completare le operazioni preliminari

La funzionalità SCIM richiede di configurare il sito in modo da supportare SAML, OIDC o l’accesso Single Sign-On (SSO) di Google.

1. Se utilizzi l’autenticazione SAML, completa le sezioni seguenti nell’articolo [Configurare SAML con Okta](https://help.tableau.com/current/online/it-it/saml_config_okta.htm):
    
    - [Fase 1. Inizio](https://help.tableau.com/current/online/it-it/saml_config_okta.htm#enable-saml-online-site)
    - [Fase 3. Configurare l’”applicazione Tableau Cloud“ nel tuo IdP](https://help.tableau.com/current/online/it-it/saml_config_okta.htm#add_cloud_to_okta)
2. Se utilizzi l’autenticazione OIDC, completa [Configurare Tableau Cloud o TCM per OpenID Connect](https://help.tableau.com/current/online/it-it/openid_auth_server_config.htm).
3. Dopo aver eseguito le operazioni descritte in queste due sezioni, puoi accedere sia alla console di amministrazione di Okta che a Tableau Cloud, con le seguenti pagine visualizzate:
    
    - In Tableau Cloud, la pagina Impostazioni > Autenticazione.
    - Nella console di amministrazione di Okta, Applicazioni > Applicazioni > Tableau Cloud > Provisioning.

## Fase 2. Abilitare il supporto di SCIM

Per abilitare il supporto di SCIM con Okta, procedi come segue. Consulta anche la sezione [Note per il supporto di SCIM con Okta](#okta-support-notes) di seguito.

### In Tableau Cloud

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

### In Okta

1. Nella console di amministrazione di Okta procedi come segue:
    
    1. Dal riquadro di sinistra seleziona Applicazione > Applicazione, fai clic sull’app Tableau Cloud, quindi fai clic sulla scheda Provisioning.
    2. Fai clic sul pulsante Abilita integrazione API.
    3. Seleziona la casella di controllo Abilita integrazione API, quindi fai clic su Salva.
    4. Esegui queste operazioni:
        
        1. Per il Token di API, incolla il token segreto SCIM Tableau Cloud copiato nella fase precedente.
        2. Per URL di base, copia e incolla l’URL di base mostrata nelle Tableau Cloud impostazioni SCIM.
2. Fai clic sul pulsante Testa credenziali API per verificare che la configurazione sia stata eseguita correttamente. Se la configurazione è stata eseguita senza errori, verrà visualizzato il messaggio “Tableau Cloud è stato verificato correttamente”.
3. Al termine, fai clic su Salva.

## Fase 3. Assegnare gruppi all’app Tableau Cloud

Per il provisioning degli utenti in Tableau, ti consigliamo di organizzarli in gruppi per facilitarne la gestione in Tableau.

In Okta assegna i gruppi all’app Tableau Cloud in modo da consentire il provisioning degli utenti in Tableau Cloud. Più specificamente, sono necessari due gruppi distinti, uno assegnato alla scheda Assignment e uno assegnato alla scheda Push Group. Il gruppo nella scheda Assignments viene utilizzato per creare utenti in Tableau Cloud. Il gruppo nella scheda Push Group viene utilizzato per creare il gruppo e gestire l’appartenenza al gruppo in Tableau Cloud.

**Note:**

- Per evitare una race condition, Okta richiede la presenza di un gruppo nella scheda Assignments e di un gruppo nella scheda Push Group. Per maggiori informazioni, consulta [Assegnazioni delle app e push dei gruppi](https://help.okta.com/en-us/content/topics/users-groups-profiles/app-assignments-group-push.htm) e [Informazioni sul push dei gruppi](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) (in inglese) nella documentazione di Okta.

- Le fasi di questa procedura presuppongono che tu abbia già creato almeno due gruppi. Per maggiori informazioni sulla creazione di gruppi in Okta, consulta [Creare un gruppo](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-groups-create.htm) (in inglese) nella documentazione di Okta.

Puoi utilizzare la procedura seguente per aggiungere un gruppo e assegnarlo all’app Tableau Cloud.

1. Dal riquadro di sinistra seleziona Application > Application, fai clic sull’app Tableau Cloud, quindi fai clic sulla scheda Assignments.
2. Fai clic sul menu a discesa Assign, quindi seleziona Assign to Groups.
3. Esegui queste operazioni:
    
    1. Seleziona il gruppo pertinente.
    2. Seleziona il ruolo sul sito di cui eseguire il provisioning per gli utenti in Tableau. Le opzioni disponibili sono:
        
        - Senza licenza
        - Viewer
        - Explorer
        - Explorer (autorizzato a pubblicare)
        - Creator
        - Explorer amministratore sito
        - Creator amministratore sito
4. Al termine, fai clic sul pulsante Salva e torna indietro.
5. Ripeti le fasi 1-4 nella scheda Push Group, quindi fai clic sul pulsante Done.

## Fase 4. Abilitare il provisioning dei gruppi

Okta ti consente di eseguire il push dei gruppi esistenti e delle relative appartenenze in Tableau Cloud. Una volta che è stato eseguito il push di un gruppo, puoi gestire l’appartenenza al gruppo in Okta per aggiornare automaticamente il gruppo corrispondente in Tableau Cloud. Prima di eseguire questa procedura, è consigliabile consultare gli argomenti [Prerequisiti per il push dei gruppi](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-group-push-prerequisites.htm) (in inglese) e [Informazioni sul push dei gruppi](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) (in inglese) nella documentazione di Okta.

**Importante:** dopo aver abilitato SCIM, gli utenti e i relativi attributi devono essere gestiti tramite Okta. Le modifiche apportate direttamente all’interno di Tableau Cloud possono causare comportamenti imprevisti e valori sovrascritti.

La seguente procedura parte dal punto della sezione precedente in cui ti trovavi e presuppongono che tu abbia effettuato l’accesso alla console di amministrazione Okta.

1. Dal riquadro di sinistra, seleziona **Application** > Application, fai clic sull’app Tableau Cloud, quindi fai clic sulla scheda Push Group.
2. Fai clic sul pulsante Push gruppi, quindi seleziona una delle seguenti opzioni dall’elenco a discesa.

- Trova gruppi per nome: seleziona questa opzione per cercare i gruppi per nome.
- Trova gruppi per regola: seleziona questa opzione per creare una regola di ricerca che esegua il push di tutti i gruppi che corrispondono alla regola.

Puoi disattivare il push dei gruppi, scollegare i gruppi con push o eseguire immediatamente il push dell’appartenenza al gruppo facendo clic su Attivo o Inattivo nella colonna Stato push. Per eliminare, disattivare o attivare più gruppi, fai clic su Modifica in blocco. Per maggiori informazioni, consulta [Abilitare il push dei gruppi](https://help.okta.com/en/prod/Content/Topics/users-groups-profiles/usgp-enable-group-push.htm) (in inglese) nella documentazione di Okta.

5. (Facoltativo) Se esegui il push di più gruppi, fai clic sul pulsante Salva e aggiungi un altro, quindi ripeti la fase precedente.
6. Al termine, fai clic su Salva.

## SCIM e Concedi licenza all’accesso

A partire da febbraio 2024 (Tableau 2023.3), è possibile utilizzare SCIM con l’opzione [Concedi licenza all’accesso](https://help.tableau.com/current/online/it-it/grant_role.htm) (GLSI) con Okta.

Per utilizzare SCIM con Concedi licenza all’accesso per Okta, esegui quanto segue:

1. In Okta, aggiungi utenti ai gruppi nelle schede Assignment e Push Group dell’app Tableau Cloud
2. In Tableau Cloud, abilita l’opzione Concedi licenza all’accesso per i gruppi e seleziona il ruolo minimo sul sito per gli utenti che sono membri dei gruppi.
    
    **Nota:** non è possibile impostare un gruppo con l’attributo GLSI in Okta.
3. Gli utenti verranno sottoposti a provisioning come “Senza licenza” in Okta.

### Abilitare GLSI

Per impostare e abilitare GLSI, vedere [Concedi licenza all’accesso](https://help.tableau.com/current/online/it-it/grant_role.htm).

### Rimuovere utenti SCIM con GLSI

Devi rimuovere gli utenti SCIM dai rispettivi gruppi abilitati per GLSI in Okta prima di tentare di disattivarli in Okta. In seguito alla disattivazione, gli utenti verranno impostati sul ruolo “Senza licenza” in Tableau Cloud. Tuttavia, gli utenti non possono ottenere il ruolo “Senza licenza” in Tableau Cloud finché non sono più membri di alcun gruppo abilitato per GLSI.

1. In Okta, rimuovi prima l’utente dal gruppo abilitato per GLSI assegnato alla scheda Push Group.
2. In Okta, esegui il deprovisioning dell’utente rimuovendolo dal gruppo abilitato per GLSI assegnato alla scheda Assignments o eliminandolo in Okta. Dopo aver eseguito questa operazione, l’utente verrà convertito al ruolo “Senza licenza” in Tableau Cloud. Il deprovisioning di un utente in Okta comporta solo la conversione dell’utente al ruolo “Senza licenza” in Tableau Cloud e non ne implica l’eliminazione.
    
    **Note:** 
    
    - Se vuoi eliminare un utente in Okta, consulta [Disattivare ed eliminare account utente](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) (in inglese) nella documentazione di Okta.
    - Se desideri eliminare l’utente SCIM in Tableau Cloud (consulta [Eliminare gli utenti SCIM](#delete_scim_users) di seguito), devi eliminare manualmente l’utente da Tableau Cloud.

Se riscontri problemi, consulta l’articolo della Knowledge Base [Errore “Il ruolo utente non è stato aggiornato a Unlicensed (errorCode=10079)” durante il tentativo di deprovisioning degli utenti tramite SCIM](https://help.salesforce.com/s/articleView?id=002186630&type=1).

#### Informazioni sul gruppo “Tutti gli utenti” di Tableau Cloud

Se hai abilitato il gruppo predefinito “Tutti gli utenti” con GLSI, non puoi effettuare il deprovisioning degli utenti in Okta e quindi non puoi ottenere il ruolo “Senza licenza” per nessuno degli utenti che appartengono al gruppo abilitato per GLSI in Tableau Cloud. Per rimuovere gli utenti SCIM nel gruppo “Tutti gli utenti” abilitato per GLSI, devi eliminarli manualmente da Tableau Cloud.

**Nota:** se agli utenti sono associati contenuti, dovrai riassegnare la proprietà dei contenuti ad altri utenti prima di poterli eliminare.

### Eliminare gli utenti SCIM

L’eliminazione degli utenti SCIM in Okta implica solo la conversione al ruolo “Senza licenza” e non l’eliminazione da Tableau Cloud. Se desideri eliminare gli utenti, devi eseguire manualmente l’operazione in Tableau Cloud.

Per maggiori informazioni sull’eliminazione degli utenti, consulta la sezione “Rimuovere utenti da un sito” nell’argomento [Visualizzare, gestire o rimuovere gli utenti](https://help.tableau.com/current/online/it-it/users_view.htm).

## Note per il supporto di SCIM con Okta

- Nelle impostazioni dell’assegnazione utente Okta, i valori per Nome utentee e-mail primaria devono essere identici.
- Devi aggiungere un’applicazione separata Okta di Tableau Cloud per ogni sito che desideri gestire con SCIM.
- Se desideri effettuare la migrazione di un sito, sarà necessario riconfigurare il provisioning SCIM per il nuovo sito.
- Quando esegui il provisioning dei nuovi utenti, gli attributi di nome e cognome in Okta non sono sincronizzati con Tableau Cloud. I nuovi utenti devono impostare questi campi quando accedono per la prima volta a Tableau Cloud.
- Quando viene annullata l’assegnazione di un utente all’app Tableau Cloud in Okta o l’utente viene disattivato o eliminato completamente da Okta, l’utente viene convertito al ruolo sul sito “Senza licenza” in Tableau Cloud. Se l’utente è proprietario di contenuti, devi riassegnare la proprietà di tali risorse di contenuto prima di poter eliminare manualmente l’utente in Tableau Cloud.
- Puoi impostare un ruolo del sito per l’utente (come Creator, Explorer o Viewer) in Okta a livello di utente o di gruppo. Si consiglia di assegnare il ruolo del sito a livello di gruppo. Se all’utente viene assegnato direttamente un ruolo del sito, questo sovrascriverà qualsiasi impostazione del gruppo.
- Un utente può essere membro di molti gruppi. I gruppi possono avere diversi ruoli del sito. Se a un utente viene assegnato un gruppo con diversi ruoli del sito, riceverà quello con il maggior numero di autorizzazioni in Tableau Cloud. Ad esempio, scegliendo i ruoli Viewer e Creator, Tableau assegnerà il ruolo del sito Creator.
    
    I ruoli del sito sono elencati di seguito, ordinati da quello con il maggior numero di autorizzazioni a quello con il minor numero:
    
    - Creator amministratore sito
    - Explorer amministratore sito
    - Creator
    - Explorer (autorizzato a pubblicare)
    - Explorer
    - Viewer
- Puoi aggiornare l’attributo del ruolo del sito per un utente in Okta e questo cambiamento si propagherà in Tableau Cloud. Altri attributi, come il nome utente e l’e-mail principale, non possono essere aggiornati. Per modificare questi attributi rimuovi l’utente, modifica l’attributo e quindi aggiungi nuovamente l’utente.
- A partire da febbraio 2024 (Tableau 2023.3), è supportato l’utilizzo di SCIM con l’opzione [Concedi licenza all’accesso](https://help.tableau.com/current/online/it-it/grant_role.htm). Per maggiori informazioni, consulta [SCIM e Concedi licenza all’accesso](#glsi) in precedenza.