---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c00f826e7dcd28b86b165a03289a4ba292182c2ee2464d07e600258258cf2c5
title: Risoluzione dei problemi delle sottoscrizioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1cfd3a4ee891713dbb14f0fde938ba94cc721e5c25883119a8d8905d9ea189a
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi delle sottoscrizioni

## "La snapshot della vista in questa e-mail non è stata resa in modo appropriato."

Se ricevi una sottoscrizione con questo messaggio di errore, le cause potrebbero essere diverse:

- **Credenziali mancanti**: alcune viste vengono pubblicate con credenziali incorporate.Potresti ricevere l’errore sopra indicato se le credenziali incorporate sono ora obsolete o se la vista è stata pubblicata nuovamente senza di esse.
- **Database temporaneamente inattivo**: se la vista dispone di una connessione live al database e quest’ultimo è temporaneamente disattivato durante la generazione della sottoscrizione, potresti visualizzare il messaggio di errore.
- **Timeout del processo in background**: per impostazione predefinita, il processo in background che gestisce le sottoscrizioni ha un valore di timeout di 30 minuti per ogni vista per il rendering di una vista.Se il rendering di una vista supera questo limite di tempo, la vista successiva nella cartella di lavoro genera un processo non riuscito a causa del timeout.Nella maggior parte dei casi, questo valore predefinito è una quantità di tempo più che sufficiente.Potrebbe non esserlo, tuttavia, se il processo in background sta gestendo una dashboard di dimensioni estremamente grandi e una dashboard complessa.Controlla la vista amministratore [Attività in background per non estrazioni](https://help.tableau.com/current/server-linux/it-it/adminview_backgrnd_nonextract.htm) per verificare se è questo il caso.Per aumentare la soglia di timeout, utilizza il comando `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#subscriptions_timeout)`.

## Impossibile visualizzare le immagini nell’e-mail

Per le immagini di contenuto da visualizzare in un e-mail di sottoscrizione, gli utenti sottoscritti alle viste, oltre alle autorizzazioni Vista, devono disporre anche delle autorizzazioni Scarica immagine/PDF.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm#permissioncapabilities).

## Impossibile visualizzare le estensioni o gli oggetti Pulse

In Tableau Cloud 2026.1 e versioni successive puoi scaricare o sottoscrivere viste che includono estensioni o oggetti dashboard di Pulse.Questa funzionalità è stata ampliata in Tableau 2026.3 in modo da includere le anteprime delle cartelle di lavoro appena pubblicate, le e-mail degli avvisi basati sui dati e le esportazioni di immagini basate sull’API REST.

A partire da Tableau Server 2026.3.1, questa funzionalità di esportazione ampliata è disponibile per le distribuzioni di Tableau Server per consentire la generazione di output statico per le viste contenenti aree di estensioni.Questo aggiornamento consente la generazione di output statico in grado di rispecchiare con precisione estensioni, aree Web, app per dati e oggetti immagine.Analogamente a Tableau Cloud, supporta download da parte degli utenti, sottoscrizioni, anteprime, avvisi basati sui dati e output dell’API REST.

In determinate condizioni in cui i requisiti di compatibilità non sono soddisfatti, l’output appena generato potrebbe comunque visualizzare questi oggetti basati sul Web come vuoti.

Se i tuoi oggetti Web sono vuoti, controlla i seguenti requisiti di compatibilità:

**Tipi di estensione:**

- **Tableau Cloud:** sono supportate solo le estensioni attendibili di Tableau (disponibili in Tableau Exchange) e gli oggetti dashboard di Pulse.Se la dashboard utilizza un’estensione abilitata alla rete, l’oggetto appare vuoto nell’immagine della sottoscrizione.
- **Tableau Server:** gli oggetti dashboard di Pulse non sono supportati e appaiono vuoti.Le estensioni abilitate alla rete, le estensioni in self-hosting o ospitate da partner, gli oggetti pagina Web e gli oggetti immagine Web sono supportati se Tableau Server può raggiungerli.Un oggetto appare vuoto se i criteri di rete o le impostazioni del firewall bloccano l’accesso al suo contenuto.Contatta l’amministratore del server per verificare l’accesso.

**Disponibilità del servizio (Tableau Server):** il rendering delle estensioni e del contenuto Web nelle sottoscrizioni viene eseguito dal servizio Snapshot contenuti Web.Se un amministratore ha disabilitato il servizio, questi oggetti appaiono vuoti, perché la sottoscrizione torna all’esportazione di immagini legacy.Contatta l’amministratore del server per verificare che il servizio sia abilitato.

**Viste o estensioni a esecuzione prolungata:** se il caricamento di una vista o di contenuto di Tableau con rendering Web particolarmente complesso richiede più tempo del solito, il servizio Snapshot contenuti Web potrebbe acquisire l’immagine prima del completamento del rendering,generando immagini snapshot con un indicatore di caricamento visibile o aree incomplete.Per evitare questo problema e ridurre il tempo di caricamento, ottimizza la vista utilizzando le procedure standard per la risoluzione dei problemi di prestazioni.

**Stato della vista:** il rendering delle sottoscrizioni viene eseguito in base alla versione pubblicata della vista o a una vista personalizzata salvata.Le modifiche e le selezioni non salvate non vengono visualizzate nell’e-mail di sottoscrizione.

**Formato del file di esportazione:** il rendering degli oggetti estensione e di Pulse viene eseguito solo se le sottoscrizioni vengono recapitate utilizzando formati immagine. Al momento questi oggetti non sono supportati all’interno di allegati PDF.Inoltre, il formato PNG è attualmente l’unico formato supportato per le esportazioni tramite API REST che contengono aree di estensioni. Gli sviluppatori devono evitare di specificare il formato SVG per queste esportazioni.

**Salvataggio della cartella di lavoro:** dopo aver aggiunto un’estensione di visualizzazione in Web authoring, assicurati che la cartella di lavoro venga salvata per consentire al motore di sottoscrizione di accedere al nuovo contenuto.Analogamente, se le cartelle di lavoro pubblicate meno recenti mostrano anteprime vuote, ripubblicarle manualmente consente di aggiornare tali anteprime in Tableau Cloud e Tableau Server.

## Impossibile effettuare la sottoscrizione

Se, quando visualizzi una vista su Tableau Server, questa ha un’icona di sottoscrizione (![Icona di sottoscrizione.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_icon.png)) nell’angolo superiore destro, puoi effettuare la sottoscrizione.

Per sottoscrivere una vista, Tableau Server deve essere configurato correttamente (illustrato in [Gestione delle sottoscrizioni](https://help.tableau.com/current/server/it-it/subscribe.htm)) e la vista che stai sottoscrivendo deve disporre di credenziali incorporate per l’origine dati o non avere nessuna credenziale.Un esempio consiste in una cartella di lavoro che si connette a un’estrazione che non viene aggiornata o una cartella di lavoro i cui dati sono contenuti in un file incluso nella cartella di lavoro in fase di pubblicazione.L’incorporamento delle credenziali è un passaggio che si verifica in Tableau Desktop (consulta la [Guida di Tableau](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm) per i dettagli).

## Nessuna icona di sottoscrizione

Può capitare che si possa visualizzare una vista, ma non sottoscriverla.Questo può verificarsi perchéper diversi motivi:

- **Non è stata pianificata nessuna sottoscrizione:** se non sono state pianificate sottoscrizioni o tutte le sottoscrizioni pianificate sono disattivate, l’icona non sarà visibile.Per impostare una pianificazione per le sottoscrizioni, consulta [Creare o modificare una pianificazione](https://help.tableau.com/current/server/it-it/schedule_manage_create.htm).
- **La vista utilizza una connessione live al database:** le viste con connessioni live al database, dove si richiedono le credenziali del database quando si fa clic sulla vista per la prima volta, non sono disponibili per la sottoscrizione.Una sottoscrizione include una vista (o cartella di lavoro), i dati e una pianificazione.Per fornire i dati necessari per la vista, Tableau Server deve disporre di credenziali del database incorporate o di dati che non richiedono credenziali.Per quanto riguarda alle connessioni live al database, solo i singoli utenti dispongono delle credenziali, mentre Tableau Server no. Questo è il motivo per cui puoi sottoscrivere solo le viste che non richiedono credenziali o le hanno incorporate.

- **Tableau Server è configurato per l’autenticazione attendibile:** potrebbe anche capitarti di visualizzare una vista senza poterla sottoscrivere (nessuna icona di sottoscrizione) se Tableau Server è configurato per l’autenticazione attendibile.Per maggiori informazioni, consulta [Assicurare l’accesso alle sottoscrizioni](https://help.tableau.com/current/server/it-it/subscribe_alert_access.htm).

- **Una connessione al database live utilizza l’autenticazione OAuth**: un utente potrebbe non essere in grado di sottoscrivere la vista se le credenziali OAuth non sono incorporate con l’origine dati live o salvate con il keychain utente o se il token di aggiornamento OAuth è scaduto.

## Ricezione di sottoscrizioni non valide o "interrotte"

Se hai configurato le sottoscrizioni su istanze di test o sviluppo di Tableau Server, oltre alla tua istanza di produzione, disabilita le sottoscrizioni sulle tue istanze non di produzione.Se si mantengono le sottoscrizioni attive in tutte le istanze, gli utenti possono ricevere sottoscrizioni che sembrano valide, ma non sono funzionanti o continuare a riceverne anche se hanno annullato la sottoscrizione della vista o cartella di lavoro.

## Allegati mancanti

Puoi aggiungere un allegato PDF alla sottoscrizione se l’amministratore ha abilitato l’opzione.Se l’allegato PDF risulta mancante dalla sottoscrizione, potrebbe essere dovuto al fatto che la dimensione del PDF supera il limite di dimensione del server e-mail o il limite massimo stabilito dagli amministratori del server.In Tableau Server il limite di dimensione massimo per gli allegati PDF delle sottoscrizioni può essere modificato tramite l’opzione di configurazione di tsm `subscriptions.max_attachment_size_megabytes`.Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm) e [Configurare un sito per le sottoscrizioni](https://help.tableau.com/current/server-linux/it-it/subscribe.htm).

A partire da Tableau 2024.1, puoi inviare e-mail con il tuo server di invio, il che ti consente di inviare allegati con una dimensione massima di 10 MB.

Per abilitare questa funzionalità, passa alle impostazioni del sito, individua la sezione Personalizza le notifiche e-mail e seleziona la casella accanto a Utilizza il tuo server SMTP.

Nota: se utilizzi il tuo server di invio, Tableau tenterà di inviare un’e-mail di sottoscrizione con un sottoinsieme di allegati inferiore al limite di 10 MB, ma questo non è garantito.Se Tableau non riesce a inviare l’allegato, verrà visualizzato un messaggio che segnala che l’allegato è troppo grande per essere inviato.

## Sottoscrizioni sospese

Per impostazione predefinita, una sottoscrizione viene sospesa dopo 5 errori di sottoscrizione consecutivi.Per modificare il valore della soglia di errore delle sottoscrizioni che possono verificarsi prima della sospensione, utilizza la seguente opzione di configurazione tsm: `backgrounder.subscription_failure_threshold_for_run_prevention`.Questa opzione stabilisce la soglia per il numero di sottoscrizioni consecutive fallite necessarie prima di sospendere la sottoscrizione.Questa è un’impostazione a livello di server.

Solo gli amministratori del server possono configurare il numero soglia di fallimenti della sottoscrizione prima che la sottoscrizione venga sospesa.Per informazioni sull’impostazione di questa soglia, consulta [Configurare un server per le sottoscrizioni](https://help.tableau.com/current/server/it-it/subscribe.htm).

Per impostazione predefinita, gli amministratori non ricevono e-mail quando una sottoscrizione è sospesa, ma possono scegliere di riceverle per ogni sito tramite **Impostazioni account**.

### Riprendere le sottoscrizioni sospese

Gli amministratori e i proprietari di sottoscrizioni possono riprenderle in diversi modi:

- dalla scheda Sottoscrizioni personali in Impostazioni contenuto
- dalla scheda Sottoscrizioni per cartella di lavoro
- dalla scheda Sottoscrizioni in Attività (solo per amministratori Server)

Quando riprendi una sottoscrizione, il conteggio degli avvisi di fallimento torna a zero.La valutazione successiva della sottoscrizione avverrà al momento della successiva valutazione pianificata.

### Impossibile impostare la frequenza di sottoscrizione su "All’aggiornamento dei dati"

Puoi impostare le sottoscrizioni in modo che vengano eseguite quando un’estrazione viene aggiornata se la cartella di lavoro utilizza una connessione per un’estrazione pubblicata.Quando crei o modifichi una sottoscrizione, è possibile che non venga visualizzata un’opzione Frequenza se la cartella di lavoro utilizza:

- Più di un aggiornamento di estrazione
- Una connessione dati live

## Le sottoscrizioni non arrivano ("Errore di invio dell’e-mail.Impossibile inviare il comando all’host SMTP.")

Potresti vedere quest’errore nel Visualizzatore eventi di Windows se le sottoscrizioni non arrivano e il server SMTP utilizza sessioni crittografate (TLS).Per inviare sottoscrizioni a un server SMTP configurato con TLS, devi configurare SMTP protetto in Tableau Server.Consulta [Configurare l’impostazione SMTP](https://help.tableau.com/current/server-linux/it-it/config_smtp.htm#conf).(Se si verifica questo errore, nota che Tableau Server indicherà comunque l’invio delle sottoscrizioni nella vista dell’amministratore [Attività in background per non estrazioni](https://help.tableau.com/current/server/it-it/adminview_backgrnd_nonextract.htm)).

## Avvisi sulla qualità dei dati o etichette della sensibilità mancanti

Gli avvisi sulla qualità dei dati e le etichetta della sensibilità sono inclusi nelle e-mail di sottoscrizione quando:

- Tableau Server o Tableau Cloud è concesso in licenza con Data Management.Per maggiori informazioni, consulta [Informazioni su Data Management](https://help.tableau.com/current/server-linux/it-it/dm_overview.htm)
- Tableau Catalog è abilitato.Per maggiori informazioni, consulta [Abilitare Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm).
- Nelle impostazioni del sito, la casella di controllo sotto Etichette dei dati a visibilità elevata nelle sottoscrizioni delle viste e delle cartelle di lavoro è selezionata.Nelle versioni precedenti, la casella di controllo è visualizzata sotto Avvisi sulla qualità dei dati nelle sottoscrizioni.