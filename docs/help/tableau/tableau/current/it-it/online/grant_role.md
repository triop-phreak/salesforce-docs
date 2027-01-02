---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c200d9ddd17cac21a10695093f26619518938836adddd851597d3ebabb0b737f
title: Concedi ruolo all’accesso (Concedi licenza all’accesso)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/it-it/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62b384ddcfc71a2b01fa6dc41894cd15f0a1a26b044d5d198aef61add870b4d7
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Passa al contenuto principale](#main-content)

# Concedi licenza all’accesso

L’opzione Concedi licenza all’accesso (Concedi ruolo all’accesso) consente agli utenti senza licenza di gruppi specifici di ottenere una licenza quando accedono a un sito Tableau. Questo semplifica il provisioning delle licenze per gli amministratori ed evita all’utente di dover richiedere una licenza prima di utilizzare Tableau.

Per maggiori informazioni sulle funzionalità dei ruoli sul sito e i ruoli minimi sul sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).

Ad esempio, immagina che la tua azienda abbia 100 persone nel gruppo Marketing, ma che solo 25 membri del gruppo debbano accedere a Tableau Cloud. L’amministratore del sito Tableau Cloud non sa con certezza quali siano i 25 utenti che hanno bisogno di Tableau. Tale amministratore può creare un gruppo di utenti Marketing con un ruolo minimo del sito Explorer, selezionare Concedi ruolo all’accesso e aggiungere al gruppo tutti i 100 membri di Marketing. Invece di eseguire il provisioning delle licenze per l’intero gruppo, ai 25 utenti di Tableau in Marketing vengono assegnate licenze Explorer quando eseguono l’accesso al sito Tableau Cloud. Gli utenti che non hanno bisogno di Tableau Cloud rimangono senza licenza, a meno che non eseguano l’accesso.

**Nota:** per maggiori informazioni sui vantaggi e le procedure consigliate, consulta [Concedi ruolo all’accesso](https://help.tableau.com/current/blueprint/it-it/bp_license_management.htm#grant-role-on-sign-in) in Tableau Blueprint, lo strumento di pianificazione di Tableau per le organizzazioni basate sui dati.

## Attivare Concedi ruolo all’accesso

Puoi abilitare l’opzione Concedi ruolo all’accesso per gruppi nuovi o esistenti. Di seguito viene illustrato come usare Concedi ruolo all’accesso per aggiungere nuovi utenti idonei per una licenza, ma che potrebbero non utilizzarne una. Questo può essere utile quando l’azienda ha molti utenti idonei, ma dispone di licenze limitate per Tableau.

1. In un sito aggiungi un nuovo gruppo:
    
    1. Nel riquadro di navigazione a sinistra fai clic su **Gruppi**, quindi su Nuovo gruppo.
    2. Inserisci un nome per il gruppo.
        
        ![Modulo Nuovo gruppo con opzioni per il nome del gruppo, l’accesso su richiesta e gli utenti provvisti di licenza.](/tableau/current/it-it/online/it-it/Img/online_new_group.png)
    3. Facoltativamente (e se il tuo sito è concesso in licenza con il [modello basato sull’utilizzo](https://help.tableau.com/current/online/it-it/license_product_keys.htm#embedded-analytics-usagebased-license-model)), seleziona la casella di controllo Consenti accesso su richiesta.
        
        Per ulteriori informazioni, consulta i seguenti argomenti: [Accesso su richiesta tramite app connesse con trust diretto](https://help.tableau.com/current/online/it-it/connected_apps_direct.htm) o [Accesso su richiesta tramite app connesse con trust OAuth 2.0](https://help.tableau.com/current/online/it-it/connected_apps_eas.htm).
    4. Seleziona Concedi ruolo all’accesso e seleziona un ruolo minimo del sito per il gruppo. Con questa impostazione, il provisioning delle licenze e dei ruoli del sito verrà eseguito solo per gli utenti del gruppo che accedono a questo sito Tableau Cloud.
    5. Fai clic su Crea.
2. Aggiungi utenti a un sito immettendo singolarmente i nomi utente degli utenti (in formato indirizzo email) oppure importandoli in blocco tramite un file CSV.
    
    Se aggiungi utenti in blocco, segui la procedura descritta in [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm) utilizzando un file CSV creato tramite le [Linee guida per l’importazione di file CSV](https://help.tableau.com/current/online/it-it/csvguidelines.htm).
    
    ![Un amministratore del sito può aggiungere utenti tramite e-mail o importandoli da un file.](/tableau/current/it-it/online/it-it/Img/users_add_online.png)
    
    Se aggiungi utenti tramite nome utente, procedi come segue
    
    1. Nella pagina Utenti, fai clic sul pulsante Aggiungi utenti .
    2. Immetti i nomi utente (in formato indirizzo email). Per informazioni sull’assegnazione dell’autenticazione Google, OIDC, SAML o Salesforce durante l’aggiunta degli utenti, consulta [Aggiungere utenti a un sito](https://help.tableau.com/current/online/it-it/sites_addusers.htm).
        
        Se aggiungi più utenti, separa i nomi utente con un punto e virgola (;).
        
        Ad esempio, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. Imposta il ruolo del sito per tali utenti su Senza licenza.
    4. Fai clic su Aggiungi utenti.
3. Aggiungi i nuovi utenti senza licenza al nuovo gruppo.
    
    - Nel riquadro di navigazione a sinistra fai clic su **Gruppi**, quindi sul nome del gruppo.
    - Nella pagina del gruppo fai clic su **Aggiungi utenti**.
        
        ![Pagina del gruppo che mostra il pulsante Aggiungi utenti.](/tableau/current/it-it/online/it-it/Img/groups_addusers.png)
    - Seleziona gli utenti da aggiungere, quindi fai clic su **Aggiungi utenti**.

Per maggiori informazioni, consulta [Creare un gruppo e aggiungere gli utenti](https://help.tableau.com/current/online/it-it/to_add_users_groups.htm).

## Modifica dei ruoli utente con Concedi ruolo all’accesso

Se un utente fa parte di un gruppo che usa l’impostazione Concedi ruolo all’accesso, non può essere impostato come senza licenza o su un ruolo inferiore al ruolo minimo sul sito impostato per il gruppo, indipendentemente dal fatto che effettui l’accesso o meno. Tuttavia, gli amministratori possono eseguire manualmente l’upgrade del ruolo sul sito di un utente.

Per eseguire il downgrade del ruolo sul sito di un utente o per revocare la licenza dell’utente per il sito, rimuovere l’utente dai gruppi per cui è abilitata l’impostazione Concedi ruolo all’accesso.

In conformità ai termini del [Contratto di licenza con l’utente finale](https://mkt.tableau.com/legal/tableau_eula.pdf), le licenze concesse in base agli utenti autorizzati possono essere riassegnate in modo permanente a nuovi utenti. È possibile eseguire il downgrade degli utenti a un ruolo sul sito inferiore (incluso Senza licenza) solo quando interrompono definitivamente l’accesso al software server con il ruolo superiore.

## Rimozione degli utenti interessati da Concedi ruolo all’accesso

Puoi rimuovere un utente da un sito solo se l’utente non è proprietario di contenuti. Se tenti di rimuovere un utente che è proprietario di contenuti, il ruolo dell’utente sarà impostato su Senza licenza e verrà rimosso da tutti i gruppi, ma l’utente non verrà rimosso dal sito. Per rimuovere i proprietari di contenuti, rimuovi i proprietari dal gruppo per cui è abilitato Concedi ruolo all’accesso o riassegna la proprietà dei contenuti a un altro utente. Per maggiori informazioni, consulta la sezione Rimuovere utenti da un sito nell’argomento della Guida [Visualizzare, gestire o rimuovere gli utenti](https://help.tableau.com/current/online/it-it/users_view.htm).

Se per il gruppo predefinito All Users è abilitato Concedi ruolo all’accesso, gli utenti che sono proprietari di contenuti non possono essere rimossi dal sito o senza licenza. Per rimuovere o annullare la licenza di questi utenti, riassegna la proprietà dei contenuti a un altro utente, quindi rimuovi o annulla la licenza dell’utente.

L’API REST di Tableau può essere usata per riassegnare la proprietà dei contenuti di una cartella di lavoro. Per maggiori informazioni, consulta il metodo [Aggiorna cartella di lavoro](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) nella Guida dell’API REST. L’API REST può essere usata anche per rimuovere utenti dal sito e trasferire la proprietà dei contenuti a un altro utente. Per maggiori informazioni, consulta il metodo [Rimuovi utente da sito](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) nella Guida dell’API REST.

Per maggiori informazioni sulla riassegnazione della proprietà dei contenuti in Tableau Cloud, consulta [Gestire la proprietà dei contenuti](https://help.tableau.com/current/online/it-it/owner.htm#change-the-owner-of-a-content-resource).