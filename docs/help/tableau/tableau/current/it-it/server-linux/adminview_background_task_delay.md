---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cf99654aad3d5302ad93e0bf3c4c4bb300199996295696793fbbb0b82f4f260
title: Ritardo dell’attività in background
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b73cca87b1f6fe508b31804235b3d2c052e611b6e8c9a425cd18b8e0187acbc
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Passa al contenuto principale](#main-content)

# Ritardo dell’attività in background

**Nota:** questa vista è disponibile solo per gli amministratori del server. Per accedere alle viste del server nelle distribuzioni multi-sito, fai clic sul menu del sito e seleziona **Gestisci tutti i siti**. Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) .

La vista Ritardo dell’attività in background consente di visualizzare il ritardo per le attività di flusso, le attività di aggiornamento dell’estrazione e le attività di sottoscrizione, ovvero la quantità di tempo che intercorre tra il momento in cui sono pianificate per l’esecuzione e quello in cui vengono effettivamente eseguite. Puoi utilizzare la vista per aiutarti a identificare i punti in cui puoi migliorare le prestazioni del server distribuendo la programmazione delle attività e ottimizzando le attività stesse.

![Grafico a dispersione che rappresenta visivamente il tempo di attesa per estrazioni e sottoscrizioni nell’arco di cinque giorni.](/tableau/current/it-it/server-linux/it-it/Img/adminview_background_task_delay.png)

Di seguito sono indicate le possibili cause dei ritardi e le modalità di riduzione dei ritardi:

- Molte attività sono programmate per lo stesso orario. Nella vista di esempio, le attività che mostrano lunghi ritardi sono raggruppate alla stessa ora ogni giorno, creando picchi nel tempo di attesa. Nota che puoi impostare il filtro Linea temporale su un singolo giorno per visualizzare i ritardi delle attività per ora e identificare le ore del giorno che hanno molte attività pianificate contemporaneamente. Una soluzione a questo problema può essere quella di distribuire le attività in fasce orarie non di punta per ridurre il carico sul server.
- Le attività specifiche richiedono molto tempo per l’esecuzione e impediscono l’esecuzione di altre attività. Per esempio, ci potrebbe essere un lavoro di aggiornamento dell’estrazione che si connette ad una origine dati lenta o che sta elaborando una grande quantità di dati. Usa la vista amministrativa Attività in background per estrazioni per identificare quali attività di aggiornamento delle estrazioni vengono eseguite lentamente. A questo punto puoi ottimizzare l’operazione di aggiornamento dell’estrazione filtrando i dati, aggregando i dati o creando più origini dati per singole tabelle in un’origine dati.
- Altri processi server vengono eseguiti contemporaneamente e utilizzano risorse del server e rallentano le prestazioni. Monitora l’utilizzo della CPU e della memoria dei processi del server per vedere quali processi utilizzano più risorse e quindi regola la configurazione dei processi sul tuo server.