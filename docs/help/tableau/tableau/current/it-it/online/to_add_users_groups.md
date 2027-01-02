---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bec55c49ee78968c94bb86a649ecc627664adfeba51039157dff3e43667d9912
title: Creare un gruppo e aggiungere gli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/it-it/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38bbee559be1cc735c2a53a0fc989010f61cec097189177617569dfed987cc45
description: Create a group and add users to it on Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Creare un gruppo e aggiungere gli utenti

In qualità di amministratore del sito, puoi organizzare in gruppi gli utenti di Tableau Cloud, per semplificarne la gestione. I gruppi possono anche essere utilizzati dagli utenti (come amministratori del sito, proprietari dei progetti e proprietari dei contenuti) per applicare regole di autorizzazione per i contenuti di Tableau.

Gli utenti possono appartenere a più gruppi.

## Creare un gruppo

1. In un sito, fai clic su **Gruppi**, quindi su Nuovo gruppo.
2. Digita un nome per il gruppo.
    
    ![Modulo Nuovo gruppo con opzioni per il nome del gruppo, l’accesso su richiesta e gli utenti provvisti di licenza.](/tableau/current/it-it/online/it-it/Img/online_new_group.png)
3. Facoltativamente, esegui una o entrambe le seguenti operazioni:
    
    1. Se il tuo sito dispone della licenza con il modello basato sull’utilizzo [di Embedded Analytics](https://help.tableau.com/current/online/it-it/license_product_keys.htm#embedding), seleziona la casella di controllo Consenti accesso su richiesta per abilitare la funzionalità di accesso su richiesta per l’incorporamento di flussi di lavoro.
        
        Per ulteriori informazioni, consulta i seguenti argomenti: [Accesso su richiesta tramite app connesse con trust diretto](https://help.tableau.com/current/online/it-it/connected_apps_direct.htm#ondemand) o [Accesso su richiesta tramite app connesse con trust OAuth 2.0](https://help.tableau.com/current/online/it-it/connected_apps_eas.htm#ondemand).
    2. Seleziona Concedi ruolo all’accesso e seleziona un ruolo minimo del sito per il gruppo. Per maggiori informazioni, consulta [Concedi licenza all’accesso](https://help.tableau.com/current/online/it-it/grant_role.htm).
4. Fai clic su Crea.

**Nota:** ogni utente (esclusi gli utenti con accesso su richiesta) aggiunto a un sito di Tableau Cloud diventa automaticamente un membro del gruppo Tutti gli utenti. Per impostazione predefinita, il gruppo Tutti gli utenti esiste in ogni sito. Non puoi eliminare questo gruppo, ma puoi impostarne le autorizzazioni.

## Aggiungere utenti a un gruppo (pagina Utenti)

- In un sito, fai clic su Utenti.
- Seleziona gli utenti che desideri aggiungere al gruppo, quindi seleziona Azioni > Appartenenza al gruppo.
    
    ![Elenco di utenti con nomi visualizzati, due dei quali sono selezionati per la partecipazione a un’azione di gruppo.](/tableau/current/it-it/online/it-it/Img/users7.png)
- Seleziona i gruppi, quindi fai clic su Salva.

## Aggiungere utenti a un gruppo (pagina Gruppi)

- Nel riquadro di navigazione a sinistra fai clic su **Gruppi**, quindi sul nome del gruppo.
- Nella pagina del gruppo fai clic su **Aggiungi utenti**.
    
    ![Pagina del gruppo che mostra il pulsante Aggiungi utenti.](/tableau/current/it-it/online/it-it/Img/groups_addusers.png)
- Seleziona gli utenti da aggiungere, quindi fai clic su **Aggiungi utenti**.

![Schermata Aggiungi utenti con una casella di controllo prima di ogni nome utente.](/tableau/current/it-it/online/it-it/Img/groups_addusers2.png)

## Appartenenza ai gruppi dinamica con le asserzioni

A partire da giugno 2024 (Tableau 2024.2), se hai configurato l’autenticazione SAML o OIDC oppure utilizzi le app connesse di Tableau o i token di accesso unificato (UAT) per incorporare i flussi di lavoro, puoi controllare dinamicamente l’appartenenza ai gruppi tramite le asserzioni. Una volta configurata, in fase di esecuzione durante l’autenticazione degli utenti, Tableau riceve l’asserzione e quindi valuta l’appartenenza ai gruppi e quindi il contenuto le cui autorizzazioni dipendono da tali gruppi. Gli utenti vengono assegnati al gruppo in base all’asserzione e l’appartenenza è effettiva solo se gli utenti hanno effettuato l’accesso.

Il processo per controllare dinamicamente l’appartenenza ai gruppi tramite le asserzioni richiede 1) l’abilitazione dell’impostazione e 2) la verifica che le attestazioni di appartenenza ai gruppi siano incluse nelle asserzioni.

**Nota:** gli utenti aggiunti dinamicamente tramite asserzioni non vengono visualizzati come utenti in Tableau Cloud.

### Fase 1. Attivare l’impostazione

Per motivi di sicurezza, l’ppartenenza ai gruppi viene convalidata in un flusso di lavoro di autenticazione solo se l’impostazione del sito è attivata.

1. Accedi a Tableau Cloud e passa a Impostazioni > Generale.
2. Sotto l’intestazione Asserzioni per l’appartenenza ai gruppi, seleziona la casella di controllo Consenti le asserzioni di gruppo per abilitare l’appartenenza ai gruppi tramite asserzioni SAML, OIDC o JWT.
    
    ![](/tableau/current/it-it/online/it-it/Img/abac_assertions_setting_cloud.png)
3. Seleziona quindi la casella di controllo del tipo di asserzione applicabile da abilitare.

Per maggiori informazioni sulle impostazioni del sito, consulta [Asserzioni per l’appartenenza ai gruppi](https://help.tableau.com/current/online/it-it/sites_add.htm#assertions).

### Fase 2. Verificare che le attestazioni di appartenenza ai gruppi siano incluse nell’asserzione

Per specificare l’appartenenza ai gruppi, è necessario includere due attestazioni di appartenenza ai gruppi personalizzate nella rispettiva asserzione OIDC, SAML o JWT, utilizzando le app connesse di Tableau o i token di accesso unificato. Le due attestazioni di appartenenza ai gruppi personalizzate sono:

- Gruppo: `https://tableau.com/groups`
- Nomi dei gruppi. Questi nomi devono corrispondere esattamente ai nomi dei gruppi locali in Tableau Cloud.

**Nota:** non è possibile asserire gli insiemi di gruppi.

Ad esempio per le asserzioni, consulta una delle seguenti sezioni:

- [Appartenenza ai gruppi dinamica in attestazioni OIDC](https://help.tableau.com/current/online/it-it/openid_auth.htm#assertions)
- [Appartenenza ai gruppi dinamica con asserzioni SAML](https://help.tableau.com/current/online/it-it/saml_online_requ.htm#assertions)
- App connesse - Trust diretto: [Token JWT di esempio](https://help.tableau.com/current/online/it-it/connected_apps_direct.htm#example)
- App connesse - Trust OAuth 2.0: [Fase 1. Prima di iniziare](https://help.tableau.com/current/online/it-it/connected_apps_eas.htm#jwt)