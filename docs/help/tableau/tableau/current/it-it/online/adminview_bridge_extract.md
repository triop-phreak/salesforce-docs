---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c02de9f108f880acc9641a4d83631f6f5d4e09a423afb33da65ba008e1aae9e7
title: Estrazioni Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfb9358d9f2761dfcea3bb5ec2a0171f0dcbf75be1a03034acb995d24c3a0a9e
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Estrazioni Bridge

La vista amministrativa Estrazioni Bridge registra le attività di aggiornamento eseguite negli ultimi 30 giorni da Tableau.

![Un grafico a linee mostra gli aggiornamenti delle estrazioni nel tempo, accompagnato da un secondo grafico che illustra il numero di errori delle estrazioni in base al motivo.](/tableau/current/it-it/online/it-it/Img/adminview_bridge_extracts.png)

Questa vista amministrativa predefinita può aiutare a rispondere alle seguenti domande che l’amministratore del sito potrebbe avere sugli aggiornamenti eseguiti da uno o da tutti i client Bridge registrati sul sito:

- **Tasso di errore:** quante volte gli aggiornamenti hanno esito positivo e quante generano errori? Se gli aggiornamenti hanno un risultato di errore, quali sono le cause?
- **Richieste effettuate:** quanti aggiornamenti sono pianificati?
- **Tempo trascorso:** quanto tempo richiede l’aggiornamento?
- **Saturazione:** quanto è impegnato ogni client?

Puoi filtrare la vista in base al nome del client, alla data di creazione dell’origine dati di estrazione, al nome dell’origine dati di estrazione e alla durata dell’aggiornamento.

### Note su questa vista

- Se non vedi nessun dato nella vista amministratore, verifica di avere un client Bridge associato al tuo sito. In alternativa, modifica il valore del filtro "Estratto creato" nell’angolo superiore destro della vista.
- Se non vengono visualizzati i dati basati sulla durata previsti nella vista, deseleziona il filtro "Durata media dell’aggiornamento (secondi)" facendo clic sull’icona Mostra tutti i valori (![Icona del filtro con una X rossa.](/tableau/current/it-it/online/it-it/Img/adminview_show_all_values.png)).
- Nella tabella "Errori di aggiornamento dell’estratto comune", passa il puntatore del mouse su ogni barra per vedere l’errore e i dettagli dell’errore. Se c’è più di un’origine dati associata all’errore, viene visualizzato un asterisco (\*).
- In alcuni casi, i dati nella vista _Attività Bridge per estrazioni_ sono mancanti o incompleti. Questo perché la vista non include determinati processi, ad esempio quelli annullati o non riusciti. Utilizza _Attività in background per estrazioni_ per visualizzare le attività specifiche dell’estrazione.