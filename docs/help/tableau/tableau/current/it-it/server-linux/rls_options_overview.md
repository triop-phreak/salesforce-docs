---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24aed7fdcfa8a2f5bc5d5abd6f8cc8aa25d1bf2275d1e4e8188ed4a850403d7d
title: Panoramica delle opzioni di sicurezza a livello di riga in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8805369333709600d486095f2b6dda7ea4b692074875cea6be670508e7bd2add
description: Overview and comparison of row-level security options in Tableau.
---
[Passa al contenuto principale](#main-content)

# Panoramica delle opzioni di sicurezza a livello di riga in Tableau

Talvolta può essere utile filtrare i dati in base all’utente che li richiede. Ad esempio:

- Desideri che i venditori regionali visualizzino i dati di vendita solo per la propria regione.
- Desideri che i responsabili delle vendite visualizzino le statistiche solo per i venditori che fanno capo a loro.
- Desideri che gli studenti vedano le visualizzazioni basate solo sui punteggi dei loro test.

Un approccio di questo tipo al filtraggio dei dati è denominato sicurezza a livello di riga, o RLS (Row-Level Security). Esistono diversi metodi per ottenere la sicurezza a livello di riga, sia all’interno che all’esterno di Tableau, ciascuno con specifici vantaggi e svantaggi.

## Creare un filtro utente e mappare gli utenti ai valori manualmente

Il modo più semplice per ottenere la sicurezza a livello di riga in Tableau è tramite un filtro utente, in cui gli utenti vengono mappati manualmente ai valori. Ad esempio, puoi mappare manualmente un utente denominato "Alice" al valore "Est", in modo che veda solo le righe nell’origine dati in cui la colonna "Regione" è "Est".

Questo metodo è pratico ma richiede una manutenzione elevata ed è necessario prestare attenzione alla sicurezza. È necessario eseguirlo per ciascuna cartella di lavoro e devi aggiornare il filtro e ripubblicare l’origine dati in caso di modifiche alla base di utenti. Quando pubblichi una risorsa con questo tipo di filtro utente, devi impostare le autorizzazioni in modo che gli utenti non possano salvarla o scaricarla e rimuovere il filtro, ottenendo così l’accesso a tutti i dati.

Per maggiori informazioni, consulta [Creare un filtro utente e mappare gli utenti ai valori manualmente](https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters_create.htm#create-user-filter) nella Guida di Tableau Desktop e Web authoring.

## Creare un filtro utente dinamico utilizzando un campo di sicurezza nei dati

Utilizzando questo metodo, crei un campo calcolato che automatizza il processo di mapping degli utenti ai valori dei dati. Questo metodo richiede che i dati sottostanti includano le informazioni di sicurezza che desideri utilizzare per il filtraggio. Ad esempio, utilizzando un campo calcolato, la funzione USERNAME() e una colonna "Manager" nell’origine dati, puoi determinare se l’utente che richiede la vista è un manager e modificare di conseguenza i dati nella vista.

Poiché il filtraggio è definito a livello di dati ed è automatizzato dal campo calcolato, questo metodo è meno soggetto a errori rispetto al mapping manuale degli utenti ai valori dei dati. Quando pubblichi una risorsa con questo tipo di filtro utente, devi impostare le autorizzazioni in modo che gli utenti non possano salvarla o scaricarla e rimuovere il filtro, ottenendo così l’accesso a tutti i dati.

Per maggiori informazioni, consulta [Creare un filtro dinamico utilizzando un campo di sicurezza nei dati](https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters_create.htm#dynamic) nella Guida di Tableau Desktop e Web authoring.

## Utilizzare un criterio dati

A partire da Tableau 2021.4, quando Data Management è abilitato in Tableau Server o Tableau Cloud, gli utenti con una licenza Creator possono implementare la sicurezza a livello di riga tramite i criteri dati per le connessioni virtuali. Poiché le connessioni virtuali sono centralizzate e riutilizzabili, puoi gestire la sicurezza a livello di riga per ciascuna connessione in un’unica posizione, in modo sicuro e protetto, per tutti i contenuti che utilizzano tale connessione.

A differenza delle soluzioni precedenti per la sicurezza a livello di riga in Tableau, questo metodo non comporta lo stesso rischio di esporre le informazioni se un autore trascura di proteggere adeguatamente le autorizzazioni per la cartella di lavoro o l’origine dati, perché il criterio viene applicato sul server per ogni query.

La sicurezza a livello di riga tramite i criteri dati delle connessioni virtuali è stata sviluppata per superare le limitazioni delle altre soluzioni di sicurezza a livello di riga. È consigliabile utilizzare questa soluzione nella maggior parte delle situazioni.

Per maggiori informazioni sulla sicurezza a livello di riga tramite i criteri dati per le connessioni virtuali, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/server-linux/it-it/dm_vconn_overview.htm).

## Utilizzare la sicurezza a livello di riga esistente nel database

Molte origini dati dispongono di meccanismi integrati per la sicurezza a livello di riga. Se la tua organizzazione ha già configurato la sicurezza a livello di riga in un’origine dati, potresti essere in grado di sfruttare la funzionalità esistente.

Non è necessariamente meglio o più semplice implementare un modello integrato per la sicurezza a livello di riga rispetto al fatto di crearlo appositamente per Tableau. Queste tecniche sono generalmente utilizzate quando un’organizzazione ha già investito in tali tecnologie e desidera trarre vantaggio dall’investimento o deve applicare gli stessi criteri di sicurezza ad altri client di database oltre a Tableau.

Il vantaggio principale della sicurezza a livello di riga è che consente agli amministratori di implementare e controllare i criteri di sicurezza dei dati in una singola posizione: i relativi database.

Per maggiori informazioni, consulta [Sicurezza a livello di riga nel database](https://help.tableau.com/current/server-linux/it-it/rls_datasource.htm).

## Confronto delle opzioni per la sicurezza a livello di riga

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opzione per la sicurezza a livello di riga</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utile quando</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vantaggi</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Svantaggi</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro utente manuale</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Stai eseguendo una valutazione proof-of-concept o testando la funzionalità di filtro degli utenti</li><li>Stai creando una cartella di lavoro statica da utilizzare con un gruppo di utenti che non varia</li><li>Comprendi il rischio per la sicurezza dei dati di una configurazione errata delle autorizzazioni</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Semplice su piccola scala</li><li>Mapping facile da capire</li><li>Efficace per i test</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Manutenzione elevata</li><li>È necessario aggiornare il filtro e ripubblicare in caso di modifiche della base di utenti</li><li>Le autorizzazioni devono essere protette per impedire agli utenti di visualizzare dati non filtrati</li><li>Deve essere replicato in ogni cartella di lavoro</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro utente dinamico</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Non disponi di una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</li><li>I dati contengono informazioni che puoi utilizzare per filtrarli</li><li>Comprendi il rischio per la sicurezza dei dati di una configurazione errata delle autorizzazioni</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativamente facile da configurare</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Le autorizzazioni devono essere protette per impedire agli utenti di visualizzare dati non filtrati</li><li>Deve essere replicato in ogni cartella di lavoro o origine dati</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Criterio dati</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Hai una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span></li><li>I dati contengono informazioni che puoi utilizzare per filtrarli</li><li>La facilità della sicurezza dei dati è una preoccupazione significativa</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Centralizzato</li><li>Sicuro</li><li>Manutenzione ridotta</li><li>Le responsabilità per la sicurezza e l’analisi possono essere separate</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>È necessaria una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sicurezza a livello di riga nel database</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Il tuo database dispone di una funzionalità integrata per la sicurezza a livello di riga</li><li>Non utilizzi estrazioni</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>La funzionalità potrebbe essere già integrata nel database della tua organizzazione</li><li>I criteri possono essere applicati a client di database diversi da Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>È necessario utilizzare query live</li><li>Potrebbe avere limitazioni o requisiti. Il tuo team IT può identificarli</li></ul></td></tr></tbody></table>

## Quale opzione di sicurezza a livello di riga dovrei usare?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">La tua organizzazione ha una soluzione preferita per la sicurezza a livello di riga nel database applicabile per questo progetto?</td><td style="text-align: center;">→ Sì →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rls_datasource.htm" class="xref">Sicurezza a livello di riga nel database</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Hai una licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span>?</p></td><td style="text-align: center;">→ Sì →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Vedi <a href="https://help.tableau.com/current/server-linux/it-it/dm_vconn_overview.htm" class="xref">Informazioni su connessioni virtuali e criteri dati</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">Si tratta di una valutazione proof-of-concept, un test del filtro utente di base o una cartella di lavoro statica con utenti che non variano?</td><td style="text-align: center;">→ Sì →</td><td style="background-color: #f5f5f5;">Vedi <a href="https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters_create.htm#create-user-filter" target="_blank">Utilizzare un filtro utente manuale</a></td></tr><tr><td><p style="text-align: center;">↓ No ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Vedi <a href="https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters_create.htm#dynamic" target="_blank">Utilizzare un filtro utente dinamico</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>