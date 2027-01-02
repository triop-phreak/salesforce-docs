---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecddb730a3265dc3452ad5c33dc69011d67ec6b6856af9a5790211d0b864cc2c
title: Abilitare le pianificazioni degli aggiornamenti delle estrazioni e la notifica degli errori
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/schedule_enable.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/schedule_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77cddc82f5daafa3acc44007970db65d47386034aaf9d512329a46e448d34873
description: Enable extract refresh scheduling and failure notifications on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Abilitare le pianificazioni degli aggiornamenti delle estrazioni e la notifica degli errori

Gli utenti Publisher possono pianificare l’aggiornamento delle estrazioni quando sono soddisfatte due condizioni:

- Tableau Server è configurato per inviare messaggi e-mail quando gli aggiornamenti delle estrazioni hanno esito negativo. Questa configurazione viene specificata da un amministratore di Tableau Server Manager (TSM) ed è attiva per impostazione predefinita. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm).
- Il sito o i siti in cui vuoi consentire ai Publisher di pianificare gli aggiornamenti delle estrazioni sono configurati in modo da inviare e-mail quando l’aggiornamento non riesce. Questa configurazione viene specificata da un amministratore del server in Tableau Server ed è attiva per impostazione predefinita. Le istruzioni seguenti descrivono come eseguire tale operazione, se la funzionalità non è abilitata.

Durante l’abilitazione della pianificazione puoi decidere se consentire l’invio di e-mail ai proprietari delle origini dati o delle cartelle di lavoro di cui viene eseguito l’aggiornamento nel caso in cui tali aggiornamenti delle estrazioni non vengano completati correttamente. In basso sono disponibili maggiori informazioni su queste e-mail. Quando abiliti la notifica degli errori relativi agli aggiornamenti, i proprietari dei contenuti con aggiornamenti pianificati possono rimuovere questa opzione a livello individuale modificando le proprie impostazioni dell’account.

1. Accedi a Tableau Server come amministratore del server.
2. Vai alla scheda Generale della pagina Impostazioni del sito che vuoi configurare per le sottoscrizioni:
    
    - Se hai un solo sito, nella parte superiore della finestra del browser fai clic su Impostazioni e quindi su Generale.
    - Se hai più siti, seleziona il sito da configurare, fai clic su Impostazioni e quindi su Generale.
3. Nella pagina Generale, esegui le operazioni indicate di seguito:
    
    - Scorri fino alle impostazioni di Gestisci notifiche e seleziona Processi di estrazione.
        
        Se un aggiornamento pianificato per una determinata origine dati ha esito negativo, l’e-mail viene inviata solo al proprietario dell’origine dati e non ai proprietari delle cartelle di lavoro che si connettono alla stessa.
    - In Credenziali incorporate, seleziona entrambe le opzioni per consentire agli autori di incorporare le credenziali e pianificare gli aggiornamenti delle estrazioni. Per le pianificazioni automatiche degli aggiornamenti sono necessarie credenziali incorporate per consentire a Tableau Server di accedere ai dati direttamente.
        
        **Nota:** in un server multisito le notifiche di errore sono un’impostazione del sito, mentre le credenziali incorporate sono un’impostazione del server. Per configurare le credenziali incorporate in un server con più siti, seleziona Gestisci tutti i siti e quindi Impostazioni.

## Gestione delle pianificazioni dal server

Nella tua organizzazione potrebbe essere più appropriato gestire le credenziali incorporate e le pianificazioni degli aggiornamenti in modo centralizzato dal server. In tal caso, è possibile deselezionare le caselle di controllo nella sezione Credenziali incorporate, descritta nei passaggi precedenti, in modo che gli autori di Tableau Desktop non visualizzino le opzioni di pianificazione durante la pubblicazione.

La gestione centralizzata delle pianificazioni consente di distribuire in modo centralizzato le attività di aggiornamento e sottoscrizione delle estrazioni, in modo da poterle eseguire quando la maggior parte degli utenti è offline. Tale gestione consente inoltre di stabilire quali credenziali incorporare nelle connessioni.

## Funzionamento delle e-mail relative agli errori degli aggiornamenti

La notifica e-mail per un aggiornamento estrazione non riuscito indica il nome dell’estrazione e la relativa posizione sul server, l’orario dell’ultimo aggiornamento completato, il numero di volte consecutive in cui l’aggiornamento non è riuscito e un suggerimento relativo al motivo dell’errore con una possibile soluzione.

Dopo cinque errori consecutivi, la pianificazione dell’aggiornamento viene sospesa fino a quando l’utente o il proprietario dei dati non esegue un’azione per risolvere la causa dell’errore, ad esempio aggiornando le credenziali del database o indicando il percorso per il file di dati originale.

## Abilita la notifica degli errori relativi agli aggiornamenti per i non amministratori

**Nota:** questa opzione non è disponibile per le origini dati pubblicate create o aggiornate da Bridge.

Per impostazione predefinita, solo i proprietari dei contenuti ricevono notifiche in caso di problemi durante l’aggiornamento di un’estrazione. Tuttavia, gli amministratori possono scegliere facoltativamente di ricevere notifiche quando un’estrazione non riesce.

Per abilitare le notifiche e-mail quando un'estrazione non ha esito positivo, apri il menu contestuale (**...**) nella dashboard delle estrazioni, seleziona Notifica degli errori di estrazione e seleziona **SÌ** per ricevere notifiche, oppure **No** per interrompere le notifiche.

![Menu contenente la notifica degli errori delle estrazioni](/tableau/current/it-it/server-linux/it-it/Img/extract_failure_notify_menu.png "menu di scelta rapida")

**Nota**: se l’utente corrente è il proprietario dell’estrazione, non è possibile attivare o disattivare le notifiche di errore utilizzando il menu di scelta rapida.

### Determinazione della data dell’ultimo aggiornamento completato

La data e l’ora dell’ultimo aggiornamento completato vengono visualizzate se l’ultimo aggiornamento è avvenuto entro un certo numero di giorni. Per impostazione predefinita, tale numero di giorni è 14. Il valore è impostato in `wgserver.alerts.observed_days`. Se il numero di giorni dall’ultimo aggiornamento completato supera il numero specificato in questa impostazione, il messaggio nell’e-mail indica "non negli ultimi _N_ giorni".