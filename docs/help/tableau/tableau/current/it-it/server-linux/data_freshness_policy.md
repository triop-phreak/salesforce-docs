---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a69b7d6cbf9d4ffca2405af3607daff74a2fe7fa7f81fd188f6cafcc3e6dce0f
title: Impostare un criterio di aggiornamento dei dati per le cache delle query e Accelerazione vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/data_freshness_policy.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/data_freshness_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51fb6aaa822c3b29547ea7885af4c28e813de42571d57cf799c4fb90828a17a7
description: Set a data freshness policy to control how long Tableau caches query results for a workbook.
---
[Passa al contenuto principale](#main-content)

# Impostare un criterio di aggiornamento dei dati per le cache delle query

## Comprendere l’aggiornamento dei dati per le cache delle query

Hai creato la tua cartella di lavoro e il tuo team ne è entusiasta. Tuttavia, talvolta gli utenti devono fare clic sul pulsante Aggiorna per vedere i dati più aggiornati nella visualizzazione. Se hai creato la cartella di lavoro utilizzando una connessione live, perché è necessario aggiornare i dati? Per motivi di prestazioni.

Per migliorare le prestazioni, Tableau memorizza nella cache i risultati delle query utilizzate per recuperare i dati, in modo che alle visite successive possano essere riutilizzati e restituiti più velocemente. È possibile fare clic sul pulsante Aggiorna per recuperare i dati aggiornati, ma ciò può aumentare i potenziali costi in termini di prestazioni.

Per bilanciare le prestazioni e l’aggiornamento dei dati, imposta un criterio di aggiornamento dei dati per la cartella di lavoro. Quando imposti un criterio di aggiornamento dei dati, i dati vengono aggiornati all’ora specificata. Tableau non visualizzerà i dati memorizzati nella cache che non soddisfano i criteri di aggiornamento che hai impostato.

## Scegliere la soluzione migliore per la cartella di lavoro

Alcuni utenti potrebbero non volere la memorizzazione nella cache in modo da avere sempre i dati più recenti, mentre altri potrebbero preferire cache di grandi dimensioni per ridurre il sovraccarico e migliorare le prestazioni della cartella di lavoro. Il primo passaggio per impostare un criterio di aggiornamento dei dati è decidere qual è la soluzione più appropriata per la tua attività.

Per impostazione predefinita, Tableau Cloud aggiorna i dati memorizzati nella cache ogni 12 ore e i proprietari delle cartelle di lavoro possono impostare criteri di aggiornamento dei dati a livello di cartella di lavoro.

In Tableau Server, gli amministratori del server possono [impostare un criterio di memorizzazione nella cache predefinito per tutti i siti sul server](https://help.tableau.com/current/server/it-it/config_cache.htm) e i proprietari delle cartelle di lavoro possono impostare criteri di aggiornamento dei dati a livello di cartella di lavoro.

**Nota:** i criteri di aggiornamento dei dati non sono disponibili in Tableau Desktop o per le cartelle di lavoro che utilizzano estrazioni e origini dati basate su file.

## Modificare un criterio di aggiornamento dei dati della cartella di lavoro

Per modificare un criterio di aggiornamento dei dati della cartella di lavoro, devi essere il proprietario della cartella di lavoro e la cartella di lavoro deve avere una connessione live all’origine dati.

1. Accedi a un sito in Tableau Cloud o Tableau Server.
2. Dalla pagina Home o Esplora passa alla cartella di lavoro per cui desideri impostare un criterio.
3. Utilizza l’icona dei tre puntini (Altre opzioni) per aprire il menu.
4. Seleziona Modifica criterio di aggiornamento dei dati.
5. Scegli una delle seguenti opzioni:  
    Predefinito del sito (12 ore)  
    Sempre live (Tableau riceverà sempre i dati più recenti)  
    Verifica che i dati siano aggiornati ogni  
    Verifica che i dati siano aggiornati alle
6. Seleziona OK.

Predefinito del sito aggiorna i dati ogni 12 ore, il che rappresenta un’ottima opzione se i destinatari utilizzano regolarmente la dashboard, ma non hanno bisogno di dati aggiornati all’ultimo minuto.

Sempre live fornisce i dati più aggiornati in ogni momento, cosa che può aumentare il tempo di caricamento.

Verifica che i dati siano aggiornati ogni... consente di specificare la frequenza per l’aggiornamento dei dati con una granularità di minuti, ore, giorni o settimane.

Verifica che i dati siano aggiornati alle... consente di pianificare l’ora e il giorno per gli aggiornamenti dei dati. Se hai una riunione importante ogni lunedì, mercoledì e venerdì alle 09:00, puoi impostare l’aggiornamento dei dati in modo che avvenga alle 08:45 ogni lunedì, mercoledì e venerdì, in modo da disporre dei dati più aggiornati quando inizia la riunione.