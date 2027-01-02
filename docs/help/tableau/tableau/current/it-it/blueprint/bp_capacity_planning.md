---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d4fc5bbfb6d3dfc06aa5fa1c531393444667d3f01e45460135be60e7469e4a0
title: Pianificazione della capacità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72fe752841fe09275f006388e94534f8fc66f41d59054b10ca8bafbacd4609ea
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Passa al contenuto principale](#main-content)

# Pianificazione della capacità

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questo argomento si riferisce solo a Tableau Server.

Per ottenere prestazioni ottimali con Tableau Server e avere una capacità adeguata all’aumento dei carichi di lavoro è necessario pianificare la crescita. La pianificazione della capacità consente di ridimensionare l’infrastruttura in base al maggiore utilizzo dell’analisi e alla rapida adozione all’interno dell’organizzazione, per garantire sufficiente capacità aggiuntiva e ridurre il rischio di carenza di risorse e conflitti sulle risorse condivise. Per il dimensionamento futuro del server e per pianificare la capacità si utilizzano i dati delle prestazioni, i programmi di onboarding degli utenti e i risultati dei test di carico.

Fattori che possono influenzare la pianificazione della capacità:

- Un nuovo set di origini di dati insieme a una dashboard che attira l’attenzione dell’intera azienda.
- Potenziamento delle competenze e aumento del ricorso all’analisi nelle operazioni quotidiane dell’azienda.
- Nuove funzionalità disponibili nella piattaforma, che possono aumentare l’interattività complessiva degli utenti.
- Variazioni nella strategia dei dati sottostanti, alla base delle dashboard, in termini di volume, di complessità, di modifica della tecnologia del database, di sicurezza degli utenti e così via.

Per completare la tabella di seguito, dovrai aggregare il conteggio degli utenti ricavato dalla scheda [Utenti di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_users.htm) nel [Pianificatore Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_it-IT.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Anno 1*</p></th><th><p>Anno 2</p></th><th><p>Anno 3</p></th></tr></thead><tbody><tr><td><p>Utenti totali</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nodi</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Core totali</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Nota: in base al numero di utenti e alla frequenza delle operazioni di onboarding, puoi considerare intervalli semestrali, trimestrali o mensili.