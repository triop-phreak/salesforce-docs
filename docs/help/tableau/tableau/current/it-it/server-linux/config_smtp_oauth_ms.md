---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d94f09b4573327b9bbbb2d884a78d03cfe45df6658bac5144eaa688cc78b63ea
title: Configurare SMTP con OAuth per una cassetta postale Microsoft condivisa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02957156f925d1f85796a4dd9fa8d079e7106fc2c8ef45965949db6525d42ea4
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Passa al contenuto principale](#main-content)

# Configurare SMTP con OAuth per una cassetta postale Microsoft condivisa

A partire da Tableau Server versione 2025.1.11 puoi utilizzare SMTP con OAuth per inviare e-mail agli amministratori del server in merito a guasti del sistema e agli utenti del server per le viste sottoscritte e gli avvisi basati sui dati.Dopo aver configurato SMTP con OAuth, completa le fasi per configurare le notifiche ([Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm)). Successivamente, quando avvii o riavvii il server, verrà inviata una notifica e-mail che conferma la corretta configurazione delle notifiche.

Per configurare SMTP con OAuth, devi riavviare i servizi di Tableau Server.

## SMTP con OAuth

Questo esempio illustra come configurare Tableau Server per l’invio di e-mail tramite SMTP configurato con OAuth (credenziali client) per conto di una cassetta postale condivisa di Microsoft 365.

Dichiarazione di non responsabilità: questa documentazione include una breve panoramica delle fasi necessarie per la configurazione esterna, ma è incentrata sulla configurazione in Tableau Server.Sei responsabile della corretta configurazione della cassetta postale esterna e condivisa.Per le istruzioni dettagliate, consulta la [documentazione Microsoft](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Autenticare un’applicazione IMAP, POP, SMTP utilizzando OAuth") (in inglese).

### Fasi esterne da eseguire in Microsoft per configurare SMTP con OAuth

Le fasi di configurazione esterne che devi eseguire possono includere alcune o tutte quelle elencate di seguito:

1. Registrazione di un’app in Microsoft Entra.Le fasi includono la creazione di una registrazione dell’app, l’aggiunta di autorizzazioni API e la creazione di un segreto client:
2. Installazione degli eventuali moduli PowerShell necessari e loro connessione.
3. Recupero dell’entità servizio dell’app Entra.
4. Creazione di un’entità servizio Exchange Online.
5. Creazione di una cassetta postale condivisa (se non esistente).
6. Assegnazione delle autorizzazioni all’app: Accesso completo (facoltativo) e Invia come (obbligatorio).
7. Abilitazione dell’autenticazione SMTP.

### Configurare Tableau Server per SMTP con OAuth con Microsoft Office 365

1. Abilita OAuth su Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configura SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configura le credenziali client:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Esegui il comando `tsm pending-changes apply` per applicare le modifiche.Consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).
5. Esegui `tsm email test-smtp-connection` per visualizzare e verificare la configurazione della connessione.Consulta [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/it-it/cli_email.htm#tsm).