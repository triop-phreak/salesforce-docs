---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a57bebde3dfa5536d943d5732ccb881e6cc8db44d369e33799bc43304a8f3999
title: Gestire la proprietà dei contenuti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c5991ceb8a19564e4e3211576b24ae9372d79c3640fef320f79d37994f393ab
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Passa al contenuto principale](#main-content)

# Gestire la proprietà dei contenuti

Quando pubblichi un’origine dati, una cartella di lavoro o un flusso su Tableau Server o quando crei un progetto, ne diventi _proprietario_. Un proprietario di contenuti, un responsabile di progetto con un ruolo appropriato sul sito o un amministratore può cambiare la proprietà di una risorsa di contenuti. Dopo la riassegnazione della proprietà, il proprietario originale non ha alcuna connessione speciale all’elemento del contenuto e la sua capacità di accedervi è determinata dalle relative autorizzazioni sul progetto o su quello specifico elemento.

## Chi può modificare o assumere la proprietà per tipo di contenuto

La possibilità di cambiare o di ottenere la proprietà dipende dalle autorizzazioni e dal rapporto con la risorsa del contenuto, come descritto nella tabella seguente.

**Nota:** l’accesso completo del responsabile progetto è disponibile solo per alcuni ruoli del sito. Per informazioni, consulta [Amministrazione a livello di progetto](https://help.tableau.com/current/server-linux/it-it/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Tipo di risorsa di contenuto</b></td><td><b>Chi può modificare la proprietà</b></td><td><b>Chi può assegnare la proprietà</b></td></tr><tr><td><p><strong>Progetti principali</strong></p></td><td><ul><li>Amministratore del server<sup>1</sup></li><li>Amministratore del sito</li></ul></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (autorizzato a pubblicare)</li></ul></td></tr><tr><td><p><strong>Progetti figlio (annidati)</strong></p></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario del progetto</li></ul></td><td><p>Qualsiasi amministratore o proprietario, <i>esclusi </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Cartelle di lavoro e origini dati</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario della cartella di lavoro o dell’origine dati</li><li>Responsabile di progetto o proprietario del progetto contenente l’elemento</li></ul></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (autorizzato a pubblicare)</li></ul></td></tr><tr><td><strong>Metriche</strong> (La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/metrics_create.htm">Creare metriche e risolverne i problemi (ritirato)</a>.)</td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario della metrica</li><li>Responsabile di progetto o proprietario del progetto contenente l’elemento</li></ul></td><td><p>Qualsiasi amministratore o utente del sito, <i>esclusi </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Flussi</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario del flusso (2025.2 e versioni successive)</li></ul></td><td><ul><li><p>Amministratore del server</p></li><li><p>Amministratore del sito</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Nota</b>: nelle versioni 2025.1 e precedenti gli amministratori di server e siti possono modificare il proprietario solo impostandolo su se stessi.</p></td></tr><tr><td><strong>Ruoli dati</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario ruolo dati</li><li>Responsabile di progetto o proprietario del progetto contenente l’elemento</li></ul></td><td><p>Qualsiasi amministratore o utente del sito, esclusi <span class="mc-variable Variables.sku-explorer variable">Explorer</span> e <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Raccolte</strong></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario della raccolta</li></ul></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Connessioni virtuali</strong><sup>2</sup></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Proprietario della connessione virtuale</li></ul></td><td><ul><li>Amministratore del server</li><li>Amministratore del sito</li><li>Creator</li></ul></td></tr></tbody></table>

1 Il ruolo del sito Amministratore del server si applica solo a Tableau Server e non a Tableau Cloud.

2 Le connessioni virtuali richiedono Data Management. Consulta [Informazioni su Data Management](https://help.tableau.com/current/server-linux/it-it/dm_overview.htm) per i dettagli. Tieni presente che per modificare una connessione virtuale è necessario disporre delle credenziali del database.

## Considerazioni per la modifica della proprietà del contenuto

- Prima di rimuovere un utente da Tableau Server, verifica che non siano presenti risorse di contenuto.
    - Se l’utente è proprietario del contenuto, devi riassegnare la proprietà di tali risorse prima di poter eliminare l’utente. In caso contrario, il loro ruolo del sito è impostato su Senza licenza, ma non vengono cancellati e solo un amministratore può intraprendere determinate azioni su quel contenuto. Riassegna la proprietà delle cartelle di lavoro o delle origini dati con credenziali incorporate prima di impostare il ruolo del sito dell'utente su Senza licenza o di eliminare l'utente.
    - Se modifichi la proprietà di una cartella di lavoro, di un’origine dati o di un flusso che include credenziali incorporate per connetterti ai dati sottostanti, le credenziali incorporate verranno eliminate e dovrai autenticarti di nuovo per connetterti.
    
    **Nota:** questa impostazione non si applica alle credenziali incorporate che utilizzano un keychain gestito. In questi casi, le credenziali vengono mantenute anche dopo il cambio di proprietà.
    
    Le connessioni alle origini dati pubblicate vengono autenticate utilizzando il proprietario del flusso originale e autorizzate in base alle relative autorizzazioni. Il nuovo proprietario dovrà disporre delle necessarie autorizzazioni di lettura/scrittura per l’origine dati. In caso contrario, il flusso avrà esito negativo quando si prova a connettersi o a scrivere nell’origine dati.
    
    - Potrebbe anche essere necessario trasferire la proprietà delle origini dati di input o output in un flusso al nuovo proprietario o aggiornarne le autorizzazioni per l’origine dati.
    - È possibile aggiornare le credenziali incorporate modificando le informazioni di connessione su Tableau Server. Per maggiori informazioni, consulta [Modificare le connessioni](https://help.tableau.com/current/server-linux/it-it/connections_modify.htm). Per i flussi puoi aprire e modificare il flusso nel Web authoring di Tableau Prep e ripubblicare il flusso con le nuove credenziali.
- Puoi trasferire la proprietà solo su flussi pubblicati. Non puoi modificare la proprietà su flussi in bozza.
- Se non blocchi le autorizzazioni ai progetti, assicurati che gli utenti a cui fornisci la proprietà dei contenuti conoscano le linee guida sulle autorizzazioni oppure tieni conto delle autorizzazioni quando modifichi la proprietà. Nei progetti sbloccati, per impostazione predefinita, i proprietari dei contenuti possono impostare le autorizzazioni sui loro contenuti. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm#LockProject).
- Sebbene sia possibile modificare il proprietario di una metrica in un utente con un ruolo del sito Viewer o Explorer, non è consigliabile eseguire tale operazione, perché così facendo verrà sospeso l’aggiornamento della metrica. È necessario un ruolo del sito Creator o Explorer (autorizzato a pubblicare) per aggiornare, sovrascrivere o eliminare una metrica.

## Modificare il proprietario di una risorsa di contenuto

1. Accedi all’ambiente Web di Tableau Server e dal menu di navigazione seleziona Esplora.
2. Passa al contenuto che desideri assegnare a un altro utente.
    - Se desideri riassegnare più elementi di uno stesso tipo di contenuto, ad esempio più cartelle di lavoro, seleziona il tipo di contenuto dal menu a discesa.
    - Se desideri riassegnare più elementi all’interno dello stesso progetto, accedi al progetto.
        
        Se non si è certi della posizione in cui trovare un progetto figlio, visualizza i filtri e seleziona Mostra tutti i progetti.
    - Se desideri riassegnare più elementi di contenuto con lo stesso proprietario, trova l’utente nella pagina Utenti.
3. Seleziona gli elementi da riassegnare, quindi seleziona Azioni > **Modifica proprietario**.
    
    Gli altri comandi di menu visualizzati dipendono dal tipo di contenuto.
    
    ![](/tableau/current/it-it/server-linux/it-it/Img/owner_wkbks_change.png)
4. Digita il nome di un utente o seleziona un utente dall’elenco.
    
    ![Modulo per modificare il proprietario delle cartelle di lavoro e dei flussi selezionati.](/tableau/current/it-it/server-linux/it-it/Img/owner_change_256.png)
5. Seleziona **Modifica proprietario**.