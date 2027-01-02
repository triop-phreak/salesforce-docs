---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 053701bcb8caae1c3f27e4cae42f9ddf5784167d623bfbe4753b3400736ba6a3
title: Creare una registrazione delle prestazioni.
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db3455183f845d5f89d637082127366d1cb3987881e134de88b48ee7db95e4cf
description: Enable and create a performance recording for a view on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Creare una registrazione delle prestazioni.

La funzione di registrazione delle prestazioni in Tableau registra le informazioni sulle prestazioni relative agli eventi chiave durante l’interazione con una cartella di lavoro. È quindi possibile visualizzare le metriche delle prestazioni in una cartella di lavoro creata da Tableau per analizzare e risolvere i problemi relativi a diversi eventi che notoriamente influiscono sulle prestazioni:

- Esecuzione della query
- Compilazione delle query
- Geocodifica
- Collegamenti alle origini dati
- Calcoli di layout
- Generazione di estrazioni
- Dati di miscelazione
- Rendering del server (solo Tableau Server)

L’assistenza di Tableau può chiederti la creazione di una cartella di lavoro delle prestazioni per aiutarti a diagnosticare i problemi di prestazioni.

Stai cercando Tableau Server su Windows? Vedi [Creare una registrazione delle prestazioni](https://help.tableau.com/current/server/it-it/perf_record_create_server.htm "Apre l’argomento in una nuova scheda del browser").

## Attivare la registrazione delle prestazioni per un sito

Per impostazione predefinita, la registrazione delle prestazioni non è abilitata per un sito. Un amministratore del server può attivare la registrazione delle prestazioni per sito.

1. Passa al sito per cui desideri attivare la registrazione delle prestazioni.
2. Seleziona Impostazioni:
    
    ![Pagina Metriche delle prestazioni della cartella di lavoro.](/tableau/current/it-it/server-linux/it-it/Img/server-workbook-perf-metrics-settings.png)
3. In Metriche delle prestazioni della cartella di lavoro, seleziona Registra le metriche delle prestazioni delle cartelle di lavoro.
4. Seleziona Salva.

## Avviare una registrazione delle prestazioni per una vista

1. Apri la vista per cui desideri registrare le prestazioni.
    
    All’apertura di una vista, Tableau Server aggiunge ":iid=<_n_\>" dopo l’URL. Questo è l’ID sessione. Ad esempio:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Digita `:record_performance=yes&` alla fine dell’URL della vista, immediatamente prima dell’ID della sessione. Ad esempio:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Seleziona il pulsante **Aggiorna** sulla barra degli strumenti.
4. Carica la vista.

## Visualizzare una registrazione delle prestazioni

Durante la registrazione delle prestazioni, sulla barra dei menu viene visualizzata una nuova icona:

![](/tableau/current/it-it/server-linux/it-it/Img/server_perf_recording.png)

Utilizzala per visualizzare una registrazione delle prestazioni:

1. Fai clic sull’icona Visualizza dati di registrazione prestazioni per aprire una cartella di lavoro delle prestazioni. Si tratta di una snapshot aggiornata dei dati delle prestazioni. È possibile continuare a creare altre snapshot man mano che lavori sulla vista; i dati delle prestazioni sono cumulativi.
2. Passa a una pagina diversa o rimuovi `:record_performance=yes` dall’URL per interrompere la registrazione.

## Utilizzo di una registrazione delle prestazioni

Per informazioni su come interpretare una registrazione delle prestazioni, consulta [Interpretare una registrazione delle prestazioni](https://help.tableau.com/current/server-linux/it-it/perf_record_interpret_server.htm).