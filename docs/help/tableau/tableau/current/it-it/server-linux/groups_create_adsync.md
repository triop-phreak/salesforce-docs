---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5436fa09ee88eec2afb6f6f77e07fd5d636cc70a29468d535bd69cf1a8cd05d9
title: Sincronizzare i gruppi di directory esterne su un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/groups_create_adsync.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/groups_create_adsync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dae915e750ffeb61fa7db01b3a67c4bbd0296182e8d9f41d760710e9f8f78103
description: Synchronize external directory groups in a Tableau Server site.
---
[Passa al contenuto principale](#main-content)

# Sincronizzare i gruppi di directory esterne su un sito

In qualsiasi momento puoi sincronizzare un gruppo di una directory esterna, come Active Directory, con Tableau Server, in modo da garantire che anche i nuovi utenti della directory esterna siano aggiunti a Tableau Server. Puoi sincronizzare singoli gruppi o più gruppi contemporaneamente.

**Nota:** nel contesto della sincronizzazione di utenti e gruppi, Tableau Server configurato con un archivio identità LDAP è equivalente ad Active Directory. Le funzioni di sincronizzazione di Active Directory in Tableau Server funzionano perfettamente con le soluzioni directory LDAP correttamente configurate.

1. In un sito, fai clic su Gruppi.
    
    Nella pagina Gruppi, seleziona uno o più gruppi.
2. Fai clic su Azioni > Sincronizza.
    
    ![Menu Azioni con l’opzione per la sincronizzazione dei gruppi.](/tableau/current/it-it/server-linux/it-it/Img/synchronize.png)

## Impostare il ruolo minimo sul sito per gli utenti di un gruppo di una directory esterna

Nella pagina Gruppi - Dettagli gli amministratori possono impostare il ruolo minimo del sito per gli utenti di gruppo che dovrà essere applicato durante la sincronizzazione.

Questa impostazione non esegue la sincronizzazione, ma consente di definire il ruolo minimo del sito da applicare al gruppo a ogni sincronizzazione. Quando sincronizzi i gruppi di directory esterne, i nuovi utenti vengono aggiunti al sito con il ruolo minimo. Se esiste già un utente, verrà applicato il ruolo minimo del sito nel caso in cui fornisca un maggiore accesso all’utente. Se non imposti un ruolo minimo del sito, i nuovi utenti sono aggiunti per impostazione predefinita come Senza licenza.

**Nota:** un utente può essere promosso di ruolo nel sito, ma mai degradato in base all’impostazione del ruolo minimo del sito. Se un utente ha già la possibilità di pubblicare, questa sarà sempre mantenuta. Per maggiori informazioni sul ruolo minimo del sito, consulta [Ruoli del sito durante l’importazione e la sincronizzazione da Active Directory](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm#MinSiteRoleImport).

1. In un sito, fai clic su Gruppi.
2. Nella pagina Gruppi, seleziona un gruppo e quindi seleziona Azioni > Ruolo minimo del sito.
3. Seleziona il ruolo minimo del sito, quindi fai clic su **Cambia ruolo del sito**.
    
    ![Menu a discesa con opzioni per la modifica del ruolo del sito per un gruppo.](/tableau/current/it-it/server-linux/it-it/Img/qs_adsync_1.png)

## Cosa succede quando gli utenti vengono rimossi dalla directory esterna di origine? 

Non è possibile rimuovere automaticamente gli utenti da Tableau Server tramite un’operazione di sincronizzazione con la directory esterna. Gli utenti disabilitati, eliminati o rimossi da gruppi nella directory esterna rimangono su Tableau Server in modo da consentire agli amministratori di controllare e riassegnare i contenuti dell’utente prima di rimuoverne completamente l’account. Per maggiori informazioni, consulta [Comportamento della sincronizzazione quando si rimuovono utenti da Active Directory](https://help.tableau.com/current/server-linux/it-it/users_manage_ad.htm#Sync).

## Cosa succede quando viene modificato il nome utente nella directory esterna di origine?

Per impostazione predefinita, Tableau Server non sincronizza le modifiche apportate al nome visualizzato o all’indirizzo e-mail dell’utente dopo la sincronizzazione iniziale quando viene creato l’account corrispondente in Tableau Server. Ad esempio, se il nome utente jsmith viene utilizzato per il nome visualizzato John Smith, la modifica del nome visualizzato nella directory esterna in Joe Smith non verrà sincronizzata per l’utente jsmith corrispondente in Tableau Server. Analogamente, se l’indirizzo e-mail dell’utente viene modificato nella directory esterna, Tableau Server non sincronizzerà le modifiche.

Puoi configurare Tableau Server per aggiornare il nome e le proprietà e-mail quando cambiano nella directory esterna di origine impostando `vizportal.adsync.update_system_user` su `true`.

Per modificare questo comportamento, esegui i comandi tsm seguenti:

tsm configuration set -k vizportal.adsync.update\_system\_user -v true

tsm pending-changes apply

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

## Cosa succede quando un gruppo di una directory esterna viene rimosso da Tableau Server?

Molti amministratori di Tableau utilizzano i gruppi di directory esterne per importare e creare utenti. Dopo l’importazione degli utenti in Tableau Server, gli amministratori eliminano il gruppo in Tableau Server. L’eliminazione di un gruppo non comporta l’eliminazione degli utenti del gruppo.