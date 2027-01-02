---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92759a68b12d86f7d0ee720b183e025d4784e77dd2beeae3c05de52e5e86296a
title: Migrazione di cartelle di lavoro e origini dati con credenziali incorporate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cmt-migration_embedded_credentials.md
canonical_url: https://help.tableau.com/current/online/it-it/cmt-migration_embedded_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf25b5063de1d8a75e1892c8607b1b29cc5ad59d61b17ee828bbd5b5a0717df4
description: Migrate workbooks and data sources with embedded credentials from Tableau Server to Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Migrazione di cartelle di lavoro e origini dati con credenziali incorporate

A partire dalla versione 2023.1, gli utenti autorizzati possono eseguire la migrazione di cartelle di lavoro e origini dati pubblicate con credenziali incorporate da Tableau Server a Tableau Cloud. È necessaria una configurazione aggiuntiva prima della migrazione con Content Migration Tool.

**Nota:** Content Migration Tool non supporta la migrazione delle credenziali incorporate per le connessioni OAuth. Per maggiori informazioni, consulta [Limitazioni per la migrazione](https://help.tableau.com/current/online/it-it/cmt-migration_limitations.htm).

## Panoramica

La migrazione delle credenziali incorporate mediante Content Migration Tool (CMT) è disponibile durante la connessione a Tableau Server come sito di origine e Tableau Cloud come sito di destinazione. Entrambi i siti devono disporre di una licenza di [Advanced Management](https://help.tableau.com/current/online/it-it/itm_intro.htm) valida.

Ora che abbiamo esaminato i requisiti, vediamo come funziona la migrazione. Dovrai lavorare a stretto contatto con l’amministratore del sito Tableau Cloud e l’amministratore di TSM (a volte sono la stessa persona) per consentire la funzione e autorizzare un utente del sito. Dopo l’attivazione della funzione, l’utente del sito autorizzato crea un piano di migrazione e seleziona le opzioni di pubblicazione _Migrazione delle credenziali incorporate per le cartelle di lavoro_ e _Migrazione delle credenziali incorporate per le origini dati_.

Quando si esegue il piano di migrazione, tutte le credenziali del contenuto richieste vengono trasmesse in un manifesto del contenuto crittografato da Tableau Server a Tableau Cloud. Man mano che CMT pubblica contenuti, il sito Tableau Cloud di destinazione incorpora le credenziali corrispondenti in modo sicuro dal manifest nel contenuto (cartelle di lavoro o origini dati pubblicate). Eventuali problemi che si verificano durante la migrazione verranno visualizzati nella scheda Errori e avvisi in CMT. Per maggiori informazioni, consulta [Panoramica del piano di migrazione](https://help.tableau.com/current/online/it-it/cmt-depl_plan_overview.htm).

## Consentire la migrazione delle credenziali incorporate

Utilizza i passaggi seguenti per consentire la migrazione delle credenziali incorporate da Tableau Server a Tableau Cloud.

### Tableau Cloud

1. Apri una finestra del browser e accedi al Tableau Cloud come amministratore del sito.
2. Seleziona Impostazioni > Generale e scorri verso il basso fino a Gestisci la migrazione dei contenuti.
    
    ![Gestire l’interfaccia delle chiavi di crittografia per la migrazione dei contenuti con opzioni per creare nuove chiavi.](/tableau/current/it-it/online/it-it/Img/cmt-plan-manage-content-migration.png)
3. Fai clic su Crea nuova chiave per generare una coppia di chiavi di crittografia.
    
    **Nota:** la chiave pubblica viene visualizzata solo una volta. Se perdi la chiave prima di completare la configurazione, dovrai generare una nuova chiave.
4. Nella finestra che si apre, fai clic su Copia negli appunti e chiudi la finestra.
5. Incolla la chiave pubblica in un file e conservala in un luogo sicuro. L’amministratore TSM utilizzerà la chiave pubblica per consentire la migrazione. È possibile visualizzare la data di scadenza della chiave pubblica nella pagina Impostazioni.

### Interfaccia a riga di comando di TSM

1. A seconda del sistema operativo, esegui una di queste operazioni:
    
    - Tableau Server su Windows: apri un prompt dei comandi di Windows con un account che è un membro del gruppo Administrators su un nodo del cluster.
    - Tableau Server su Linux: apri un prompt dei comandi con un account che è un membro del gruppo `tsmadmin` su un nodo del cluster.
2. Utilizza `tsm security authorize-credential-migration` per consentire la migrazione delle credenziali incorporate sul sito Tableau Cloud. Per maggiori informazioni, consulta [tsm security](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm) nella Guida di Tableau Server.
    
    `tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`
    
    **Nota:** quando si eseguono i comandi TSM da un nodo remoto, utilizzare `tsm login` per autenticare una sessione con il servizio Tableau Server Administration Controller prima dell’esecuzione di `tsm security authorize-credential-migration`.
3. (Facoltativo) Usa `tsm security cancel-credential-migrations` per revocare le autorizzazioni concesse. Per impostazione predefinita, l’autorizzazione alla migrazione scade dopo 7 giorni o il numero di giorni specificato con l’opzione `--expiration-time-in-days`.

### Content Migration Tool

1. Apri Content Migration Tool e seleziona Crea nuovo piano o Cerca un piano.
2. Nella pagina Siti, fai clic su Accedi a Tableau e connettiti a Tableau Server come origine e a Tableau Cloud come destinazione. La migrazione delle credenziali incorporate è disponibile solo durante la migrazione da Tableau Server a Tableau Cloud.
3. Crea il tuo piano di migrazione e seleziona le seguenti opzioni di pubblicazione:
    
    - Nella pagina Opzioni di pubblicazione per le cartelle di lavoro seleziona Migrazione delle credenziali incorporate per le cartelle di lavoro. Per maggiori informazioni, consulta [Piani di migrazione: cartelle di lavoro](https://help.tableau.com/current/online/it-it/cmt-plan_workbooks.htm).
    - Nella pagina Opzioni di pubblicazione dell’origine dati seleziona Migrazione delle credenziali incorporate per le origini dati. Per maggiori informazioni, consulta [Piani di migrazione: origini dati pubblicate](https://help.tableau.com/current/online/it-it/cmt-plan_datasources.htm).
4. Quando è tutto pronto, fai clic su Verifica ed esegui per avviare la migrazione.

Le cartelle di lavoro e le origini dati pubblicate che hai selezionato vengono migrate nel tuo sito Tableau Cloud e non dovrebbero richiedere l’autenticazione. Se riscontri problemi durante la migrazione delle credenziali incorporate, consulta [Risoluzione dei problemi](#troubleshooting).

## Risoluzione dei problemi

Questa sezione include alcuni problemi comuni di migrazione che si potrebbero verificare e i relativi suggerimenti per risolverli.

### Non è disponibile alcuna opzione per eseguire la migrazione delle credenziali incorporate

Puoi eseguire la migrazione delle credenziali incorporate solo da un sito Tableau Server a un sito Tableau Cloud. Tableau Server e Content Migration Tool devono eseguire le versioni 2023.1 o successive. Per maggiori informazioni, consulta [Installare Tableau Content Migration Tool](https://help.tableau.com/current/online/it-it/cmt-install.htm).

### Migrazione delle credenziali incorporate non riuscita

Nella scheda [Errori e avvisi](https://help.tableau.com/current/online/it-it/cmt-depl_plan_overview.htm) di CMT, potresti visualizzare un messaggio di errore che indica che la migrazione delle credenziali incorporate non è riuscita. Ciò può verificarsi quando la chiave pubblica utilizzata per autorizzare la migrazione è scaduta.

In qualità di amministratore del sito Tableau Cloud, vai alla pagina Impostazioni e verifica che la chiave pubblica sia valida. Se la chiave pubblica scade, dovrai creare una nuova coppia di crittografia per autorizzare la migrazione. Per ulteriori informazioni, vedi [Consentire la migrazione delle credenziali incorporate](#allow-migration).

## Chi può farlo?

- L’amministratore del sito Tableau Cloud e l’amministratore TSM devono consentire la migrazione delle credenziali incorporate.
- L’utente autorizzato del sito deve avere un ruolo Explorer o superiore. Inoltre deve disporre delle funzionalità Visualizza e Scarica/Salva una copia per le cartelle di lavoro nel sito di origine e delle funzionalità Visualizza e Pubblica per i progetti di destinazione nel sito di destinazione.

Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).