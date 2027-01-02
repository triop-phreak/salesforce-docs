---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0c8d8d482966649faa38e3e8b5184d10cd4bd792d535766f00c4530f5c372fb
title: Risoluzione dei problemi relativi all’installazione di Tableau Desktop o di Tableau Prep Builder
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a11ac0aedc44e9263fd0459b96217e6f252ffab6f3ae246359bc25c6041280d3
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi relativi all’installazione di Tableau Desktop o di Tableau Prep Builder

L’installazione di Tableau Desktop o di Tableau Prep Builder non sempre potrebbe andare come previsto. Questo articolo offre informazioni sui problemi che potrebbero verificarsi e suggerimenti su come risolverli.

## Cercare nella Knowledge Base del supporto

Per trovare rapidamente la risposta alle tue domande, puoi cercare nella Knowledge Base di Tableau. La Knowledge Base contiene le tecniche di risoluzione che puoi utilizzare per risolvere i problemi, descrive i problemi noti che sono stati risolti e fornisce le risposte alle domande frequenti.

1. Per cercare articoli sulla risoluzione dei problemi, vai alla [Knowledge Base](https://www.tableau.com/it-it/support/knowledgebase).
2. Digita una descrizione.
3. Nella pagina Supporto, scegli Knowledge Base dalla scheda Origine.

![Modulo con campi per filtrare i risultati in base a prodotto, versione, origine e argomento.](/tableau/current/it-it/desktopdeploy/it-it/Img/desktop_deploy_kb_choose.png)

## Riparare un’installazione (solo Windows)

La riparazione di un’installazione è il processo di installazione di una nuova build della stessa versione sopra l’installazione esistente. La riparazione di un’installazione mantiene il software in uno stato operativo sovrascrivendo i file modificati e reinstallando i file mancanti.

Per eseguire la riparazione di un’installazione:

1. Vai a Pannello di controllo > Programmi > Programmi e funzionalità.
2. Seleziona il programma Tableau nell’elenco.
3. Fai clic con il tasto destro su Disinstalla/Cambia.
4. Nella finestra Modifica configurazione visualizzata, fai clic su Ripara e lascia completare il processo di riparazione.

## Creare un registro di installazione

Se stai collaborando con l’assistenza di Tableau, il personale potrebbe richiedere i file di log della tua installazione. Tableau Desktop o Tableau Prep Builder sono in grado di conservare un log di installazione. L’attività di registrazione per il programma di installazione di Tableau è abilitata sia per Windows sia per Mac, per impostazione predefinita. Per impostazione predefinita, i file di log sono memorizzati nella cartella temporanea dell’utente (la posizione specificata nella variabile d’ambiente `%temp%`) per Windows e in `/private/var/log` per Mac. È buona prassi conservare i file di log per il processo di installazione per facilitare la risoluzione dei problemi nel caso in cui qualcosa vada storto. In tal caso, puoi rivedere il file di log e cercare le voci che includono `Error` o `Fail` per aiutare a individuare il problema.

**Nota:** quando esegui la registrazione al livello `DEBUG`, vengono raccolte informazioni complete sull’ambiente all’avvio di Tableau. Ciò significa che se sono presenti informazioni riservate in una variabile di ambiente, potrebbero essere incluse in un log. Con la registrazione al livello predefinito `INFO`, vengono raccolte solo informazioni sicure sull’ambiente.

Se desideri modificare la posizione o il nome dei file di log, o se non hai la certezza che la registrazione sia abilitata, completa la procedura seguente. La registrazione deve essere attivata prima di iniziare l’installazione.

1. Scarica il programma di installazione (file`.exe`).
2. Apri una finestra di comando come amministratore.
3. Passa alla directory in cui è stato scaricato il file di installazione.
4. Esegui questo comando:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Sostituisci `_installer_` con il nome del file di installazione di Tableau e sostituisci `_log_file_path_and_name_` con il percorso e il nome del file in cui desideri salvare il file di log dell’installazione.
    
    Ad esempio:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Risolvere i problemi relativi agli errori Internet

Tableau Desktop e Tableau Prep Builder richiedono determinate impostazioni firewall e proxy per caricare le viste mappa, le pagine Web ed elaborare le richieste di licenza. Se si verifica uno dei seguenti errori, l’amministratore della rete aziendale deve apportare modifiche alle impostazioni di configurazione della rete del web proxy e firewall.

- Il processo di licenza richiede l’attivazione offline.
- Le viste mappa appaiono vuote in Tableau Desktop.
- Le pagine web nelle dashboard non riescono a caricarsi.
- La mappa online non può essere caricata.

Per informazioni su come configurare l’accesso a Internet per Tableau Desktop, consulta [Indirizzi, proxy e porte richiesti](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm).[Indirizzi, proxy e porte richiesti](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm)

## Risolvere gli errori di memoria

Se Tableau esaurisce la memoria del computer, viene visualizzato un errore di memoria esaurita. I fattori seguenti possono influire sulla memoria quando si utilizza Tableau Desktop o Tableau Prep Builder.

- La versione di Tableau Desktop.
    
    - Se installi Tableau Desktop a 64 bit su un sistema operativo Windows a 64 bit, Tableau può accedere fino a 8 TB di memoria del sistema.
- La dimensione e il tipo di dati che stai analizzando. Ad esempio, una grande tabella a campi incrociati con molte colonne e milioni di righe di valori, o una vista che mostra molti segni, può rapidamente esaurire la memoria.
- Altre applicazioni in esecuzione sul computer.
- Il sistema operativo del computer.

### Possibili risoluzioni

Per risolvere problemi di memoria esaurita, prendi in considerazione l’aggiornamento del sistema operativo o della versione di Tableau a un computer a 64 bit. Ciò consente a Tableau di accedere a una maggiore quantità di memoria del sistema.

Puoi inoltre rivedere i dati presenti nelle cartelle di lavoro e come si stanno aggregando i dati quando vengono visualizzati nelle viste. Invece di visualizzare numerose righe di valori, che potrebbero richiedere molto scorrimento per rivedere i dati, considera la visualizzazione dei dati di riepilogo. Tableau Desktop è più efficace e utilizza meno memoria quando i dati nella vista presentano l’immagine più grande, mentre permette agli utenti di eseguire il drill-down in aree specifiche per visualizzare i dettagli.

Per maggiori informazioni su come ottimizzare le prestazioni della cartella di lavoro, consulta [Ottimizzare le prestazioni della cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/help.htm#performance_tips.htm) nella Guida di Tableau.

## Risolvere i problemi relativi all’installazione di Tableau Desktop Free Edition

Se installi Tableau Desktop Free Edition su un computer in cui era già installata una versione concessa in licenza di Tableau Desktop e che utilizzava la gestione delle licenze basata sull’accesso (LBLM), dopo l’installazione potrebbe non essere visualizzata l’opzione “Utilizza Tableau gratuitamente”. In questo caso, puoi disabilitare LBLM sul computer e l’opzione dovrebbe essere visualizzata.

## Risoluzione dei problemi relativi all’apertura o al salvataggio dei file in un computer Dell (solo Tableau Desktop)

Se hai installato Tableau Desktop su un computer Dell e su tale computer è installata una versione precedente dell’applicazione Dell Backup and Recovery (DBAR), Tableau potrebbe chiudersi inaspettatamente quando tenti di aprire o salvare una cartella di lavoro o di accedere a un’origine dati. Questo perché il software Dell Backup and Recovery interferisce con le operazioni di apertura e salvataggio per la versione a 64 bit di Tableau Desktop. Per informazioni su come risolvere questo problema, vedi l’articolo relativo all’[errore "Tableau has stopped working" Opening or Saving a File on a Dell Computer ("Tableau ha smesso di funzionare" aprire o salvare un file in un computer Dell)](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=it-it) nella Knowledge Base di Tableau.

## Risolvere i problemi relativi agli aggiornamenti di manutenzione (solo Tableau Desktop)

Tableau fornisce aggiornamenti di manutenzione a intervalli regolari per tutte le versioni di Tableau Desktop attualmente supportate. La seguente tabella elenca i motivi per cui gli aggiornamenti di manutenzione potrebbero non venire installati su una specifica versione installata di Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Motivo</th><th>Descrizione</th><th>Risoluzione</th></tr><tr><td>La manutenzione del prodotto potrebbe essere scaduta.</td><td>Puoi scegliere di acquistare servizi di assistenza e manutenzione per avere accesso continuo agli aggiornamenti dei prodotti, al supporto tecnico e così via, ma questo servizio deve essere rinnovato.</td><td>Per informazioni su come rinnovare la manutenzione del prodotto, consulta le <a href="https://www.tableau.com/it-it/support/product-renewal-faqs" target="_blank">Domande frequenti sul rinnovo del prodotto</a> sul sito Web di Tableau.</td></tr><tr><td>La data di manutenzione del codice prodotto non è aggiornata.</td><td>Se hai la certezza che i servizi di manutenzione siano aggiornati, potresti aver bisogno di aggiornare la data di scadenza della manutenzione per il codice prodotto.</td><td>Per aggiornare il codice prodotto con la data di scadenza del periodo di manutenzione corrente, apri <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e seleziona <span class="uicontrol">Guida</span> &gt; <span class="uicontrol">Gestisci codici prodotto</span>.<p>Seleziona il codice prodotto, quindi fai clic su <span class="uicontrol">Aggiorna</span>. Chiudi e riavvia <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>Se questo non risolve il problema o se la data di manutenzione non è corretta, contatta l’assistenza di Tableau.</p></td></tr><tr><td>C’è un ritardo tra la versione di manutenzione e la richiesta di aggiornamento.</td><td>Vi possono essere diversi giorni di ritardo tra il momento in cui una versione di manutenzione diventa disponibile per la prima volta e quando è disponibile attraverso il processo di aggiornamento del prodotto. Questo dà agli utenti e agli amministratori il tempo di valutare e testare la versione nel loro ambiente prima di installarla.</td><td>Se non desideri attendere il processo di aggiornamento automatico del prodotto, puoi accedere al <a href="http://customer.tableau.com/" target="_blank">portale clienti</a> di Tableau per scaricare l’ultima versione di manutenzione. Per informazioni su come scaricare i prodotti, consulta <a href="https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Eseguire l’installazione dall’interfaccia utente</a> questa guida.</td></tr><tr><td>Gli aggiornamenti dei prodotti sono disattivati.</td><td>Come utente o come amministratore, puoi disattivare gli aggiornamenti automatici del prodotto. Questo ti consente di controllare quando gli aggiornamenti del prodotto vengono distribuiti ai computer. Disattivando questa opzione si disattiva l’opzione del menu <span class="uicontrol">Abilita aggiornamenti automatici del prodotto</span>. Disabilita anche l’opzione del menu <span class="uicontrol">Verifica aggiornamenti del prodotto</span>.</td><td>Gli utenti possono aprire <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, andare in <span class="uicontrol">Guida</span> &gt; <span class="uicontrol">Impostazioni e prestazioni</span> e rimuovere il segno di spunta accanto ad <span class="uicontrol">Abilita aggiornamenti automatici del prodotto</span> e quindi riavviare Tableau. Se l’amministratore ha disattivato gli aggiornamenti del prodotto per l’istanza di <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, questa opzione non è disponibile.<p>Gli amministratori possono attivare o disattivare gli aggiornamenti dei prodotti per i propri utenti. Per ulteriori dettagli, consulta <a href="https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm" class="xref">Controllare gli aggiornamenti del prodotto per Tableau Desktop</a> in questa guida.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> è ancora aperto sul computer.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> controlla gli aggiornamenti solo all’avvio.</td><td>Esci e riavvia <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Quando <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> si riavvia, controlla la presenza di aggiornamenti del prodotto.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> non riesce a contattare il server di aggiornamento del prodotto Tableau.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> deve essere in grado di accedere al file TableauAutoUpdate.xml per controllare la disponibilità di aggiornamenti del prodotto.</td><td>Assicurati che il computer possa accedere al file TableauAutoUpdate.xml e che il file non contenga un messaggio di errore al posto delle informazioni di aggiornamento di Tableau. Per ulteriori dettagli, consulta <a href="https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_product_updates_admin.htm" class="xref">Controllare gli aggiornamenti del prodotto per Tableau Desktop</a> in questa guida.</td></tr></tbody></table>