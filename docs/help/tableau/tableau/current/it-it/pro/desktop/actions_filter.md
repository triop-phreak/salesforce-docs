---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77a01f4263a31ccf4be706c0584074b588d054a328924dfdb171df7b143848ab
title: Azioni di filtro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4306ba9a75ffbfc98d0e762666d6565ac394871f7aa10242e6b13faf06007ada
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Azioni di filtro

Le azioni di filtro inviano informazioni tra i fogli di lavoro. In genere, un’azione di filtro invia informazioni da un indicatore selezionato a un altro foglio che mostra informazioni correlate. Dietro le quinte, le azioni di filtro inviano i valori di dati dai campi di origine rilevanti, come filtri al foglio di destinazione.

Considera, ad esempio, una vista che mostra il prezzo di vendita delle case. Quando selezioni una casa in particolare, un’azione di filtro consente di mostrare tutte le case confrontabili in una vista diversa in base al prezzo di vendita e alla metratura.

**Guarda un video per vedere esempi reali di azioni. Le azioni di filtro sono coperte dall’indicatore 2:20.** Il video ha un’interfaccia utente obsoleta e non include alcuna cartella di lavoro scaricabile, ma il contenuto è comunque pertinente.

## Creare o modificare un’azione di filtro

1. Effettua una di queste operazioni:
    
    - In un foglio di lavoro seleziona Foglio di lavoro > Azioni.
    - Sulla dashboard, seleziona Dashboard > Azioni.
        
        Dal menu a discesa di un foglio dashboard, puoi anche selezionare Usa come filtro. Nella finestra di dialogo Azioni, viene visualizzato "generato" nei nomi predefiniti delle azioni create in questo modo.
        
        ![Menu con opzioni per utilizzare un grafico come filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/filter_actions1.png)
2. Nella finestra di dialogo Azioni, fai clic su Aggiungi azione, quindi seleziona Filtro. In alternativa, seleziona un’azione esistente e quindi Modifica.
    
    ![Finestra Azioni con opzioni per aggiungere, modificare o rimuovere azioni in un foglio. Il menu Aggiungi azioni viene espanso e l'opzione Filtro viene selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/filteraction1.png)
3. Inserisci un nome per l’azione.
    
    ![Parte della finestra di dialogo Aggiungi azione di filtro con il nome del filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/filteraction2.png)
    
    **Suggerimento:** se prevedi di aprire un’azione da un menu delle informazioni, utilizza un nome descrittivo in modo che gli utenti ne possano comprendere lo scopo. Dal menu a destra della casella Nome puoi [inserire variabili tratte dai valori dei campi selezionati](https://help.tableau.com/current/pro/desktop/it-it/actions_fieldvalues_names.htm).
4. Seleziona un foglio di origine o un’origine dati. Se selezioni un’origine dati o una dashboard, puoi selezionare i fogli correlati da cui aprire l’azione.
    
    ![Parte della finestra di dialogo Aggiungi azione di filtro con le opzioni Fogli di origine evidenziate.](/tableau/current/it-it/pro/desktop/it-it/Img/filteraction3.png)
5. Specifica la modalità di esecuzione dell’azione:
    
    - Passaggio del puntatore: viene eseguita quando passi con il puntatore del mouse sugli indicatori nella vista.
    - Seleziona: viene eseguita quando fai clic sugli indicatori nella vista. Se vuoi evitare di eseguire l’azione quando sono selezionati più indicatori, seleziona anche Solo singola selezione.
    - Menu: viene eseguita quando fai clic con il pulsante destro del mouse (Windows) o Control-clic (macOS) su un indicatore nella vista, quindi fai clic su un’opzione nel menu delle informazioni.
6. Seleziona un foglio di destinazione. Quando selezioni una dashboard, puoi selezionarne uno o più fogli.
    
    ![Sezione Fogli di destinazione della finestra di dialogo Aggiungi azione di filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/filteraction5.png)
7. Specifica cosa succede dopo che la selezione viene cancellata nella vista:
    
    - **Lascia il filtro**: continua a mostrare i risultati filtrati nei fogli di destinazione. In modalità Web authoring, il nome dell’opzione è Mantieni i valori filtrati.
    - **Mostra tutti i valori**: cambia il filtro per includere tutti i valori.
    - **Escludi tutti i valori**: cambia il filtro per escludere tutti i valori. Questa opzione è utile quando crei le dashboard che visualizzano solo alcuni fogli se viene selezionato un valore in un altro foglio.
8. Specifica i dati che desideri visualizzare nei fogli di destinazione. Puoi filtrare Tutti campi o Campi selezionati.
9. Se hai scelto Campi selezionati, fai clic su un menu a discesa nella colonna Campo di origine e seleziona un campo. Seleziona quindi un’origine dati e un campo di destinazione.
    
    ![Una tabella con colonne per un campo di origine, un'origine dati di destinazione e un campo di destinazione. Una cella vuota nella tabella viene evidenziata con il testo “Fai clic per aggiungere”.](/tableau/current/it-it/pro/desktop/it-it/Img/filteraction_web.png)
    
    **Nota:** le azioni di filtro che dipendono da una [funzione utente](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm), ad esempio USERNAME(), non funzioneranno perché la [sicurezza a livello di riga](https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters.htm) limita l’accesso ai dati.

## Informazioni sui campi di destinazione disponibili

Nella finestra di dialogo Aggiungi filtro, i campi disponibili nell’elenco a discesa Campo di destinazione sono limitati al tipo di dati del Campo di origine. Ad esempio, se selezioni un campo di testo per l’origine, saranno disponibili solo i campi di testo come destinazioni.

Se sei connesso a un’origine dati relazionale, puoi aggiungere collegamenti al foglio tra origini dati anche se i nomi dei campi non corrispondono. Ad esempio, se un’origine dati ha un campo Latitudine e un altro ha un campo Lat, puoi associare i campi utilizzando gli elenchi a discesa nella finestra di dialogo Aggiungi filtro. Quando utilizzi un’origine dati multidimensionali, il foglio di destinazione deve utilizzare la stessa origine dati del foglio di origine e i nomi dei campi di origine e di destinazione devono corrispondere. (In Tableau, le origini dati multidimensionali sono supportate solo su Windows.)