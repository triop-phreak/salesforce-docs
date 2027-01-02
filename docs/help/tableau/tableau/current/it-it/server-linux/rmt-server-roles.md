---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec87154ba9f776e8ea20fa78cf50593aff6d7629e98df04e0a261091b7ffe0d1
title: Gestire gli utenti e l’autenticazione in Tableau Resource Monitoring Tool (RMT)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666958264a32eec65f3a02974dea5ae1101c263fff65aa841b07bab6df517f6d
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Gestire gli utenti e l’autenticazione in Tableau Resource Monitoring Tool (RMT)

Quando installi RMT, crei un utente amministratore durante la configurazione. Quell’utente dispone delle autorizzazioni per eseguire tutte le attività sul server RMT. Successivamente puoi aggiungere altri utenti e specificare quali attività sono in grado di eseguire in relazione a RMT.

## Aggiungere un utente locale

Per aggiungere utenti a RMT, fai clic sul menu Amministratore e seleziona Utenti (questa opzione potrebbe non essere disponibile se non hai configurato un ambiente).

Per aggiungere un nuovo utente in Resource Monitoring Tool:

1. Nel menu **Admin**, seleziona Users.
2. Fai clic su New User.
3. Specifica un nome utente, una password e applica i ruoli del server.
4. Fai clic su Save.

## Aggiungere un utente delegato

A partire dalla versione 2023.1 gli utenti possono essere autenticati utilizzando le loro credenziali dell’account di dominio anziché utilizzare una password separata archiviata localmente in RMT. Quando un utente configurato per l’autenticazione delegata accede a RMT, quest’ultimo passa l’utente e la password immessi al sistema operativo del computer (OS) per la verifica.

**Nota:** A partire dalla versione 2025.2 puoi utilizzare l’autenticazione PAM per l’autenticazione delegata. Per i dettagli, consulta [Autenticazione basata su PAM in Tableau Resource Monitoring Tool (RMT)](https://help.tableau.com/current/server-linux/it-it/rmt-admin-authentication-PAM.htm).

Per aggiungere un nuovo utente delegato in Resource Monitoring Tool:

1. Nel menu **Admin**, seleziona Users.
2. Fai clic su New User. L’impostazione predefinita è un utente locale.
3. Seleziona Sistema operativo (delegato).
4. Fornisci un Nome utente.
    
    Assicurati di digitare _solo_ il nome utente. Non includere alcun dominio.
    
    Quando i accede a RMT, l’utente fornirà la propria password di rete standard che verrà verificata dal sistema operativo.
5. Seleziona i ruoli del server che l’utente dovrebbe avere. Per maggiori informazioni sui ruoli del server, vedi di seguito.
6. Fai clic su Save.

## Modificare l’autenticazione utente

Con la versione 2023.1.0 o successiva è possibile modificare un utente esistente da un tipo di autenticazione a un altro. Per modificare l’autenticazione di un utente esistente:

1. Fai clic sull’icona Modifica.
2. Seleziona la Modalità di autenticazione che desideri:
    - Se stai passando alla modalità Sistema operativo (delegato), devi solo inserire il nome utente (senza dominio). L’utente fornirà la propria password al momento dell’accesso. La password esistente archiviata in RMT viene eliminata e non può essere ripristinata.
    - Se stai passando alla modalità RMT (locale), è necessario inserire un nome utente e una password. Questi vengono archiviati localmente da RMT.
3. Conferma i Ruoli del server selezionati per l’utente.
4. Fai clic su **Salva** per salvare le modifiche.

## Ruoli del server in Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool dispone di vari ruoli del server che puoi assegnare a un utente per concedergli le autorizzazioni per l’esecuzione di determinate attività.

Nella tabella seguente sono elencati i ruoli disponibili e le operazioni che ogni ruolo consente all’utente di eseguire:

| Ruoli del server | Descrizione del ruolo |
| --- | --- |
| Scarica pacchetti di log | Scarica i file di log. |
| Scarica file TDS | Scarica i file **.tds.** |
| Genera report di chargeback | Crea i report di chargeback. |
| Gestione server/ambiente | Dispone delle autorizzazioni per aggiornare tutte le configurazioni. |
| Gestione utenti | Crea e modifica gli utenti. |
| Gestione webhook | Gestione delle impostazioni di notifica per Slack. |

### Risoluzione dei problemi di autenticazione

Per informazioni dettagliate su come risolvere i problemi di accesso e autenticazione degli utenti, consulta [Risolvere i problemi di autenticazione utente](https://help.tableau.com/current/server-linux/it-it/rmt-troubleshoot-user-signin.htm).

## Altri articoli in questa sezione