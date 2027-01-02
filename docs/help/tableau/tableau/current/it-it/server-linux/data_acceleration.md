---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72124d00356fee9457430b1155887e7247352615aab9761d644a17d854a0f2d3
title: Accelerazione vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f0cb41918e01da3c4e79a8c8f21f7f0fe13803faee8260285ba5f737547e71b
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Accelerazione vista

**Importanti modifiche relative ad Accelerazione vista e Accelerazione dati di Tableau**

La funzionalità Accelerazione vista e le API di Accelerazione dati di Tableau sono state ritirate. Queste funzionalità sono state ritirate in Tableau Cloud di giugno 2026 e Tableau Server versione 2026.2.

Gli amministratori e i proprietari di cartelle di lavoro che dispongono di licenze per il ruolo Creator o Explorer possono accelerare le cartelle di lavoro su Tableau Server. Gli amministratori possono sospendere singole viste o disattivare l’accelerazione per il proprio sito. Accelerazione vista carica le viste più velocemente precalcolando e recuperando i dati della cartella di lavoro in un processo in background. Ci sono due potenziali colli di bottiglia durante il caricamento di una vista:

1. Query (recupero dei dati dall’origine dati).
2. Rendering (creazione di elementi visivi, come il disegno di forme o il rendering di una mappa).

Il tempo necessario per il caricamento di una cartella di lavoro dipende dal tempo combinato che occorre per eseguire questi due passaggi. Tuttavia, non tutte le viste possono essere accelerate. Accelerazione vista migliora le prestazioni della prima fase (query). Se la vista viene caricata lentamente per motivi diversi dall’esecuzione di query, Accelerazione vista non migliorerà le prestazioni della cartella di lavoro.

Quando gli utenti creano viste personalizzate sopra una vista accelerata, le dieci viste personalizzate più utilizzate vengono precalcolate automaticamente. Queste viste personalizzate accelerate non contano ai fini del limite per le viste. Le viste personalizzate a cui non è stato effettuato l’accesso negli ultimi 14 giorni non verranno accelerate. Se acceleri direttamente una vista personalizzata, verranno accelerate sia la vista originale che quella personalizzata.

## Accelerare la vista

1. Accedi a un sito su Tableau Server.
2. Dalla pagina Home o Esplora passa alla vista che desideri accelerare.
3. Fai clic sull’icona Accelera e imposta l’interruttore su Accelera.

![Finestra Accelerazione vista](/tableau/current/it-it/server-linux/it-it/Img/view_acceleration.png)

**Nota:** la disattivazione dell’interruttore Accelera impedisce agli utenti di accelerare una vista, ma non rimuove l’opzione di accelerazione dalla vista.

Puoi anche accelerare le viste dalla pagina della cartella di lavoro in tre modi:

1. Seleziona la vista desiderata, quindi scegli Accelerazione > Attiva dal menu Azioni.  
    ![Opzione Accelerazione del menu Azioni nella pagina della cartella di lavoro](/tableau/current/it-it/server-linux/it-it/Img/viewacc_3.png)
2. Seleziona il menu Altre opzioni (...) per la vista desiderata, quindi scegli Accelerazione > Attiva.  
    ![Opzione Accelerazione a livello di riga nel menu Altre opzioni nella pagina della cartella di lavoro](/tableau/current/it-it/server-linux/it-it/Img/viewacc_2.png)
3. Per accelerare tutte le viste nella cartella di lavoro, scegli Accelerazione > Attiva dal menu Altre opzioni (...).  
    ![Opzione Accelerazione nel menu Altre opzioni nella pagina della cartella di lavoro](/tableau/current/it-it/server-linux/it-it/Img/viewacc_1.png)

**Nota:** Accelerazione vista non è disponibile in Tableau Desktop.

## Determinare perché Accelerazione vista non è disponibile, è sospesa o non ha effetto

### Accelerazione vista non è disponibile

Ci sono alcuni scenari in cui l’accelerazione non è disponibile per una vista.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problema</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Risoluzione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La vista non dispone di dati cronologici relativi al tempo necessario per eseguire le query.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ogni volta che viene caricata una vista, sono necessari alcuni minuti prima che i dati della vista siano disponibili. Per una vista appena creata, carica la vista e attendi qualche minuto prima di provare ad accelerarla.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Il tempo cronologico impiegato per eseguire le query per la vista è inferiore a 2 secondi.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’accelerazione non è supportata per tali viste, poiché l’accelerazione non migliorerà in modo significativo le prestazioni della vista.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La vista non contiene credenziali incorporate.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per precalcolare i dati, Tableau deve connettersi automaticamente all’origine dati in background senza l’interazione dell’utente. Di conseguenza, la funzionalità Accelerazione vista è supportata solo per le cartelle di lavoro con credenziali di connessione incorporate.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La vista contiene funzioni basate sull’utente oppure ha un’origine dati con funzioni basate sull’utente.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Attualmente Tableau non supporta l’accelerazione di tali viste. Esempi di funzioni basate sull’utente sono USERDOMAIN() e USERNAME().</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Il proprietario della vista è inattivo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Per precalcolare i dati, il proprietario deve essere un utente attivo. Tableau non supporta l’accelerazione di una vista se il suo proprietario è inattivo. <a href="https://help.tableau.com/current/server/it-it/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Modifica la proprietà</a> impostandola su un utente attivo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Il criterio di aggiornamento dei dati della vista è inferiore a 2 ore.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">I costi possono essere elevati per accelerare le viste aggiornate così di frequente e Tableau non intende sovraccaricare le prestazioni del tuo sito. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/data_freshness_policy.htm" target="_blank">Impostare un criterio di aggiornamento dei dati</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Il sito ha raggiunto il limite per il numero di viste che possono essere accelerate.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/it-it/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">Aggiorna le impostazioni del sito</a> per aumentare il numero massimo di viste che possono essere accelerate oppure scegli Nessun limite.</td></tr></tbody></table>

### Accelerazione vista è sospesa

Esistono alcuni scenari in cui l’accelerazione è sospesa.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problema</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Risoluzione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">L’accelerazione della vista è stata sospesa.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/it-it/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">Abilita nuovamente l’accelerazione per la vista</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sono in esecuzione processi di accelerazione in background per precalcolare i dati per la vista.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Se i processi hanno regolarmente esito negativo, la vista viene sospesa automaticamente. I processi potrebbero avere esito negativo se:</p><ul><li>Le credenziali di una vista sono scadute. <a href="https://help.tableau.com/current/server/it-it/manage_stored_credentials.htm#update-saved-credentials" target="_blank">Aggiorna le credenziali della vista</a>.</li><li>Il proprietario della vista diventa inattivo. <a href="https://help.tableau.com/current/server/it-it/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Modifica la proprietà</a> impostandola su un utente attivo.</li><li>L’origine dati della vista è stata eliminata. Contatta il proprietario della vista per aggiornare l’origine dati.</li><li>Il processo di precalcolo dei dati richiede troppo tempo e scade. Accelerazione vista ha una durata massima di 30 minuti. Contatta il proprietario della vista per ottimizzare la cartella di lavoro.</li></ul></td></tr></tbody></table>

### Accelerazione vista non ha effetto

Accelerazione vista riduce il tempo necessario per eseguire le query di una vista. Se il tempo impiegato per eseguire le query non rappresenta un collo di bottiglia per il tempo di caricamento della vista, non noterai un miglioramento significativo delle prestazioni durante il caricamento della vista. Allo stesso modo, una vista solitamente contiene molte query. Non puoi accelerare le query con funzioni temporanee, come now() o che utilizzano filtri date relative. Se una vista ha una query di lunga durata con funzioni temporanee, non noterai un miglioramento delle prestazioni durante il caricamento della vista.

## Aggiornare le viste accelerate

### Aggiornamento basato sugli eventi delle viste accelerate

Nelle cartelle di lavoro che contengono un’estrazione, tutte le viste accelerate vengono aggiornate al termine dell’aggiornamento dell’estrazione. Quando una cartella di lavoro viene ripubblicata o rinominata, tutte le viste accelerate nella cartella di lavoro vengono aggiornate.

### Aggiornamento basato sulla pianificazione delle viste accelerate

Le pianificazioni per l’aggiornamento delle viste accelerate possono essere configurate solo se una cartella di lavoro dispone di almeno un’origine dati attiva.

Le viste accelerate per le cartelle di lavoro che utilizzano origini dati attive vengono aggiornate in base ai criteri di aggiornamento dei dati della cartella di lavoro. Se non è stata impostata una pianificazione per l’aggiornamento dei dati, viene utilizzato il criterio di aggiornamento dei dati predefinito. Per maggiori informazioni, consulta [Modificare un criterio di aggiornamento dei dati della cartella di lavoro](https://help.tableau.com/current/online/it-it/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy).

## Consentire Accelerazione vista sul sito

Per impostazione predefinita, Accelerazione vista è consentita.

1. Accedi al tuo sito su Tableau Server.
2. Dal pannello a sinistra scegli Impostazioni.
3. Dalla scheda Generale scorri fino alla sezione Accelerazione vista.
4. Seleziona la casella per consentire agli utenti Creator ed Explorer di accelerare le viste nelle loro cartelle di lavoro. Deseleziona la casella per disattivare Accelerazione vista per il sito.  
    **Nota:** deselezionando la casella di controllo impedisci agli utenti di accelerare le viste nelle loro cartelle di lavoro, ma l’opzione di accelerazione non viene rimossa dalle loro viste.
5. Inserisci il numero massimo di viste che possono essere accelerate per il sito o scegli Nessun limite.  
    ![Impostazioni di Accelerazione vista](/tableau/current/it-it/server-linux/it-it/Img/admin_view_acceleration.png)

## Accelerare le viste consigliate

In base al tempo e all’utilizzo di query di una cartella di lavoro, Tableau consiglia talvolta l’accelerazione per migliorare le prestazioni di viste e dashboard più lente e più comuni. Se l’accelerazione è disponibile per una vista, gli utenti possono consigliare l’accelerazione per una vista una volta ogni 30 giorni.

Quando un utente accede a una vista, visualizzerà l’opzione per consigliare l’accelerazione all’amministratore del sito o al proprietario della cartella di lavoro.

![Finestra Accelerazione vista. L’accelerazione riduce il tempo di caricamento iniziale per le viste con query di lunga durata. Puoi consigliare al proprietario della cartella di lavoro di accelerare questa vista. Pulsante Consiglia accelerazione](/tableau/current/it-it/server-linux/it-it/Img/view_acceleration_recommend.png)

Quando l’amministratore del sito o il proprietario della cartella di lavoro accede alla stessa vista, visualizza l’opzione per accelerare la vista e quanti utenti hanno consigliato l’accelerazione.

![Finestra Accelerazione vista. L’accelerazione riduce il tempo di caricamento iniziale per le viste con query di lunga durata. Accelerazione consigliata da 1 utente Viewer](/tableau/current/it-it/server-linux/it-it/Img/view_acceleration_recommended.png)

### Gestire le viste consigliate per l’accelerazione

In qualità di amministratore del sito, puoi visualizzare quando Tableau ha consigliato l’accelerazione per una vista:

1. Accedi al tuo sito Tableau.
2. Dal pannello a sinistra scegli Attività.
3. Dalla colonna Stato accelerazione controlla le viste il cui stato è Consigliato. Puoi anche usare il filtro nel riquadro di destra per filtrare le viste con lo stato Consigliato.

Suggerimenti personalizzati per l’accelerazione come proprietario o amministratore della cartella di lavoro:

1. Accedi al tuo sito Tableau.
2. In alto a destra nella pagina, scegli l’icona di menu dell’account.
3. Seleziona I miei contenuti.
4. Seleziona la scheda Prestazioni.
5. Dalla colonna Azioni scegli Accelera.

## Sospendere automaticamente l’accelerazione per risparmiare risorse

Per risparmiare risorse, gli amministratori possono sospendere automaticamente l’accelerazione per le viste che hanno costantemente esito negativo. Gli amministratori possono impostare una soglia per il numero di errori di un’attività di accelerazione al giorno, alla settimana o al mese prima che l’accelerazione venga sospesa automaticamente.

1. Accedi al tuo sito Tableau.
2. Dal pannello a sinistra scegli Impostazioni.
3. Dalla scheda Generale scorri fino alla sezione Accelerazione vista.
4. In Sospendi automaticamente le visualizzazioni accelerate per risparmiare risorse, seleziona Consenti sospensione automatica.
5. Immetti il numero di accelerazioni non riuscite che si verificano in un periodo di tempo prima che l'accelerazione della vista venga sospesa.
6. Seleziona l'intervallo di tempo da campionare: giorno, settimana o mese.  
    Ad esempio, se si immette 25 come numero e Settimana come periodo di tempo, l'accelerazione della visualizzazione verrà sospesa se la visualizzazione fallisce più di 25 volte in un periodo di 7 giorni.
7. Scegli Salva.  
    
    ![Finestra di dialogo per impostare il numero massimo di operazioni non riuscite per l’accelerazione](/tableau/current/it-it/server-linux/it-it/Img/viewacc_4_Server.png)

## Visualizzare e gestire le cartelle di lavoro accelerate

1. Accedi al tuo sito Tableau.
2. Dal pannello a sinistra scegli Attività.
3. Seleziona la scheda Viste accelerate.
4. Scegli il menu Azioni (...) per riprendere o sospendere l’accelerazione per la vista o le viste selezionate.
![Scheda Viste accelerate nella pagina Attività](/tableau/current/it-it/server-linux/it-it/Img/admin_acceleration_tasks.png)

## Gestire le notifiche di Accelerazione vista

Gli amministratori possono gestire se ricevere le notifiche per le viste sospese automaticamente.

1. Accedi al tuo sito Tableau.
2. Dal pannello a sinistra scegli Impostazioni.
3. Nella scheda Generale scorri fino alla sezione Gestisci notifiche.
4. Per ricevere le notifiche per le viste sospese automaticamente, seleziona la casella relativa ad Accelerazione vista.
5. Scegli Salva.

Quando le viste sono sospese automaticamente, le notifiche vengono inviate all’amministratore del server e del sito. La notifica include informazioni sui motivi per cui la vista è stata sospesa e sull’ora della sospensione. Seleziona la notifica per passare alla scheda Viste accelerate della pagina Attività. In questa pagina gli amministratori possono filtrare Stato accelerazione per trovare le viste sospese automaticamente.

## Comprendere il contesto utente per il precalcolo

Il precalcolo per le cartelle di lavoro accelerate viene eseguito con il contesto utente di un solo utente. Questo utente è:

- Il proprietario della cartella di lavoro (se non sono presenti filtri utente nella cartella di lavoro o nell’origine dati oppure se sono presenti filtri utente nell’origine dati ma l’origine dati è un’origine dati pubblicata).  
    oppure:
- L’utente selezionato per la generazione di anteprime l’ultima volta che la cartella di lavoro è stata pubblicata (se sono presenti filtri utente nella cartella di lavoro e l’origine dati non è un’origine dati pubblicata).

## Comprendere il costo di Accelerazione vista

L’abilitazione di questa funzionalità aumenta il carico di calcolo e il numero di processi di Gestione componenti in background di Tableau Server, poiché Accelerazione vista recupera i dati necessari dalle origini dati in un processo in background. Viene eseguito un processo in background per precalcolare i dati di una cartella di lavoro abilitata se si verifica una delle seguenti condizioni:

- La cartella di lavoro e l’origine dati pubblicata vengono ripubblicate (incluso il salvataggio per il Web authoring).
- Viene aggiornata un’estrazione utilizzata dalla cartella di lavoro.

Gli amministratori devono considerare questi costi prima di abilitare Accelerazione vista per molte cartelle di lavoro o pianificare i processi di accelerazione con una frequenza troppo elevata.

- Le cartelle di lavoro che vengono pesantemente modificate e ripubblicate potrebbero non essere adatte, perché ogni ripubblicazione attiva un precalcolo. È consigliabile l’accelerazione per le cartelle di lavoro pubblicate per l’utilizzo.
- Se una cartella di lavoro utilizza più estrazioni, il relativo aggiornamento attiva il precalcolo dei dati. Pertanto, i frequenti aggiornamenti delle estrazioni per le cartelle di lavoro abilitate potrebbero causare un picco nel caricamento dei processi di Gestione componenti in background, in particolare dal momento che, in base alla progettazione, i processi di Accelerazione vista vengono eseguiti dopo il completamento dell’aggiornamento dell’estrazione.
- I dati precalcolati per le cartelle di lavoro vengono archiviati come viste materializzate in Hyper.