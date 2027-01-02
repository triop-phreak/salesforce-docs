---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c5fc7bccd534caf332afcd29f7da6454357ca5b0bb3e6d6dfb7cb20997ab214
title: Processo di aggiornamento delle miniature
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3198795b47d9bf211d9fe0b74b737efffce8f8a75e64949e9645b926283cc46d
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[Passa al contenuto principale](#main-content)

# Processo di aggiornamento delle miniature

In Tableau Server versione 2019.1 e successive, le cartelle di lavoro e le viste utilizzano miniature con risoluzioni più elevate. Quando effettui l’upgrade a Tableau Server versione 2019.1 o a una versione successiva, Gestione componenti in background esegue il processo di accodamento dell’upgrade delle anteprime e il processo di upgrade delle anteprime per aggiornare le anteprime di tutte le viste che non sono state modificate o pubblicate dalla versione 2018.2 di Tableau e le converte da immagini di anteprima a bassa risoluzione (192 x 192 pixel) in anteprime ad alta risoluzione (300 x 300 pixel) come mostrato nella seguente figura.

**Nota:** a partire da Tableau Server versione 2020.2 e successive, il processo di upgrade delle anteprime è disattivato per impostazione predefinita. Gli amministratori del server possono utilizzare tabcmd per eseguire il processo di upgrade delle anteprime. Per maggiori informazioni, consulta [upgradethumbnails](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#upgradethumbnails).

![Mappa termica di vari indicatori di integrità per Paese.](/tableau/current/it-it/server-linux/it-it/Img/adminview_backgrounder_upgrade_thumnails.png)

Quando il processo di upgrade delle anteprime aggiorna le immagini di anteprima, la data di modifica della vista cambia in modo da corrispondere alla data di aggiornamento dell’anteprima. Il processo di upgrade delle anteprime non cambia la data di modifica delle cartelle di lavoro quando aggiorna le anteprime contenute nella vista.

A seconda del numero di cartelle di lavoro, il processo di aggiornamento delle miniature può durare da alcuni minuti fino ad alcune ore. Puoi notare che l’utilizzo della CPU nei nodi di Gestione componenti in background è superiore al normale durante l’esecuzione del processo di upgrade delle anteprime. Inoltre, puoi notare che le immagini delle miniature possono apparire a bassa risoluzione fino a una settimana dopo l’aggiornamento di Tableau Server alla versione 2019.1 o successive, mentre il processo di aggiornamento delle miniature elabora tutte le immagini di miniatura utilizzate nelle cartelle di lavoro. Ti consigliamo di attendere il completamento del processo di aggiornamento delle miniature prima di eseguire il backup di Tableau Server.

Dopo la prima esecuzione del Processo di aggiornamento delle miniature, questo sarà eseguito su base settimanale in modo predefinito. Il processo di aggiornamento delle miniature viene eseguito con la minima priorità e crea un’attività per cartella di lavoro nella tabella background\_jobs, per aggiornare le eventuali miniature a bassa risoluzione. Le miniature a bassa risoluzione pubblicate in Tableau Server da Tableau Desktop con versione 2018.3 e precedenti vengono eliminate automaticamente ogni settimana all’esecuzione del Processo di aggiornamento delle miniature.

## Risoluzione dei problemi

Puoi visualizzare lo stato del processo di aggiornamento delle miniature utilizzando la vista [Attività di background per la vista amministrativa senza estrazioni](https://help.tableau.com/current/server-linux/it-it/adminview_backgrnd_nonextract.htm). Il processo di aggiornamento delle miniature può visualizzare lo stato positivo o di errore.

Processo di aggiornamento delle miniature non riuscito, oppure è stato completato ma alcune anteprime sono ancora a bassa risoluzione.

Se le credenziali non sono corrette, il processo di aggiornamento delle miniature potrebbe visualizzare il messaggio di errore. In tal caso, le miniature della cartella di lavoro saranno comunque visualizzate in modo sfocato, a bassa risoluzione (192 x 192 pixel). Aggiorna le credenziali e il processo di aggiornamento delle miniature aggiornerà le miniature della cartella di lavoro alla prossima esecuzione.