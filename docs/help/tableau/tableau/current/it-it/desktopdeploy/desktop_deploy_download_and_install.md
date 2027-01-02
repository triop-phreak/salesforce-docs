---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7305796526483a9f33969cd67dd3c42569e473646944616cb9fe263427f7fc0b
title: Eseguire l’installazione dall’interfaccia utente
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6719d7dca26e06d930d1ef4c06dffb710a25e7b9a3c51890a64a9264c200abe6
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Eseguire l’installazione dall’interfaccia utente

Gli articoli in questa sezione descrivono come installare Tableau Desktop o Tableau Prep Builder dall’interfaccia utente. Sono anche incluse le istruzioni per l’installazione di Tableau Desktop Public Edition, che non richiede l’attivazione.

Per informazioni su come attivare il prodotto:

- Dalla riga di comando, consulta [Eseguire l’installazione da riga di comando](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm).
- Dall’interfaccia utente, consulta [Registrazione e attivazione dall’interfaccia utente](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_activate_license.htm).

**Nota**: se stai effettuando l’aggiornamento, consulta [Upgrade di Tableau Desktop e Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_upgrade.htm) per informazioni sulla preparazione di un aggiornamento.

Durante l’installazione, Tableau configura le impostazioni predefinite per la lingua di visualizzazione e la posizione della repository. Puoi modificare queste impostazioni al termine dell’installazione. Tableau abilita alcune funzionalità per impostazione predefinita come report sull’utilizzo o aggiornamenti automatici del prodotto (solo Tableau Desktop). Per le informazioni su come disattivare queste funzionalità, vedi [Modificare le impostazioni di installazione dopo l’installazione](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm).

## Prima di iniziare

- **Programmi di installazione**: per informazioni su dove trovare e scaricare i programmi di installazione di Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder e Tableau Reader, consulta [Dov’è il programma di installazione?](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download.htm).
- **Compatibilità con il server**: i prodotti Tableau non vengono sempre rilasciati contemporaneamente. Quando installi una nuova versione di Tableau Desktop, assicurati che sia compatibile con Tableau Server. Consulta [Trovare e risolvere i problemi di compatibilità](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_compatibility.htm).
- **Installare Tableau Desktop e Prep sullo stesso computer**: Tableau Prep Builder è progettato per funzionare con Tableau Desktop. Consigliamo di installare Tableau Prep Builder sullo stesso computer di Tableau Desktop.
- **Non installare Tableau Prep Builder sullo stesso computer in cui è in esecuzione Tableau Server**: Tableau Server Resource Manager (SRM) non è in grado di distinguere tra il processo del server del protocollo di Tableau Server e il processo del server del protocollo di Tableau Prep Builder. Se le risorse del computer sono esaurite, SRM può terminare il processo del server del protocollo appartenente a Tableau Prep Builder che non ha alcun meccanismo di recupero.
- **Requisiti del programma di installazione di Windows**: se utilizzi uno strumento di distribuzione che richiede il programma di installazione di Windows (file `.msi`) per installare Tableau Desktop o Tableau Prep Builder, segui le istruzioni in [Estrarre ed eseguire il programma di installazione di Windows Installer (MSI)](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm#msi) per estrarre il file `.msi` dal file di installazione `.exe` di Tableau.

## Installare Tableau Desktop

1. Accedi come Amministratore al computer su cui stai installando Tableau Desktop.
2. A seconda del sistema operativo, esegui una di queste operazioni:
    
    - **Per Windows**: esegui il programma di installazione e segui le istruzioni.
    - **Per Mac**: apri il file di immagine del disco (.dmg) e fai doppio clic sul pacchetto del programma di installazione (.pkg) per avviare l’installazione.
    
    I driver per numerose origini dati non vengono installati automaticamente durante l’installazione di Tableau Desktop. Per maggiori informazioni, consulta [Driver del database](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_intro.htm#Data_source_drivers).
3. Per attivare o disattivare i report di utilizzo, esegui i seguenti passaggi per il sistema operativo in uso.
    
    Questa opzione ci permette di raccogliere i dati relativi alle modalità di utilizzo al fine di migliorare il prodotto. Per ulteriori informazioni su questa opzione e su come disattivarla dopo l’installazione, vedi [Disattivare la reportistica di utilizzo](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#usage). Per maggiori informazioni sul tipo di dati raccolti, consulta l’[Informativa sulla privacy di Tableau](https://www.tableau.com/it-it/product-usage-data).
    
    **Windows**
    
    - Per disattivare l’invio dei dati di utilizzo, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
    
    **Mac**
    
    - Nel passaggio Tipo di installazione, in basso a sinistra della procedura guidata di installazione, fai clic su Personalizza. Per disattivare l’invio dei dati di utilizzo del prodotto, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
4. (Facoltativo) In Windows, per personalizzare l’installazione, nella schermata di benvenuto Installa, fai clic su Personalizza e modifica una qualsiasi delle seguenti opzioni:
    
    **Windows**
    
    ![Finestra di installazione di Tableau 2023.2 con le opzioni di installazione personalizzate.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_win_23_2.png)
    
    - Posizione di installazione: specifica una posizione diversa per l’installazione di Tableau Desktop.
        
        **Importante**: se specifichi una directory personalizzata per la posizione di installazione e prevedi di installare versioni future in questa stessa posizione, dovrai specificare una sottocartella specifica per la versione da installare. In caso contrario dovrai prima disinstallare la versione precedente. Le installazioni affiancate di più versioni nella stessa sottodirectory non sono supportate.
    - **Creare un collegamento sul desktop**: deseleziona la casella di controllo se non desideri la creazione automatica di un collegamento sul desktop per Tableau.
    - **Creare un collegamento sul menu Start**: deseleziona la casella di controllo se non desideri la creazione automatica di un collegamento sul menu Start per Tableau.
    - Cerca aggiornamenti per Tableau: deseleziona la casella di controllo se desideri disattivare la funzione di aggiornamento del prodotto. Questa funzione controlla se ci sono aggiornamenti di manutenzione e li installa automaticamente. Disattivando questa opzione durante l’installazione disattivi anche l’opzione menu per gli utenti. Per ulteriori informazioni sulla funzione di aggiornamento del prodotto, vedi [Controllare gli aggiornamenti del prodotto per Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm).
    
    **Mac**
    
    ![Opzioni del pacchetto di installazione personalizzato di Tableau Desktop per Mac.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_mac23_2.png)
    
    - Crea un collegamento sul desktop: seleziona la casella di controllo per creare automaticamente un collegamento sul desktop per Tableau Prep Builder.
    - Non inviare dati sull’utilizzo del prodotto: seleziona la casella di controllo per rifiutare l’invio dei dati sull’utilizzo del prodotto.
    - Abilita le estensioni: deseleziona la casella di controllo per rifiutare le estensioni della dashboard per espandere le funzionalità della dashboard con l’aiuto di applicazioni Web create da Tableau e sviluppatori di terze parti.
    - Abilita estensioni abilitate alla rete: deseleziona la casella di controllo per rifiutare le estensioni del dashboard abilitate alla rete. Le estensioni di dashboard abilitate alla rete sono estensioni eseguite su server Web che possono essere posizionati all’interno o all’esterno della rete locale.
    
    **Nota**: solo il driver PostgreSQL viene installato automaticamente. Se hai bisogno di altri driver di database, puoi installarli dalla pagina [Download dei driver](https://www.tableau.com/it-it/support/drivers). Per maggiori informazioni, consulta [Driver del database](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_intro.htm#Data_source_drivers).
5. Fai clic su Installa per avviare l’installazione. In caso di difficoltà, vedi [Risoluzione dei problemi relativi all’installazione di Tableau Desktop o di Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_troubleshoot.htm).
6. Per gli ambienti Windows, se hai scelto di aggiungere un menu Start o un collegamento sul desktop, puoi avviare il prodotto dal menu Start o dal desktop. Per avviare il prodotto dall’eseguibile, vai alla directory di installazione (l’impostazione predefinita è: `C:\Program Files\Tableau\Tableau <_version_>\bin` ) e seleziona `tableau.exe` .

## Installare Tableau Prep Builder

1. Accedi come Amministratore al computer sul quale stai installando Tableau Prep Builder.
2. A seconda del sistema operativo, esegui una di queste operazioni:
    
    - **Per Windows**: esegui il programma di installazione e segui le istruzioni.
    - **Per Mac**: apri il file di immagine del disco (.dmg), quindi fai doppio clic sul pacchetto del programma di installazione (.pkg) per avviare l’installazione.
3. Quando richiesto, accetta il contratto di licenza per continuare l’installazione.
4. Per attivare o disattivare i report di utilizzo, esegui i seguenti passaggi per il sistema operativo in uso.
    
    Questa opzione ci permette di raccogliere i dati relativi alle modalità di utilizzo al fine di migliorare il prodotto. Per ulteriori informazioni su questa opzione e su come disattivarla dopo l’installazione, vedi [Disattivare la reportistica di utilizzo](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#usage). Per maggiori informazioni sul tipo di dati raccolti, consulta l’[Informativa sulla privacy di Tableau](https://www.tableau.com/it-it/product-usage-data).
    
    **Windows**
    
    - Per disattivare l’invio dei dati di utilizzo, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
    
    **Mac**
    
    - Nel passaggio Tipo di installazione, in basso a sinistra della procedura guidata di installazione, fai clic su Personalizza. Per disattivare l’invio dei dati di utilizzo del prodotto, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
5. (Facoltativo) Per personalizzare l’installazione, nella schermata di benvenuto di Windows Installa o nel passaggio Tipo di installazione per Mac, fai clic su Personalizza e modifica una delle seguenti opzioni:
    
    **Windows**
    
    ![Finestra di installazione di Tableau Prep Builder con le opzioni per personalizzare l’installazione.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - Percorso di installazione: specifica un percorso diverso per l’installazione di Tableau Prep Builder.
    - Crea un collegamento sul desktop: deseleziona la casella di controllo se non desideri creare automaticamente un collegamento sul desktop per Tableau Prep Builder.
    - Crea un collegamento nel menu Start: deseleziona la casella di controllo se non desideri aggiungere automaticamente un collegamento nel menu Start per Tableau Prep Builder
    - Abilita la generazione di report di errore: se Tableau Prep Builder ha un problema e si chiude in modo imprevisto, vengono generati i file dump e i log relativi all’arresto anomalo e vengono inseriti in My Tableau Prep Builder Repository > Logs e My Tableau Prep Builder Repository > Logs > crashdumps.
        
        Per disattivare questa opzione durante l’installazione, deseleziona questa casella di controllo durante l’installazione. Per disattivare questa opzione dopo l’installazione, vedi [Disattivare la reportistica degli errori](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#error_off).
    - > [!IMPORTANT]
        > 
        > **Importante:**Tableau Prep Builder è disponibile solo a 64 bit. Se hai già installato driver a 32 bit, dovrai installare la versione a 64 bit di tali driver per connetterti ai dati con Tableau Prep Builder.
    
    **Mac**
    
    ![Opzioni del pacchetto di installazione personalizzato di Tableau Prep Builder per Mac.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_prep_23_2.png)
    
    - Crea un collegamento sul desktop: seleziona la casella di controllo per creare automaticamente un collegamento sul desktop per Tableau Prep Builder.
    - Non inviare dati sull’utilizzo del prodotto: seleziona la casella di controllo per rifiutare l’invio dei dati sull’utilizzo del prodotto.
    - Abilita il ripristino dagli arresti anomali: deseleziona la casella di controllo per disattivare il ripristino dei file. In caso di arresto anomalo, i file di flusso non verranno salvati automaticamente. Per maggiori informazioni sulla gestione di questa opzione dopo l’installazione, consulta [Disattivare il ripristino dei file](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#autosave_off).
6. Fai clic su Installa per iniziare l’installazione del prodotto.
7. Per gli ambienti Windows, se hai scelto di aggiungere un menu Start o un collegamento sul desktop, puoi avviare il prodotto dal menu Start o dal desktop. Per avviare il prodotto dall’eseguibile, vai alla directory di installazione (l’impostazione predefinita è: `C:\Program Files\Tableau\Tableau Prep Builder<_version_` > e seleziona `Tableau Prep Builder.exe` .

## Installare Tableau Desktop Public Edition

1. Accedi come Amministratore al computer su cui stai installando Tableau Desktop Public Edition.
2. A seconda del sistema operativo, esegui una di queste operazioni:
    
    - **Per Windows**: esegui il programma di installazione e segui le istruzioni.
    - **Per Mac**: apri il file di immagine del disco (.dmg), quindi fai doppio clic sul pacchetto del programma di installazione (.pkg) per avviare l’installazione.
3. Nella schermata di benvenuto, assicurati che il prodotto sia Tableau Desktop Public Edition e accetta il contratto di licenza per continuare l’installazione.
    
    ![Finestra di installazione di Tableau Desktop Public Edition in cui viene richiesto di accettare i termini della licenza.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_pub.png)
4. Per attivare o disattivare i report di utilizzo, esegui i seguenti passaggi per il sistema operativo in uso.
    
    Questa opzione ci permette di raccogliere i dati relativi alle modalità di utilizzo al fine di migliorare il prodotto. Per ulteriori informazioni su questa opzione e su come disattivarla dopo l’installazione, vedi [Disattivare la reportistica di utilizzo](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#usage). Per maggiori informazioni sul tipo di dati raccolti, consulta l’[Informativa sulla privacy di Tableau](https://www.tableau.com/it-it/product-usage-data).
    
    **Windows**
    
    - Per disattivare l’invio dei dati di utilizzo, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
    
    **Mac**
    
    - Nel passaggio Tipo di installazione, in basso a sinistra della procedura guidata di installazione, fai clic su Personalizza. Per disattivare l’invio dei dati di utilizzo del prodotto, seleziona la casella di controllo Non inviare dati sull’utilizzo del prodotto.
5. (Facoltativo) Per personalizzare l’installazione, nella schermata di benvenuto di Windows Installa o nel passaggio Tipo di installazione per Mac, fai clic su Personalizza e modifica una delle seguenti opzioni:
    
    **Windows**
    
    ![Finestra di installazione di Tableau Public 2023.2 con le opzioni di installazione.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_pub_cust.png)
    
    - Percorso di installazione: specifica un percorso diverso per l’installazione di Tableau Prep Builder.
    - Crea un collegamento sul desktop: deseleziona la casella di controllo se non desideri creare automaticamente un collegamento sul desktop per Tableau Desktop Public Edition.
    - Crea un collegamento nel menu Start: deseleziona la casella di controllo se non desideri creare automaticamente un collegamento nel menu Start per Tableau Desktop Public Edition.
    - Cerca aggiornamenti per Tableau: deseleziona la casella di controllo se desideri disattivare la funzione di aggiornamento del prodotto. Questa funzione controlla se ci sono aggiornamenti di manutenzione e li installa automaticamente. Disattivando questa opzione durante l’installazione disattivi anche l’opzione menu per gli utenti.
    
    **Mac**
    
    ![Schermata di installazione di Tableau Public con le opzioni di installazione.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - Crea un collegamento sul desktop: seleziona la casella di controllo per creare automaticamente un collegamento sul desktop per Tableau Prep Builder.
    - Non inviare dati sull’utilizzo del prodotto: seleziona la casella di controllo per rifiutare l’invio dei dati sull’utilizzo del prodotto.
6. Fai clic su Installa per iniziare l’installazione del prodotto.

## Altri articoli in questa sezione