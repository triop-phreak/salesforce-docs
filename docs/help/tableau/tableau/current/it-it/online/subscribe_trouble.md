---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb18ad660ad0fdbcc46fb40a9ad856b4ef4d0dcd963a5b9dcb7cad9130954366
title: Risoluzione dei problemi delle sottoscrizioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/online/it-it/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfcdaad74801a895e74ac56f259441004616e286f69d78dc2fda012fe2b71b9c
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi delle sottoscrizioni

## "La snapshot della vista in questa e-mail non è stata resa in modo appropriato."

Se ricevi una sottoscrizione con questo messaggio di errore, le cause potrebbero essere diverse:

- **Credenziali mancanti**: alcune viste vengono pubblicate con credenziali incorporate.Potresti ricevere l’errore sopra indicato se le credenziali incorporate sono ora obsolete o se la vista è stata pubblicata nuovamente senza di esse.
- **Database temporaneamente inattivo**: se la vista dispone di una connessione live al database e quest’ultimo è temporaneamente disattivato durante la generazione della sottoscrizione, potresti visualizzare il messaggio di errore.

## Impossibile visualizzare le immagini nell’e-mail

Per le immagini di contenuto da visualizzare in un e-mail di sottoscrizione, gli utenti sottoscritti alle viste, oltre alle autorizzazioni Vista, devono disporre anche delle autorizzazioni Scarica immagine/PDF.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#permissioncapabilities).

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

Se, quando visualizzi una vista su Tableau Server, questa ha un’icona di sottoscrizione (![Icona di sottoscrizione.](/tableau/current/it-it/online/it-it/Img/subscribe_icon.png)) nell’angolo superiore destro, puoi effettuare la sottoscrizione.

Per sottoscrivere una vista, la vista che stai sottoscrivendo deve disporre di credenziali incorporate per l’origine dati o non avere nessuna credenziale.Un esempio consiste in una cartella di lavoro che si connette a un’estrazione che non viene aggiornata o una cartella di lavoro i cui dati sono contenuti in un file incluso nella cartella di lavoro in fase di pubblicazione.L’incorporamento delle credenziali è un passaggio che si verifica in Tableau Desktop (consulta la [Guida di Tableau](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm) per i dettagli).

## Nessuna icona di sottoscrizione

Può capitare che si possa visualizzare una vista, ma non sottoscriverla.Questo può verificarsi :

- **La vista utilizza una connessione live al database:** le viste con connessioni live al database, dove si richiedono le credenziali del database quando si fa clic sulla vista per la prima volta, non sono disponibili per la sottoscrizione.Una sottoscrizione include una vista (o cartella di lavoro), i dati e una pianificazione.Per fornire i dati necessari per la vista, Tableau Server deve disporre di credenziali del database incorporate o di dati che non richiedono credenziali.Per quanto riguarda alle connessioni live al database, solo i singoli utenti dispongono delle credenziali, mentre Tableau Server no. Questo è il motivo per cui puoi sottoscrivere solo le viste che non richiedono credenziali o le hanno incorporate.
- **Una connessione al database live utilizza l’autenticazione OAuth**: un utente potrebbe non essere in grado di sottoscrivere la vista se le credenziali OAuth non sono incorporate con l’origine dati live o salvate con il keychain utente o se il token di aggiornamento OAuth è scaduto.

## Allegati mancanti

Puoi aggiungere un allegato PDF alla sottoscrizione se l’amministratore ha abilitato l’opzione.Se l’allegato PDF risulta mancante dalla sottoscrizione, potrebbe essere dovuto al fatto che la dimensione del PDF supera il limite di dimensione per le e-mail.In Tableau Cloud, ogni sito prevede una dimensione massima per le e-mail di 2 MB.Per i dettagli, consulta [Capacità di Tableau Cloud](https://help.tableau.com/current/online/it-it/to_site_capacity.htm).  

A partire da Tableau 2024.1, puoi inviare e-mail con il tuo server di invio, il che ti consente di inviare allegati con una dimensione massima di 10 MB.

Per abilitare questa funzionalità, passa alle impostazioni del sito, individua la sezione Personalizza le notifiche e-mail e seleziona la casella accanto a Utilizza il tuo server SMTP.

Nota: se utilizzi il tuo server di invio, Tableau tenterà di inviare un’e-mail di sottoscrizione con un sottoinsieme di allegati inferiore al limite di 10 MB, ma questo non è garantito.Se Tableau non riesce a inviare l’allegato, verrà visualizzato un messaggio che segnala che l’allegato è troppo grande per essere inviato.

## Sottoscrizioni sospese

Per impostazione predefinita, una sottoscrizione viene sospesa dopo 5 errori di sottoscrizione consecutivi.

### Riprendere le sottoscrizioni sospese

I proprietari delle sottoscrizioni possono riprendere le sottoscrizioni:

- dalla scheda Sottoscrizioni personali in Impostazioni contenuto
- dalla scheda Sottoscrizioni per cartella di lavoro

Quando riprendi una sottoscrizione, il conteggio degli avvisi di fallimento torna a zero.La valutazione successiva della sottoscrizione avverrà al momento della successiva valutazione pianificata.

### Impossibile impostare la frequenza di sottoscrizione su "All’aggiornamento dei dati"

Puoi impostare le sottoscrizioni in modo che vengano eseguite quando un’estrazione viene aggiornata se la cartella di lavoro utilizza una connessione per un’estrazione pubblicata.Quando crei o modifichi una sottoscrizione, è possibile che non venga visualizzata un’opzione Frequenza se la cartella di lavoro utilizza:

- Un aggiornamento di estrazione tramite Tableau Bridge
- Più di un aggiornamento di estrazione
- Una connessione dati live

**Nota**: se l’origine dati di una cartella di lavoro contiene più connessioni in cui una connessione è a un’estrazione pubblicata e l’altra connessione richiede Tableau Bridge, potresti essere in grado di impostare la frequenza di sottoscrizione su All’aggiornamento dei dati.Se questa opzione è selezionata, la sottoscrizione verrà eseguita all’aggiornamento dell’estrazione, non all’aggiornamento di Tableau Bridge.

## Avvisi sulla qualità dei dati o etichette della sensibilità mancanti

Gli avvisi sulla qualità dei dati e le etichetta della sensibilità sono inclusi nelle e-mail di sottoscrizione quando:

- Tableau Server o Tableau Cloud è concesso in licenza con Data Management.Per maggiori informazioni, consulta [Informazioni su Data Management](https://help.tableau.com/current/online/it-it/dm_overview.htm)
- Tableau Catalog è abilitato.Per maggiori informazioni, consulta [Abilitare Tableau Catalog](https://help.tableau.com/current/online/it-it/dm_catalog_enable.htm).
- Nelle impostazioni del sito, la casella di controllo sotto Etichette dei dati a visibilità elevata nelle sottoscrizioni delle viste e delle cartelle di lavoro è selezionata.Nelle versioni precedenti, la casella di controllo è visualizzata sotto Avvisi sulla qualità dei dati nelle sottoscrizioni.