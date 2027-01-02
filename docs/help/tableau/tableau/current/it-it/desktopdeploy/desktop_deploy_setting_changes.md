---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e35e407589b193988eee79b090e7640f531c9aacceb896429a3f85f810bf6fba
title: Modificare le impostazioni di installazione dopo l’installazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_setting_changes.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8f861e6e008cc289ab99823e4e21193674f7b3d8a521fab3d3bcd2ced1fae88
description: Change Tableau Desktop installation settings after install, like language and repository location.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Modificare le impostazioni di installazione dopo l’installazione

Quando installi Tableau Desktop e Tableau Prep Builder, sono disponibili diverse funzionalità, attive per impostazione predefinita. Ad esempio, per quanto riguarda Tableau Desktop, gli aggiornamenti automatici dei prodotti o la possibilità di salvare automaticamente le cartelle di lavoro dell’utente sono inclusi nell’installazione. Ma potrebbero esserci funzionalità a cui non vuoi che gli utenti abbiano accesso, come la possibilità di caricare file e i log di crash dump (ovvero i file relativi a un arresto anomalo). Come amministratore puoi disattivare alcune di queste funzioni.

Per Windows, puoi anche configurare i contenuti personalizzati da mostrare nel riquadro Individua, sostituire le cartelle di lavoro acceleratore predefinite con cartelle di lavoro personalizzate e disattivare alcune funzionalità durante l’installazione. Per un elenco di queste funzionalità, consulta [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#installer_properties) in Installare Tableau Desktop e Tableau Prep Builder dalla riga di comando.

Per Mac, puoi configurare i contenuti personalizzati per il riquadro Individua, sostituire le cartelle di lavoro acceleratore predefinite con cartelle di lavoro personalizzate o disattivare alcune funzionalità solo dopo l’installazione. Per configurare contenuti personalizzati per il riquadro Individua, sostituire le cartelle di lavoro di esempio con cartelle di lavoro personalizzate o modificare le impostazioni dopo l’installazione (sia per Windows che per Mac), puoi modificare il Registro di sistema o il file `.plist` e quindi riavviare l’applicazione per visualizzare le modifiche.

Per implementare le modifiche sui computer remoti, puoi esportare le impostazioni dal file di registro (Windows) o .plist (Mac), modificare le impostazioni che desideri disattivare e quindi utilizzare il file modificato per creare uno script automatico che invii gli aggiornamenti a ogni computer su cui è installato Tableau Desktop.

> [!IMPORTANT]
> 
> **Importante**: effettua sempre un backup del file del Registro di sistema prima di apportare modifiche. Modificare il registro di Windows in modo errato può avere effetti dannosi sul computer.

## Impostare la lingua di visualizzazione (facoltativo)

Quando esegui per la prima volta Tableau Desktop o Tableau Prep Builder, vengono riconosciute le impostazioni locali del computer tramite l’impostazione Impostazioni locali utente e viene utilizzata la lingua appropriata, se supportata. In caso di utilizzo di una lingua non supportata, per impostazione predefinita l’applicazione viene mostrata in lingua inglese.

Per Tableau Prep Builder, il formato di visualizzazione dei numeri e delle date si basa sulle impostazioni locali del sistema operativo del computer su cui è installata l’applicazione. Per Tableau Desktop puoi configurare la formattazione della data e dei numeri per le cartelle di lavoro. Per maggiori informazioni, vedi [Lingua e località](https://help.tableau.com/current/pro/desktop/it-it/workbook_language.htm) nella Guida utente Tableau.

Per configurare Tableau Desktop o Tableau Prep Builder in modo da visualizzare l’interfaccia utente (menu, messaggi, ecc.) in una lingua diversa, procedere come segue, quindi riavviare l’applicazione per rendere effettiva la modifica.

1. Seleziona Guida nel menu principale.
2. Seleziona Scegli lingua.
3. Seleziona la lingua dall’elenco.

## Cambiare la posizione di Repository personale di Tableau (facoltativo)

Durante l’installazione, Tableau Desktop e Tableau Prep Builder creano automaticamente una struttura di cartelle My Tableau <applicazione> Repository nella cartella dei documenti sul computer. Se desideri spostare questa repository in un’altra posizione, ad esempio perché è necessario disporre di dati in un server di rete anziché nel computer locale, puoi specificare una nuova posizione e puntare Tableau Desktop o Tableau Prep Builder nella nuova cartella.

Si applicano le seguenti regole quando si imposta una nuova posizione per la repository:

- La nuova cartella deve essere una directory.
- Devi disporre delle autorizzazioni necessarie per poter scrivere nella nuova cartella.
- La nuova cartella non può essere posizionata nella struttura esistente della cartella repository personale di Tableau.

**Nota**: la modifica della posizione della repository non sposta i file contenuti nella repository originale. Verrà invece creato un nuovo repository in cui potrai archiviare i file.

1. Apri Tableau Desktop oppure Tableau Prep Builder.
2. Dal menu principale, seleziona File \>Posizione della repository.
3. Nella finestra di dialogo Selezionare cartella repository, seleziona una nuova cartella che fungerà da nuova posizione della repository.
4. Riavvia l’applicazione per utilizzare la nuova repository.

## Configurare il riquadro Individua per mostrare contenuti personalizzati (solo Tableau Desktop)

Per impostazione predefinita, Tableau fornisce informazioni quali collegamenti a risorse di formazione, post di blog e viste pubbliche nel riquadro Individua di Tableau Desktop per aiutare gli utenti a iniziare a utilizzare Tableau. Il riquadro Individua viene visualizzato all’avvio ed è sempre presente nella pagina iniziale, in modo da rendere tali collegamenti e informazioni sempre disponibili per gli utenti.

![Riquadro individua di Tableau.](/tableau/current/it-it/desktopdeploy/it-it/Img/custom_discover_pane1.png)

Puoi tuttavia utilizzare il riquadro Individua per mostrare contenuti specifici per la tua organizzazione. A tale scopo, puoi creare una tua pagina Web per il contenuto ospitata su un server Web specificato tramite un URL abilitato per https, quindi utilizzare la chiave DiscoverPane e un valore DiscoverPaneURL per sostituire il contenuto predefinito fornito da Tableau con il contenuto della pagina Web personalizzata.

**Nota:** per risultati ottimali, non utilizzare pagine Web che includono javascript o reindirizzamenti.

![Riquadro individua di Tableau.](/tableau/current/it-it/desktopdeploy/it-it/Img/custom_discover_pane2.png)

Per aiutarti a iniziare rapidamente, Tableau Desktop contiene un [modello](https://github.com/tableau/discover-pane-template) con lo stesso layout del riquadro Individua fornito da Tableau. È sufficiente scaricare il modello e sostituire i collegamenti con contenuti personalizzati. Il modello include una sezione per le metriche, la struttura del layout e i collegamenti ai contenuti.

### Windows

Puoi configurare il riquadro Individua in modo da puntare alla tua pagina Web personalizzata durante l’installazione tramite la riga di comando, aggiungendo la proprietà `DISCOVERPANEURL="<https://YourWebPage.com>"` alla riga di comando. Se desideri configurare il riquadro Individua per utilizzare i contenuti personalizzati una volta completata l’installazione, procedi come segue. Riavvia l’applicazione per visualizzare le modifiche.

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`).
3. Passa al seguente percorso del Registro di sistema:
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Ad esempio: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2020.1`
4. Fai clic con il pulsante destro del mouse sulla tua versione di Tableau, seleziona Nuovo > Chiave e denomina la chiave DiscoverPane.
5. Nel riquadro destro della nuova chiave DiscoverPane fai clic con il pulsante destro del mouse e seleziona Nuovo > Valore stringa, quindi denominalo DiscoverPaneURL.
6. Fai clic con il pulsante destro del mouse sul nuovo valore stringa DiscoverPaneURL e seleziona Modifica. Nella finestra di dialogo Modifica stringa, nel campo Dati valore, inserisci l’URL della tua pagina Web personalizzata. I contenuti devono essere ospitati utilizzando un URL abilitato per https. L’utilizzo di un URL abilitato per http non è supportato.
    
     Ad esempio, `https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`.
    
    ![Editor del registro di sistema che visualizza directory e impostazioni per vari software, tra cui Tableau.](/tableau/current/it-it/desktopdeploy/it-it/Img/custom_discover_pane_Regedit.png)
7. Per ripristinare il contenuto predefinito di Tableau Desktop nel riquadro Individua, modifica il valore di DiscoverPaneURL e cancella l’URL della pagina Web personalizzata inserita, lasciando vuoto il campo Dati valore. Dopo il riavvio di Tableau Desktop, il riquadro Individua mostrerà il contenuto predefinito di Tableau.

### Mac

Modifica il file /Users/<utente locale>/Library/Preferences/com.tableau.Tableau-<versione>.plist aggiungendo una chiave DiscoverPane e un valore DiscoverPaneURL. Riavvia l’applicazione per visualizzare le modifiche.

1. Imposta il valore sull’URL personalizzato eseguendo il seguente comando dal prompt dei comandi del Terminale. Utilizza le stesse lettere maiuscole e minuscole indicate di seguito.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL <https://YourWebPageURL>`
    
    Ad esempio, in Tableau Desktop 2020.1, utilizza il seguente comando:
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`
2. Per ripristinare il contenuto predefinito di Tableau Desktop nel riquadro Individua, esegui questo comando:
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL " "`
    
    Dopo il riavvio di Tableau Desktop, il riquadro Individua mostrerà il contenuto predefinito di Tableau.

## Sostituire le cartelle di lavoro acceleratore con cartelle di lavoro personalizzate (solo Tableau Desktop)

Per impostazione predefinita, Tableau fornisce tre acceleratori compressi per aiutare gli utenti a esplorare Tableau. Prima della versione 2022.2, questi acceleratori erano chiamati cartelle di lavoro di esempio. A partire dalla versione 2021.3, puoi creare fino a 5 cartelle di lavoro compresse destinate agli specifici utenti e sostituire gli acceleratori forniti da Tableau nella sezione Acceleratori della pagina iniziale con le tue cartelle di lavoro personalizzate.

**Nota**: durante l’installazione di Tableau Server, puoi scegliere di includere cartelle di lavoro di esempio nel sito predefinito. Se hai selezionato l’opzione Includi esempi durante l’installazione, puoi pubblicare cartelle di lavoro di esempio personalizzate da Tableau Desktop nel progetto Campioni Tableau sul server.

![Acceleratori di Tableau presentati nella pagina Connetti.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_custom_samples.png)

Le cartelle di lavoro di esempio personalizzate devono soddisfare i seguenti requisiti:

- Puoi includere un massimo di 5 cartelle di lavoro di esempio contemporaneamente.
- Sono supportati solo i file di cartelle di lavoro compresse (.twbx).
- Le cartelle di lavoro devono essere archiviate nella directory su un computer locale a cui sia Tableau che l’utente hanno accesso in lettura. Le directory di rete non sono supportate.
- I nomi dei file delle cartelle di lavoro non possono contenere i caratteri ', ", <, > o &.

**Nota**: gli esempi personalizzati non vengono mantenuti durante l’upgrade a una nuova versione di rilascio (ad esempio 2021.4). Dovrai specificare il percorso dei file per i tuoi esempi personalizzati durante l’installazione dell’upgrade tramite la riga di comando oppure modificare il Registro di sistema (Windows) o il file .plist (MacOS) dopo l’upgrade.

### Prima di iniziare

**Windows e Mac**

Crea una directory sul tuo computer locale in cui sono archiviati gli esempi e aggiungi fino a 5 file di cartelle di lavoro (.twbx) di esempio.

È possibile sostituire i file delle cartelle di lavoro in base alle esigenze, ma al massimo possono essere visualizzate 5 cartelle di lavoro nella pagina iniziale. Per informazioni sulla sostituzione delle cartelle di lavoro personalizzate, consulta [Gestire cartelle di lavoro personalizzate](#manage_custom_samples).

### Windows

**Dalla riga di comando**

Durante l’installazione dalla riga di comando, aggiungi la proprietà `CUSTOMSAMPLESDIR="path to directory"`.

Ad esempio: `tableauDesktop-64bit-2021-3-0.exe /quiet /norestart ACCEPTEULA=1 CUSTOMSAMPLESDIR="C:\Users\mkim\Documents\My Tableau Repository\CustomSamples"`

All’avvio di Tableau Desktop, dovresti visualizzare i tuoi esempi personalizzati nella pagina iniziale.

**Dal Registro di sistema dopo l’installazione**

Per configurare la directory degli esempi personalizzati al termine dell’installazione, procedi come segue. Riavvia l’applicazione per visualizzare le modifiche.

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`).
3. Passa al seguente percorso del Registro di sistema:
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Ad esempio: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2021.3`
4. Crea una nuova cartella denominata Samples. Fai clic con il pulsante destro del mouse sulla cartella della versione di Tableau, seleziona Nuovo > Chiave, quindi rinomina la nuova cartella.
    
    ![Menu della versione di Tableau che mostra le opzioni per creare una nuova chiave.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_custom_samples1.png)
5. Fai clic con il pulsante destro del mouse sulla nuova cartella Samples creata, seleziona Nuovo > Valore stringa e denominalo CustomSamplesDir.
    
    ![Menu a discesa con opzioni come “Nuovo”, “Trova...” ed “Elimina”.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_custom_samples2.png)
6. Fai clic con il pulsante destro del mouse sul nuovo valore stringa CustomSamplesDir e seleziona Modifica. Quindi, nella finestra di dialogo Modifica stringa, inserisci nel campo Dati valore il percorso completo del file di Windows nella directory che hai impostato in precedenza.
    
    ![Finestra dell’editor del registro di sistema che mostra una gerarchia di cartelle e file.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_custom_samples3.png)
7. Riavvia Tableau Desktop per visualizzare le modifiche. La sezione è ora intitolata Le tue cartelle di lavoro personalizzate.
    
    ![Pagina di connessione di Tableau con cartelle di lavoro personalizzate.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_custom_samples4.png)
8. Per ripristinare il contenuto predefinito di Tableau Desktop, modifica il valore di CustomSamplesDir e cancella il percorso di directory inserito, lasciando vuoto il campo Dati valore. Dopo il riavvio di Tableau Desktop, la sezione Acceleratori della pagina iniziale mostrerà il contenuto predefinito di Tableau.

### Mac

Modifica il file /Users/<utente locale>/Library/Preferences/com.tableau.Tableau-<versione>.plist aggiungendo una chiave Samples.CustomSamplesDir e il valore del percorso di directory di esempio. Riavvia l’applicazione per visualizzare le modifiche.

1. Imposta il valore sulla directory degli esempi personalizzati eseguendo questo comando dal prompt dei comandi del Terminale. Utilizza le stesse lettere maiuscole e minuscole indicate di seguito.
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir <your directory path>`
    
    Ad esempio, in Tableau Desktop 2021.3, utilizzare il seguente comando:
    
    `defaults write com.tableau.Tableau-2021.3.0 Samples.CustomSamplesDir "/Users/mkim/Documents/My Tableau Repository/CustomSamples"`
2. Per ripristinare il contenuto predefinito di Tableau Desktop, esegui questo comando:
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir " "`
    
    Dopo il riavvio di Tableau Desktop, la sezione Acceleratori della pagina iniziale mostrerà il contenuto predefinito di Tableau.

### Gestire cartelle di lavoro personalizzate

Dopo aver aggiunto cartelle di lavoro di esempio personalizzate a Tableau Desktop, quando apri l’applicazione per la prima volta, un file custom.manifest e immagini di anteprima dei fogli di lavoro vengono generati automaticamente nella cartella degli esempi personalizzati che hai creato.

Quando si sostituiscono le cartelle di lavoro di esempio personalizzate con nuove cartelle di lavoro, sarà necessario eliminare il file custom.manifest in modo che possa essere generato un nuovo file. L’eliminazione delle immagini di anteprima dei fogli di lavoro è facoltativa.

![Finestra che mostra un elenco di file, tra cui un documento e diversi grafici a linee.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_custom_samples5.png)

1. Passa alla cartella degli esempi personalizzati nella directory locale.
2. Elimina il file custom.manifest.
3. Elimina o sposta le cartelle di lavoro e qualsiasi immagine di anteprima dei fogli di lavoro (facoltativo) per tali cartelle di lavoro dalla cartella degli esempi personalizzati.
4. Aggiungi le nuove cartelle di lavoro compresse (.twbx) alla cartella degli esempi personalizzati.
5. Riavvia l’applicazione.

## Disattiva gli aggiornamenti del prodotto

La funzione Aggiornamenti del prodotto consente agli utenti di ricevere automaticamente gli aggiornamenti del prodotto o di cercare e installare gli aggiornamenti di manutenzione non appena sono disponibili. Per disattivare gli aggiornamenti del prodotto dopo l’installazione di Tableau Desktop, è necessario aggiornare la chiave `AutoUpdateAllowed` nel registro di sistema (Windows) o nel file `.plist` (Mac) per ogni computer su cui è installato Tableau.

### Windows

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`).
3. Imposta la chiave di registro `AutoUpdateAllowed` su `0`. La seguente tabella elenca la posizione della chiave per i diversi prodotti.

<table><tbody><tr><td style="font-weight: bold;">Prodotto</td><td style="font-weight: bold;">Posizione (Windows e Tableau a 64 bit)</td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Public <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p>Tableau Reader</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Reader <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr></tbody></table>

Per abilitare nuovamente gli aggiornamenti del prodotto, segui la stessa procedura impostando la chiave di registro su `1` invece che su `0`.

### Mac

Esegui uno dei seguenti comandi dal prompt dei comandi del terminale.

<table><thead><tr><th>Prodotto</th><th>Comando</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><code>defaults write com.tableau.Tableau-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code><p>Ad esempio, in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 2019.1, utilizza il seguente comando:</p><p><code>defaults write com.tableau.Tableau-2019.1 AutoUpdate.AutoUpdateAllowed "0"</code></p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td><td><code>defaults write com.tableau.Tableau-Public-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr><tr><td>Tableau Reader</td><td><code>defaults write com.tableau.Tableau-Reader-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr></tbody></table>

Per abilitare nuovamente gli aggiornamenti del prodotto, esegui lo stesso comando ma specifica `1` invece di `0`.

## Disattivare il ripristino dei file

La funzionalità di ripristino dei file consente a Tableau Desktop e Tableau Prep Builder (versione 2020.3.3 e successive) di salvare le cartelle di lavoro o i file di flusso dell’utente, in modo che il lavoro svolto non vada perso nel caso di un arresto imprevisto dell’applicazione. Quando l’utente riapre Tableau, viene visualizzata una finestra di dialogo con un elenco dei file recuperati da cui effettuare una selezionare. L’utente può aprire i file ripristinati e continuare da dove il lavoro si è interrotto oppure può eliminare i file non più necessari. Se eliminano i file, le modifiche effettuate dopo l’ultimo salvataggio vengono eliminate.

Se vengono eliminati tutti i file ripristinati nell’elenco per Tableau Desktop o dalla cartella Recovered Flows per Tableau Prep Builder, la finestra di dialogo di ripristino non verrà più visualizzata fino a quando non verranno generati nuovi file ripristinati.

La funzionalità per il ripristino dei file è abilitata per impostazione predefinita. Se desideri disabilitarla, puoi modificare l’impostazione per la proprietà `AUTOSAVE` (Tableau Desktop) o l’impostazione maestro.appSettings.autosave (Tableau Prep Builder). Fai clic sulla scheda del prodotto per visualizzare la procedura per disattivare il ripristino dei file.

Quando si disattiva la funzionalità di ripristino dei file, l’opzione di menu Abilita salvataggio automatico non sarà disponibile per l’utente. Se desideri riattivare la funzionalità dopo l’installazione, puoi distribuire un aggiornamento del Registro di sistema (o un file .plist per Mac) per modificare l’impostazione della proprietà `AUTOSAVE` per ogni computer in cui è installato Tableau. Per maggiori informazioni su come controllare questa impostazione durante l’installazione dalla riga di comando, consulta [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#installer_properties).

Per disattivare il ripristino dei file dopo l’installazione di Tableau Desktop, è necessario aggiornare la chiave `AutosaveAllowed` nel registro di sistema (Windows) o nel file `.plist` (Mac) per ogni computer su cui è installato Tableau.

### Windows

1. Come amministratore del computer su cui è installato Tableau Desktop, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`).
3. Imposta la chiave di registro `AutosaveAllowed` su `0`.
    
    Posizione della chiave del Registro di sistema: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Autosave`

Per abilitare nuovamente il ripristino dei file, segui la stessa procedura impostando la chiave di registro `AutosaveAllowed` su `1` invece che su `0`.

### Mac

Esegui il seguente comando dal prompt dei comandi del terminale.

`defaults write com.tableau.Tableau-_<version>_ Autosave.AutosaveAllowed "0"`

Ad esempio, in Tableau Desktop 2020.3, utilizzare il seguente comando:

`defaults write com.tableau.Tableau-2020.3 Autosave.AutosaveAllowed "0"`

Per abilitare nuovamente il ripristino dei file, esegui lo stesso comando ma specifica `Autosave.AutosaveAllowed "1"` invece di `"0"`.

Durante l’installazione, puoi disattivare la funzionalità di ripristino dei file dalla riga di comando (Windows) o deselezionando la casella di controllo Abilita il ripristino dagli arresti anomali nel passaggio Tipo di installazione nella sezione relativa all’installazione personalizzata (MacOS). Per informazioni su come disattivare la funzionalità di ripristino dei file durante l’installazione, consulta [Prima di iniziare](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm#Install).

Per attivare o disattivare la funzionalità di ripristino dei file dopo l’installazione di Tableau Prep Builder, è necessario modificare la proprietà per l’impostazione `maestro.appSettings.autosave` per ogni computer in cui è installato Tableau Prep Builder.

### Windows

1. In qualità di amministratore del computer in cui è installato Tableau Prep Builder, passa alla cartella app. Ad esempio:
    
    `C:\Program Files\Tableau\Tableau Prep Builder 2020.3\resources\app`
2. Nella cartella app apri il file `application.properties`.
3. Imposta `maestro.appSettings.autosave=false`

Per abilitare nuovamente il ripristino dei file, segui la stessa procedura ma imposta `maestro.appSettings.autosave=true`.

### Mac

1. Vai a `/Library/Application Support/Tableau Prep Builder/`
2. Apri il file `application.properties` in un editor di testo.
3. Cambia `maestro.appSettings.autosave=true` in `maestro.appSettings.autosave=false`
4. Salva le modifiche che hai apportato e chiudi il file.

Per abilitare nuovamente il ripristino dei file, segui la stessa procedura ma cambia `maestro.appSettings.autosave=false` in `maestro.appSettings.autosave=true`.

## Disattivare la reportistica di utilizzo

Tableau raccoglie dati che ci aiutano a capire come vengono utilizzati i nostri prodotti in modo da poter migliorare le caratteristiche esistenti e svilupparne di nuove. Tutti i dati sull’utilizzo vengono raccolti e trattati in conformità con l’[Informativa sulla privacy di Tableau](https://www.salesforce.com/company/privacy/). Se non desideri partecipare a questa opzione, puoi disattivarla durante l’installazione o in un secondo momento.

Per informazioni sui tipi di dati raccolti, consulta l’[Informativa sulla privacy di Tableau](https://www.tableau.com/it-it/product-usage-data).

Se non acconsenti, puoi disattivare questa opzione deselezionando la casella di controllo corrispondente durante l’installazione o tramite riga di comando (Windows), aggiungendo una riga che includa la proprietà `SENDTELEMETRY="0"`.

Per informazioni sulla disattivazione di questa opzione nell’interfaccia utente, vedei [Eseguire l’installazione dall’interfaccia utente](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm). Per informazioni sulla disabilitazione di questa opzione dalla riga di comando, vedi [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#Installer_options).

Anche quando disabiliti l’invio dei dati di utilizzo del prodotto, alcuni dati di base sul prodotto vengono inviati a Tableau. Se non vuoi inviare a Tableau i dati di base sul prodotto, puoi anche disabilitare questa opzione. Per maggiori informazioni, consulta [Dati di base sul prodotto](https://help.tableau.com/current/desktopdeploy/it-it/usage_data_basic_product_data.htm).

Per disattivare questa opzione dopo l’installazione, effettua una delle operazioni seguenti:

### Dal prodotto

1. Apri Tableau Desktop
2. Dal menu superiore, seleziona Guida \>Impostazioni e prestazioni.
3. Fai clic su Non inviare dati sull’utilizzo del prodotto.
    
    ![Sottomenu Impostazioni e prestazioni con l’opzione per disattivare la condivisione dei dati di utilizzo del prodotto.](/tableau/current/it-it/desktopdeploy/it-it/Img/prep_usage_data_optout.png)

### Dal registro di sistema

Per disattivare la reportistica di utilizzo a livello di sistema, segui le istruzioni relative al tuo sistema operativo.

**Windows**

Apri un prompt dei comandi ed esegui il seguente comando:

`REG ADD "HKLM\Software\Tableau\<Tableau Version>\Telemetry" /v TelemetryEnabled /t REG_DWORD /d 0`

In alternativa, segui questi passaggi:

1. Come amministratore del computer su cui è installato Tableau Desktop, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`).
3. Imposta la chiave di registro `TelemetryEnabled` su `0`.
    
    Posizione della chiave del Registro di sistema: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Telemetry`

Per abilitare nuovamente la reportistica di utilizzo, segui la stessa procedura impostando la chiave di registro su `1` invece che su `0`.

Mac

Esegui il seguente comando dal prompt dei comandi del terminale.

`defaults write com.tableau.Tableau-_<version>_ Telemetry.TelemetryEnabled "0"`

Ad esempio, in Tableau Desktop 2019.4, utilizza il seguente comando:

`defaults write com.tableau.Tableau-2019.4 Telemetry.TelemetryEnabled "0"`

Per abilitare nuovamente la reportistica di utilizzo, esegui lo stesso comando ma specifica `1` invece di `0`.

Per disattivare questa opzione dopo l’installazione, effettua una delle operazioni seguenti:

### Dal prodotto

1. Apri Tableau Prep Builder come amministratore.
    
    - **Windows**: fai clic con il pulsante destro del mouse sull’applicazione e seleziona Esegui come amministratore.
    - **MacOS**: dal prompt dei comandi del terminale, esegui `sudo /Applications/Tableau\ Prep\ Builder\ <version>.app/Contents/MacOS/Tableau\ Prep\ Builder`.
2. Dal menu superiore, seleziona Guida \>Impostazioni e prestazioni.
3. Fai clic su Non inviare dati sull’utilizzo del prodotto.
    
    **Nota**: nella versione 2019.3.2 e precedenti, fai clic su Condividi dati di utilizzo per migliorare Tableau Prep Builder per eliminare il segno di spunta.
    
    ![Sottomenu Impostazioni e prestazioni con l’opzione per disattivare la condivisione dei dati di utilizzo del prodotto.](/tableau/current/it-it/desktopdeploy/it-it/Img/prep_usage_data_optout.png)

#### Dal file delle proprietà

**Windows**

1. Accedi alla cartella dell’app nella directory in cui è installato Tableau Prep Builder. Ad esempio: `C:\Program Files\Tableau\Tableau Prep Builder <version>\resources\app`
2. Apri il file telemetryConfig.properties in un editor di testo.
3. Cambia `maestro.telemetry.enabled=true` in `maestro.telemetry.enabled=false`
4. Salva le modifiche che hai apportato e chiudi il file.

**Mac**

Per Mac, questa impostazione è specifica dell’utente. Questa impostazione non si applica agli altri utenti del sistema, a meno che non reinstallino l’applicazione.

1. Vai a `~/Library/Application Support/Tableau Prep Builder/`
2. Apri il file telemetryConfig.properties in un editor di testo.
3. Cambia `maestro.telemetry.enabled=true` in `maestro.telemetry.enabled=false`
4. Salva le modifiche che hai apportato e chiudi il file.

## Disattivare la reportistica degli errori

Se Tableau Desktop o Tableau Prep Builder hanno un problema e si arrestano in modo imprevisto, vengono generati registri e file di arresto anomalo e inseriti nella cartella Registri all’interno del repository My Tableau o My Tableau Prep Builder. Questa opzione è attivata per impostazione predefinita.

I dati contenuti in questi file possono includere informazioni specifiche sul computer, un’istantanea del contenuto della memoria al momento dell’arresto (come ad esempio dettagli sull’attività dell’applicazione, informazioni sulla connessione dati, azioni intraprese dall’utente o dati in lavorazione in Tableau) e informazioni sul cliente.

Se l’azienda è soggetta alle normative sulla privacy dei dati, è possibile disabilitare questa opzione. Per disattivare questa opzione per Tableau Desktop, è necessario completare fasi diverse rispetto a Tableau Prep Builder. Fai clic sulle schede seguenti per visualizzare le istruzioni relative all’applicazione.

Per Tableau Desktop, alla successiva apertura dell’applicazione viene visualizzata una finestra di dialogo che consente all’utente di eseguire una delle azioni seguenti:

- Caricare i file di crash.
- Rifiutare di caricare i file di crash.
- Rinunciare in modo permanente al caricamento dei file di crash.

Se l’utente carica i file, questi vengono compressi in un pacchetto crittografato tramite una chiave RSA a 2048 bit e inviati a Tableau in modo che un ingegnere possa analizzare e identificare i problemi che hanno causato l’arresto anomalo.

Il pacchetto crittografato include:

- I file di crash dump (.dmp)
- I file log degli errori relativi al crash (.log)
- I file manifest relativi al crash (.maifest)

Se la tua organizzazione è soggetta alle norme sulla privacy dei dati, puoi disattivare la visualizzazione di questo prompt modificando il registro di sistema (Windows) o eseguendo uno script (Mac) su ogni desktop per impedire agli utenti di caricare i file e i log di crash dump.

### Windows

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`)
3. Imposta la chiave di registro `CrashReportUpload` su `2`.
    
    Posizione della chiave del Registro di sistema: `HKEY_CURRENT_USER\Software\Tableau\_<version>_\Prompts`

### Mac

Esegui il seguente comando dal prompt dei comandi del terminale:

`defaults write com.tableau-<TABLEAU VERSION>.plist Prompts.CrashReportUpload -string 2`

Ad esempio, in Tableau Desktop 2019.1, utilizza il seguente comando:

`defaults write com.tableau.Tableau-2019.1.plist Prompts.CrashReportUpload -string 2`

Per Tableau Prep Builder su Windows, è possibile disattivare l’opzione per la segnalazione errori durante l’installazione, deselezionando la casella di controllo Abilita la generazione di report di errore nella finestra di dialogo Personalizza o dalla riga di comando, includendo la proprietà `CRASHDUMP="0"`.

Per disattivare questa opzione dopo l’installazione, è necessario aggiungere la riga `maestro.enable_fault_reporting=false` alla sezione delle proprietà dell’applicazione del file application.properties.

Questo file si trova in `C:\Program Files\Tableau\<Tableau Prep Builder version>\resources\app` .

## Disattivare gli oggetti pagina Web per le dashboard (solo Tableau Desktop)

Gli oggetti pagina Web visualizzano URL di destinazione in una sezione di una dashboard. Durante l’installazione, consulta [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#installer_properties) per disabilitare la visualizzazione degli URL in questi oggetti. Dopo l’installazione, esegui questa procedura.

### Windows

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`)
3. Imposta la chiave di registro `WebViewToggleWebZonesEnabled` su `0`.
    
    Posizione della chiave del Registro di sistema: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\_<version>_\Settings`

### Mac

Esegui il seguente comando dal prompt dei comandi del terminale.

`defaults write /Library/Preferences/com.tableau.Tableau-<version>.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Ad esempio, in Tableau Desktop 2020.4, utilizza il seguente comando:

`defaults write /Library/Preferences/com.tableau.Tableau-2020.4.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Per abilitare nuovamente gli oggetti pagina Web, esegui lo stesso comando ma specifica `-integer 1` invece di `-integer 0`.

## Disabilitare le estensioni di dashboard e di visualizzazione (solo Tableau Desktop)

Le estensioni di dashboard e di visualizzazione espandono le funzionalità di dashboard e visive native di Tableau tramite applicazioni Web create da Tableau e sviluppatori di terze parti.

Tableau supporta due standard per le estensioni: estensioni attendibili di Tableau, che vengono eseguite su server Web di Tableau e sottoposte a revisioni condotte da Tableau prima di essere distribuite, ed estensioni abilitate alla rete, che vengono eseguite su server Web di terze parti. Le estensioni abilitate alla rete supportano scenari che includono casi in cui le estensioni sono ospitate direttamente all’interno della rete locale oppure sono ospitate da un servizio di terze parti non Tableau esterno alla rete locale, ad esempio un servizio di produzione fornito da uno sviluppatore partner. Per ulteriori informazioni sulle estensioni di dashboard e di visualizzazione, consulta [Utilizzare le estensioni di dashboard](https://help.tableau.com/current/pro/desktop/it-it/help.htm#dashboard_extensions.htm) e [Aggiungere estensioni di visualizzazione al foglio di lavoro](https://help.tableau.com/current/pro/desktop/it-it/viz_extensions.htm). Per maggiori informazioni sulle opzioni di distribuzione, consulta [Sicurezza delle estensioni - Procedure consigliate per la distribuzione](https://help.tableau.com/current/server/it-it/security_extensions.htm).

Le estensioni sono abilitate per impostazione predefinita, consentendo in tal modo l’utilizzo delle estensioni attendibili di Tableau e delle estensioni abilitate alla rete su Tableau Desktop. Le estensioni attendibili di Tableau vengono eseguite automaticamente, mentre quelle abilitate alla rete richiedono l’autorizzazione utente prima di essere eseguite.

Se desideri disabilitare le estensioni durante l’installazione, imposta le proprietà seguenti. Per maggiori informazioni, consulta [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#installer_properties).

- `DISABLEEXTENSIONS="1"`: disabilita tutti i tipi di estensione.
- `DISABLENETWORKEXTENSIONS`\="1": disabilita solo le estensioni abilitate alla rete.
- `DISABLESANDBOXEXTENSIONS`\="1": disabilita solo le estensioni in modalità sandbox ospitate da Tableau.
- `DISABLETABTRUSTEDEXTENSIONS` ="1": disabilita solo le estensioni create da Tableau e ospitate da Tableau.
- `DISABLE3PTRUSTEDEXTENSIONS` ="1": disabilita solo le estensioni create da partner attendibili di Tableau e ospitate da Tableau.
    
    Con queste configurazioni verrà disabilitato l’uso di estensioni o tipi specifici di estensioni per l’installazione di Tableau Desktop. Gli utenti continueranno a visualizzare le opzioni per caricare le estensioni di dashboard e di visualizzazione e avranno accesso a Tableau Exchange, ma Tableau Desktop bloccherà l’utilizzo delle estensioni in base alle configurazioni applicate.

### Disabilitare tutte le estensioni dopo l’installazione

Per disabilitare tutte le estensioni dopo l’installazione, modifica il Registro di sistema (Windows) o esegui uno script (MacOS) su ogni desktop utilizzando le istruzioni seguenti.

#### Windows

1. Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.
2. Apri l’editor del registro di sistema (`regedit.exe`)
3. Imposta la chiave di registro `DisableExtensions` su 1.
    
    Posizione della chiave del Registro di sistema: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\DisableExtensions`

#### Mac

Esegui il seguente comando dal prompt dei comandi del terminale:

`defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableExtensions "1"`

Ad esempio, in Tableau Desktop 2019.4, utilizza il seguente comando:

`defaults write com.tableau.tableau-2019.4.plist Settings.Extensions.DisableExtensions "1"`

### Disabilitare tipi specifici di estensioni dopo l’installazione

A partire da Tableau Desktop 2025.3, gli amministratori desktop possono abilitare e disabilitare tipi specifici di estensioni dopo l’installazione. Modifica il Registro di sistema (Windows) o esegui uno script (MacOS) su ogni desktop utilizzando le istruzioni seguenti.

#### Windows

Come amministratore del computer su cui è installato Tableau, esegui un backup del file di registro prima di apportare modifiche.

Apri l’editor del Registro di sistema (regedit.exe).

Aggiorna una delle seguenti chiavi del Registro di sistema impostandola su 1 per disabilitarne l’uso per ogni tipo di estensione:

- `DISABLENETWORKEXTENSIONS`\="1": disabilita solo le estensioni abilitate alla rete.
- `DISABLESANDBOXEXTENSIONS`\="1": disabilita solo le estensioni in modalità sandbox ospitate da Tableau.
- `DISABLETABTRUSTEDEXTENSIONS` \="1": disabilita solo le estensioni create da Tableau e ospitate da Tableau.
- `DISABLE3PTRUSTEDEXTENSIONS` \="1": disabilita solo le estensioni create da partner attendibili di Tableau e ospitate da Tableau.

Posizione della chiave del Registro di sistema: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\`

#### Mac

Esegui uno dei seguenti comandi dal prompt dei comandi del terminale:

- Per disabilitare solo le estensioni abilitate alla rete:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableNetworkExtensions` "1"
- Per disabilitare solo le estensioni in modalità sandbox ospitate da Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableSandboxExtensions` "1"
- Per disabilitare solo le estensioni create da Tableau e ospitate da Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableTabTrustedExtensions` "1"
- Per disabilitare solo le estensioni create da partner attendibili di Tableau e ospitate da Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.Disable3PTrustedExtensions` "1"

Ad esempio, per disabilitare l’uso delle sole estensioni abilitate alla rete in un Mac con Tableau Desktop 2025.3, utilizza questo comando:

`defaults write com.tableau.tableau-2025.3.plist Settings.Extensions.DisableNetworkExtensions` "1"

## Modificare il percorso della cartella dei log

Per modificare il percorso predefinito della cartella dei log in Tableau Desktop, consulta l’articolo della Knowledge Base [Modificare il percorso della cartella dei log in Tableau Desktop](https://help.salesforce.com/s/articleView?id=005166930&type=1) (in inglese).