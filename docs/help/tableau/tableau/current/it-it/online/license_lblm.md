---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf0e3e0de4bc100bc3d0fd2bdd3b03e0f7b6733ec02c0b56cecbe7f11df33a85
title: Attivare Tableau utilizzando la gestione delle licenze basata sull’accesso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/license_lblm.md
canonical_url: https://help.tableau.com/current/online/it-it/license_lblm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57917b32abf77ca50ad5119e11e1fdcb8e4ac9f5be11326b2e3b2c945a5f8107
description: Activate Tableau Desktop using login-based license management with Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Attivare Tableau utilizzando la gestione delle licenze basata sull’accesso

La Gestione delle licenze basata sull’accesso è l’opzione preferita per la gestione e l’attivazione delle licenze per i ruoli Creator in Tableau Cloud ed è abilitata per impostazione predefinita nel sito.La Gestione delle licenze basata sull’accesso consente agli utenti autorizzati di attivare e sbloccare Tableau Desktop e/o Tableau Prep Builder accedendo a Tableau Cloud.La Gestione delle licenze basata sull’accesso elimina la necessità di distribuire e gestire i codici prodotto per Tableau Desktop e Tableau Prep Builder.

È necessario un unico sito Tableau Cloud per autorizzare una singola istanza di Tableau Desktop o Tableau Prep Builder.Puoi assegnare ruoli Creator agli utenti che utilizzano Tableau Desktop e Tableau Prep Builder per l’attivazione delle licenze e la gestione centralizzata delle licenze.Inoltre, gestione delle licenze basata sull’accesso offre maggiore visibilità nell’utilizzo delle licenze.

Puoi utilizzare le viste amministrative in Tableau Cloud per visualizzare l’assegnazione e l’utilizzo delle postazioni Creator in un’unica posizione.Le viste amministrative forniscono informazioni sugli utenti che stanno usando le licenze Creator e mostrano la concessione della licenza e la versione più recenti sia di Tableau Desktop che di Tableau Prep Builder, aiutandoti a monitorare le distribuzioni di Tableau.

I seguenti prodotti Tableau supportano gestione delle licenze basata sull’accesso:

- Tableau Cloud
- Tableau Server
- Tableau Desktop
- Tableau Prep Builder

## Funzionamento della gestione licenze basate su accesso

Quando la gestione delle licenze basata sull’accesso è in uso, Tableau Desktop o Tableau Prep Builder contatta periodicamente Tableau Cloud per verificare che l’utente sia un utente Creator e per ottenere un’autorizzazione per l’esecuzione.Tableau Cloud contatta il servizio ATR (Authorization-to-Run) ospitato da Tableau per verificare che per il client Tableau Desktop sia consentita l’attivazione.Il servizio ATR verifica e gestisce la licenza e la durata della finestra di autorizzazione.I diagrammi seguenti mostrano il processo di comunicazione tra il client, Tableau Cloud e il servizio di gestione delle licenze.

Tableau utilizza porte comuni (80 e 443) per effettuare richieste Internet.Nella maggior parte dei casi, il computer in cui è installato Tableau Desktop o Tableau Prep Builder e la rete a cui è connesso sono già configurati per consentire l’accesso necessario.Per maggiori informazioni sulle porte utilizzate da Tableau, consulta [Requisiti di accesso a Internet](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm).

#### Gestione delle licenze basata sull’accesso con Tableau Cloud

![Diagramma che mostra il processo di comunicazione tra i componenti di licenza e di concessione in licenza per la gestione delle licenze basata sull’accesso con Tableau Cloud.](/tableau/current/it-it/online/it-it/Img/virtual_desktop_online_lblm.png)

1. Installa Tableau Desktop o Tableau Prep Builder e seleziona **Attiva con le tue credenziali**.Accedi al sito di Tableau Cloud.
2. Tableau Cloud verifica che tu sia un utente Creator.Se non lo sei, viene visualizzato un errore.In caso contrario, Tableau Cloud comunica con il servizio ATR.
3. Il servizio ATR restituisce un lease ATR a Tableau Cloud.
4. Tableau Cloud fornisce un lease ATR a Tableau Desktop o Tableau Prep Builder per finalizzare l’attivazione.

## Utilizzare la gestione licenze basate su accesso

Per utilizzare la gestione delle licenze basata sull’accesso, è necessario installare Tableau Desktop e utilizzarlo con Tableau Cloud.

### Fase 1. Abilitare la gestione delle licenze basata sull’accesso

La Gestione delle licenze basata sull’accesso è abilitata per impostazione predefinita per Tableau Cloud e Tableau Desktop.Per utilizzare la gestione delle licenze basata sull’accesso, è necessario installare Tableau Desktop e attivarlo con Tableau Cloud.Se intendi attivare Tableau Desktop, passa a [Fase 3. Attivare Tableau Desktop](#Step_3).

Modifica le impostazioni di gestione delle licenze basata sull’accesso su Tableau Desktop o Tableau Prep Builder al momento dell’installazione

Per modificare le impostazioni di gestione delle licenze basata sull’accesso dalla riga di comando, puoi eseguire il file .exe del programma di installazione dalla riga di comando del computer come amministratore.Se devi estrarre i file .msi, segui le istruzioni per [Estrarre ed eseguire il file di installazione di Windows (MSI)](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#msi).

Per utilizzare una durata diversa da quella predefinita di 14 giorni/1.209.600 secondi, includi lo switch `ATRREQUESTEDDURATIONSECONDS`.Ad esempio:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=43200`

Devi eseguire il comando dalla directory in cui si trova il file .exe oppure specificare un percorso completo per la posizione del file .exe sul computer.Non eseguire il programma di installazione da una directory condivisa sulla rete.Scarica il file .exe in una directory del computer su cui stai eseguendo l’installazione.

L’esempio che segue mostra il comando del programma di installazione di Windows che disabilita la gestione licenze basata su accesso:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

oppure

`tableauPrepBuilder-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

Per impostare l’URL predefinito di Tableau Server che deve essere utilizzato dagli utenti per l’attivazione quando utilizzano gestione delle licenze basata sull’accesso, aggiungi l’opzione `ACTIVATIONSERVER` o `WorkGroupServer`.

Per aggiornare l’exe:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ACTIVATIONSERVER=http://<tableau_online_site_url>`

Per aggiornare il registro:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2024.2\Settings /f /v WorkGroupServer /d https://<tableau_server_url>`

**Nota:** l’opzione `ACTIVATIONSERVER` è destinata solo alla prima attivazione.Se hai effettuato l’accesso a questa versione di Tableau in precedenza, utilizza l’opzione `WorkGroupServer` (Windows) o `WorkgroupServer` (macOS).Ad esempio, se utilizzi Tableau Desktop in Windows e hai eseguito l’accesso in precedenza, utilizzeresti l’opzione `WorkGroupServer` per specificare un server di attivazione.In Tableau Desktop su macOS, utilizzeresti l’opzione `WorkgroupServer`.Su macOS, questa opzione fa distinzione tra maiuscole e minuscole e utilizza una "g" minuscola.

Modificare le impostazioni della gestione licenze basata su accesso su Tableau Desktop modificando il Registro di sistema

Se Tableau Desktop è già installato, puoi modificare le impostazioni di gestione delle licenze basata sull’accesso modificando il Registro di sistema di Windows.

Per disattivare gestione delle licenze basata sull’accesso:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d disabled`

Per rendere gestione delle licenze basata sull’accesso l’unica opzione di accesso:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d required`

In alternativa, puoi abilitare, disabilitare o richiedere gestione delle licenze basata sull’accesso modificando direttamente il Registro di sistema:

1. Come amministratore del computer in cui è in esecuzione Tableau Desktop, esegui un backup del file di registro prima di apportare modifiche.
2. Modifica il Registro di sistema e, in `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`, individua l’hive denominato ATR, quindi modifica il valore LBLM per riflettere l’impostazione desiderata:
    
    1. Nome: LBLM.
    2. Dati: enabled, disabled o required.
3. Riavvia Tableau per applicare le modifiche.

Modificare le impostazioni di gestione delle licenze basata sull’accesso in Tableau Desktop su macOS

Per modificare le impostazioni di gestione delle licenze basata sull’accesso su macOS, esegui i seguenti comandi in una finestra del terminale per aggiornare il file delle preferenze e quindi installa o riavvia Tableau Desktop.

Per disattivare gestione delle licenze basata sull’accesso:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "disabled"`

Per rendere gestione delle licenze basata sull’accesso l’unica opzione di accesso:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Per impostare l’URL predefinito per Tableau Server che deve essere utilizzato dagli utenti per l’attivazione quando utilizzano gestione delle licenze basata sull’accesso su macOS.

Prima attivazione:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Attivazioni successive:

`sudo defaults write /Library/Preferences/com.tableau.Tableau-<version> Settings.WorkgroupServer "https://<tableau_server_url>"`

**Nota:** in Tableau Desktop su macOS, utilizzeresti l’opzione `WorkgroupServer`.Su macOS, questa opzione fa distinzione tra maiuscole e minuscole e utilizza una "g" minuscola.

#### Impostazioni di Gestione delle licenze basata sull’accesso

Puoi utilizzare le impostazioni seguenti per modificare gestione delle licenze basata sull’accesso, impostare la durata ATR e impostare l’URL del server di attivazione.

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 154px;"><col style="width: 155px;"><col style="width: 587px;"></colgroup><tbody><tr><td><b>Impostazione</b></td><td><b>Valore</b></td><td><b>Descrizione</b></td></tr><tr><td><code>LBLM</code></td><td>enabled, disabled o required</td><td><p>Se l’opzione è impostata su <code>enabled</code> (valore predefinito), nelle schermate delle licenze verranno presentate le due opzioni per l’attivazione (codice prodotto o credenziali).</p><p>Se l’opzione è impostata su <code>disabled</code>, la <span class="mc-variable Variables.IBA_lowercase variable">gestione delle licenze basata sull’accesso</span> non apparirà nelle schermate delle licenze.</p><p>Se l’opzione è impostata su <code>required</code>, la <span class="mc-variable Variables.IBA_lowercase variable">gestione delle licenze basata sull’accesso</span> è l’unico modo per attivare <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (quando appare la schermata delle licenze, sarà disponibile solo l’opzione delle credenziali per l’attivazione).</p><p class="note"><b>Nota:</b> quando <code>LBLM</code> è impostato su enabled o required, viene abilitata anche la creazione di report.</p></td></tr><tr><td><code>ATRREQUESTEDDURATIONSECONDS</code></td><td>1.209.600</td><td><p>Imposta la durata ATR (authorization-to-run), in secondi, ovvero il periodo di tempo per cui un’istanza di <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e Tableau Prep Builder è autorizzata all’esecuzione.L’impostazione predefinita è 1.209.600 secondi (14 giorni).Non usare virgole come separatori nel valore.</p></td></tr><tr><td><code>ACTIVATIONSERVER</code></td><td><p>http://&lt;url_sito_tableau_online&gt;</p></td><td>Per la prima attivazione, imposta l’URL predefinito del sito <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> che deve essere utilizzato dagli utenti per l’attivazione.</td></tr><tr><td><code>WorkGroupServer</code> (Windows) <code>WorkgroupServer</code> (macOS)</td><td><p>http://&lt;url_server_tableau&gt;</p></td><td><p>Per gli aggiornamenti al registro di Windows o al plist di macOS, imposta l’URL predefinito per <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> che deve essere utilizzato dagli utenti per l’attivazione.</p><p class="note"><b>Nota:</b> in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> su macOS, utilizzeresti l’opzione WorkgroupServer.Su macOS, questa opzione fa distinzione tra maiuscole e minuscole e utilizza una "g" minuscola.</p></td></tr><tr><td><code>REPORTINGFREQUENCYSECONDS</code></td><td>3600</td><td>Configura l’impostazione predefinita (in secondi) per la frequenza di invio del report della <span class="mc-variable Variables.IBA_lowercase variable">gestione delle licenze basata sull’accesso</span> a <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.L’impostazione minima è di 60 secondi e l’impostazione predefinita è di 3600 secondi (un’ora).Modifica questa impostazione per ridurre il carico su <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o il traffico di rete.Indipendentemente dal valore su cui è impostata la durata del lease ATR (Authorization-to-Run), <code>REPORTINGFREQUENCYSECONDS</code> imposta l’intervallo di tempo per cui il client <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> segnala le attivazioni tramite la <span class="mc-variable Variables.IBA_lowercase variable">gestione delle licenze basata sull’accesso</span> a <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.</td></tr></tbody></table>

Configurazione aggiuntiva per le distribuzioni virtuali

Tableau Desktop e Tableau Prep Builder contattano periodicamente Tableau Cloud o Tableau Server per verificare che l’esecuzione di Tableau sia autorizzata, in base alla licenza.Tableau Cloud o Tableau Server contatta quindi il servizio ATR per verificare la licenza e la durata della finestra di autorizzazione.

Quando si configura una distribuzione virtuale (non persistente) di Tableau Desktop o Tableau Prep Builder, la durata deve essere impostata su uno dei valori inferiori, ad esempio 4 o 8 ore, per evitare un messaggio di errore di attivazione a causa dell’utilizzo eccessivo.Dopo la restituzione della macchina virtuale (VM), il servizio ATR gestirà il monitoraggio dell’attivazione.

I flag seguenti devono essere utilizzati in un’immagine di origine prima della pubblicazione di Tableau Desktop per gli utenti finali.Ogni utente finale attiverà il software effettuando l’accesso a Tableau Server o Tableau Cloud con ogni nuova macchina virtuale resa disponibile.Non è necessario immettere codici prodotto se l’utente finale è un utente di Tableau Creator in Tableau Server o Tableau Cloud.

Se utilizzi la gestione delle licenze basata sull’accesso per Tableau Desktop o Tableau Prep Builder su una macchina virtuale, è possibile che venga visualizzato un messaggio di errore che indica che le informazioni sulla licenza sono state modificate ogni volta che avvii una nuova macchina virtuale per Tableau Desktop o Tableau Prep Builder.Questo errore forza un riavvio, quindi viene richiesto di attivare nuovamente Tableau Desktop.Questo errore si verifica perché il servizio ATR invia un nuovo token che non corrisponde alla cache della licenza.

#### Microsoft Windows

Per evitare che l’errore si verifichi in Microsoft Windows, puoi utilizzare le opzioni `SYNCHRONOUSLICENSECHECK` e `SILENTLYREGISTERUSER` con il programma di installazione di Windows.Ad esempio:

`tableau-setup-std-tableau-2024 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

oppure

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_online_site_url> SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true"`

Se Tableau Prep Builder e Tableau Desktop vengono resi disponibili su un solo desktop virtuale, `ATRREQUESTEDDURATIONSECONDS` deve essere impostato solo durante l’installazione di Tableau Desktop.Se tuttavia prevedi di installare Tableau Prep Builder come soluzione autonoma, devi impostare `ATRREQUESTEDDURATIONSECONDS` durante l’installazione di Tableau Prep Builder.

In alternativa, puoi modificare le seguenti chiavi del Registro di sistema nell’immagine di origine:

`Reg key path: HKLM\SOFTWARE\Tableau\<Tableau version>\Settings\`

`Reg key (String value, need to set to true to make that feature enabled)`

`SynchronousLicenseCheck`

`SilentlyRegisterUser`

#### macOS

Per evitare che l’errore si verifichi in macOS, esegui il seguente comando per impostare il flag `LicenseCache.Desktop` su `'false'`.

`sudo defaults write ~/Library/Preferences/com.tableau.Tableau-<version>.plist LicenseCache.Desktop false`

### (Facoltativo) Fase 2. Modificare la durata ATR (Authorization-To-Run)

Le impostazioni predefinite della gestione delle licenze basata sull’accesso per la durata ATR (Authorization-to-Run) sono appropriate per la maggior parte degli ambienti, ma puoi modificare queste impostazioni predefinite, se necessario.La Gestione delle licenze basata sull’accesso utilizza la durata ATR (Authorization-To-Run) predefinita di 1.209.600 secondi (14 giorni), ovvero il periodo di tempo per cui un’istanza di Tableau Desktop e Tableau Prep Builder è autorizzata all’esecuzione.Ciò significa che, dopo l’autorizzazione iniziale, è possibile utilizzare Tableau senza connessione di rete per 14 giorni prima della scadenza dell’attivazione.

Il valore di durata predefinito per gestione delle licenze basata sull’accesso non è appropriato per fornire una soluzione di distribuzione di macchine virtuali non persistenti agli utenti finali.La durata ATR deve essere ridotta a 4 o 12 ore, a seconda dell’utilizzo della macchina virtuale.Quando una nuova macchina virtuale viene distribuita a un utente finale, verrà creato un nuovo token ATR.Quando la macchina virtuale viene restituita, anche questo token verrà restituito e potrà essere usato nella richiesta di autorizzazione della nuova macchina virtuale.

**Nota:** la gestione licenze basate su accesso utilizza la seguente gerarchia per determinare la durata di ATR.

1. **Servizio ATR**: stabilisce la durata minima (4 ore/14400 secondi) e massima (90 giorni/7776000 secondi) di ATR applicabile a tutti gli utenti/installazioni.Specifica la durata predefinita di ATR (14 giorni/1.209.600 secondi) se non è stato specificato nulla da Tableau Server o Tableau Desktop.
2. Tableau Desktop: può facoltativamente specificare la durata di ATR (`ATRREQUESTEDDURATIONSECONDS`) per il computer su cui è installato.Se necessario, è possibile modificare la durata ATR predefinita (14 giorni/1.209.600 secondi) impostandola all’interno del servizio ATR minimo (4 ore/14400 secondi) e massimo (90 giorni/7776000 secondi).Questa durata ATR locale prevale su qualsiasi durata impostata dal servizio ATR o da Tableau Server.Tuttavia, questa durata ATR predefinita non può superare la durata massima ATR impostata su Tableau Server.

Modificare la durata ATR in Tableau Desktop modificando il Registro di sistema

Per utilizzare una durata diversa da quella predefinita di 14 giorni/1.209.600 secondi, aggiorna l’impostazione del Registro di sistema `ATRRequestedDurationSeconds`.Ad esempio:

1. Come amministratore del computer in cui è in esecuzione Tableau Desktop, esegui un backup del file di registro prima di apportare modifiche.
2. Modifica il Registro di sistema e, in `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR`, aggiorna ATRRequestedDurationSeconds come segue (0 utilizza l’impostazione predefinita):
    1. Nome: trova il valore di stringa denominato `ATRRequestedDurationSeconds`.
    2. Dati: aggiorna il numero di secondi per la durata.Ad esempio, aggiungi 43200 per impostare una durata di 12 ore.
3. Riavvia Tableau per applicare le modifiche.

Modificare la durata ATR di Tableau Desktop in macOS

Per utilizzare una durata diversa da quella predefinita di 14 giorni/1.209.600 secondi, includi l’impostazione per le preferenze `ATRRequestedDurationSeconds`.Ad esempio:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

### Fase 3. Attivare Tableau Desktop

1. Esegui l’installazione di Tableau Desktop.
2. La schermata Attiva Tableau includerà l’opzione Attiva accedendo a un server.
    
    ![Finestra di attivazione della licenza Tableau.](/tableau/current/it-it/online/it-it/Img/license_lblm.png)
3. Fai clic su Attiva accedendo a un server, quindi sul collegamento Tableau Cloud.
    
    Quando richiesto, immetti credenziali valide per l’accesso a un sito Tableau Cloud come un utente con un abbonamento al ruolo Creator, quindi fai clic su OK.

## Visualizzare l’utilizzo della licenza basata sull’accesso

È possibile visualizzare l’utilizzo delle licenze basate sull’accesso per Tableau Cloud o Tableau Server. Nel report vengono mostrati gli utenti, gli host, il ruolo dell’utente, il prodotto, la versione, le attivazioni, le postazioni Creator in uso, le postazioni Creator non in uso e l’ultimo utilizzo di una postazione Creator. Puoi visualizzare i dati degli ultimi 30 giorni fino a un massimo di 183 giorni.

Per visualizzare la vista amministrativa Utilizzo della licenza di Gestione delle licenze basata sull’accesso:

1. In Tableau Cloud o Tableau Server, nel riquadro di navigazione, fai clic su Stato del sito.
    
    ![Pagina Stato del sito che mostra un elenco di dashboard che monitorano l'attività del sito.](/tableau/current/it-it/online/it-it/Img/lblm.png)
2. Nella pagina Stato del sito, fai clic su Utilizzo della licenza basata sull’accesso.
3. Facoltativo. Nella schermata del report puoi modificare la finestra temporale per visualizzare l’ultimo utilizzo delle postazioni, filtrare le azioni, filtrare il nome utente e ordinare in base alle colonne.
    
    ![Esempio di report sull’utilizzo della gestione delle licenze basata sull’accesso.](/tableau/current/it-it/online/it-it/Img/lblm_usage_report.png)

## Risoluzione dei problemi

Durante l’utilizzo di gestione delle licenze basata sull’accesso, potrebbe essere visualizzato uno dei seguenti messaggi di errore.Utilizza le informazioni riportate di seguito per risolvere il problema.

Se gestione delle licenze basata sull’accesso è disponibile come opzione di attivazione su Tableau Desktop ma non è abilitata sul sito Tableau Cloud, potrebbe essere visualizzato il seguente messaggio di errore:

_La Gestione delle licenze basata sull’accesso non è abilitata sul server a cui ti sei connesso.Seleziona un altro server per la connessione, usa un codice prodotto per attivare la licenza o avvia una versione di prova per iniziare immediatamente a lavorare._

Contatta l’amministratore e/o il responsabile dell’account Tableau per verificare che il sito Tableau Cloud sia abilitato per la gestione delle licenze basata sull’accesso.

### Gestione delle licenze basata sull’accesso non abilitata su Tableau Desktop

Se la gestione delle licenze basata sull’accesso non è abilitata su Tableau Desktop, non avrai la possibilità di attivare Tableau utilizzando le tue credenziali.

Se l’opzione gestione delle licenze basata sull’accesso è stata disattivata durante l’installazione o con un aggiornamento, consulta [Fase 1. Abilitare la gestione delle licenze basata sull’accesso](#Step_1).

### La data di scadenza del codice prodotto non cambia dopo l’acquisto di un abbonamento annuale

Dopo aver acquistato un rinnovo di Tableau Cloud, potrebbe sembrare che la licenza di Tableau Desktop sta per scadere.Non è così.In Gestisci codici prodotto la data di scadenza per i nuovi abbonamenti di Tableau Cloud non viene aggiornata fino a due settimane prima della precedente data di scadenza del sito.

### Non disponi di una licenza Creator

Quando tenti di eseguire l’attivazione da Tableau Desktop, potrebbe essere visualizzato il seguente messaggio di errore:

_Non disponi di una licenza Creator.Contatta l’amministratore per ottenerne una._

Questo errore viene visualizzato se non ti è stato assegnato un ruolo Creator.Se appartieni a più siti su Tableau Cloud o Tableau Server, devi accedere al sito in cui disponi del ruolo Creator quando utilizzi la gestione delle licenze basata sull’accesso.In caso contrario, verrà visualizzato questo errore.

Per verificare che il codice prodotto attivato sul server includa le licenze Creator, apri l’interfaccia utente Web di TSM, fai clic su Configurazione e quindi su Gestione licenze.

### Hai attivato il numero massimo di computer

Quando tenti di eseguire l’attivazione da Tableau Desktop, potrebbe essere visualizzato il seguente messaggio di errore:

_Hai attivato Tableau il numero massimo di volte consentito per il tuo account.È necessario attendere la scadenza dell’attivazione della licenza su un altro computer prima di poter riattivare Tableau._

Questo errore viene visualizzato quando hai attivato Tableau da più computer con le stesse credenziali utente Creator e superato il numero massimo di attivazioni.Devi attendere la scadenza del token Authorization-To-Run (ATR) su uno dei computer esistenti prima di tentare di attivare un nuovo computer.Se utilizzi macchine virtuali (VM) non persistenti, puoi abbreviare la durata del token ATR per evitare che questo errore si verifichi nuovamente.

#### Per abbreviare la durata del token ATR per il numero massimo di attivazioni

Se si verifica questo errore di utilizzo massimo quando usi una distribuzione virtuale non persistente, puoi ridurre la durata ATR a 4 ore (14400 secondi) per evitare l’errore in futuro.

I seguenti passaggi abbreviano il lease in un computer precedentemente attivato con gestione delle licenze basata sull’accesso che non verrà più utilizzato, per liberare una postazione da attivare su un nuovo computer:

1. Apri un prompt dei comandi come amministratore su un computer Tableau Desktop che non verrà più utilizzato.
2. Passa alla directory dei file binari di Tableau (\\bin) usando il comando seguente.
    
    Windows: `cd Program Files\Tableau\Tableau <version>\bin`
    
    Mac: `cd /Applications/Tableau\ Desktop\ <version>.app/Contents/MacOS`
3. Esegui questo comando per impostare la durata su 4 ore, in secondi (ad esempio, 14.400).
    
    Windows: `atrdiag.exe -setDuration 14400`
    
    Mac: `sudo ./atrdiag -setDuration 14400`
4. Elimina il token ATR precedente utilizzando il seguente comando:
    
    Windows: `atrdiag.exe -deleteAllATRs`
    
    Mac: `./atrdiag -deleteAllATRs`
5. Sovrascrivi quindi il token ATR esistente.Apri Tableau DesktopTableau visualizza il messaggio "La licenza è cambiata".Fai clic su Esci per chiudere e riaprire automaticamente Tableau Desktop.
6. Nella finestra di dialogo di registrazione fai clic su Attiva, quindi riattiva Tableau Desktop tramite Tableau Server utilizzando gestione delle licenze basata sull’accesso, che sovrascriverà il token esistente.
7. Chiudi Tableau Desktop e attendi che sia trascorsa la durata del token ATR (ad esempio, 4 ore), in modo che il token ATR scada e liberi una postazione utente.Non aprire Tableau Desktop prima che sia trascorsa la durata ATR.Verifica che la durata ATR sia trascorsa.Il token ATR TTL End dovrebbe mostrare una data e un’ora nel futuro (ad esempio, 4 ore da adesso).
    
    Windows: `atrdiag.exe`
    
    Mac: `./atrdiag`
8. Dopo la scadenza del token ATR, puoi accedere a Tableau Server su un nuovo computer.

#### Per riportare il computer a uno stato senza licenza

1. Apri un prompt dei comandi come amministratore.
2. Passa alla directory dei file binari di Tableau (\\bin) usando il comando seguente:
    
    `cd Program Files\Tableau\Tableau <version>\bin`
3. Esegui questo comando:
    
    Windows: `atrdiag.exe –deleteAllATRs`
    
    Mac: `./atrdiag.exe –deleteAllATRs`

**Nota:** in questo modo viene solo rimosso il token ATR dal computer.Non viene liberata alcuna postazione utente.La postazione utente viene liberata solo dopo la scadenza del token ATR eliminato.

### Le credenziali di Tableau non sono valide

Quando tenti di eseguire l’attivazione da Tableau Desktop, potrebbe essere visualizzato il seguente messaggio di errore:

_Le credenziali di Tableau non sono valide.Contatta il tuo amministratore per reimpostare il tuo account._

Questo errore viene visualizzato quando la licenza di Tableau non è stata riconosciuta.Contatta l’amministratore.

### L’orologio del computer non è sincronizzato con l’ora corrente

Quando tenti di eseguire l’attivazione da Tableau Desktop, potrebbe essere visualizzato il seguente messaggio di errore:

_L’orologio del computer non è sincronizzato con l’ora corrente.Sincronizza l’orologio del computer con l’ora corrente e quindi prova ad attivare Tableau._

Questo errore viene visualizzato quando l’orologio del computer non è sincronizzato con l’ora corrente.Sincronizza l’orologio del computer con un server di riferimento ora su Internet o abilita la sincronizzazione automatica dell’ora.