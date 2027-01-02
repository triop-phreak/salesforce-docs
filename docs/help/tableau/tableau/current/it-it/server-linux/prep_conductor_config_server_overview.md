---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd60e7c2ea10877d16bc62d7b6671b646a59c8fe68e56097771c5c1b649886a9
title: Abilitare e configurare Tableau Prep Conductor su Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cb5fd27578aae1703fe4e11dc3e990b0b18b5b8b5b3c590d22e5d3579e17c44
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Abilitare e configurare Tableau Prep Conductor su Tableau Server

_Supportato in Tableau Server versione 2019.1 e successive._

Tableau Prep Conductor è concesso in licenza tramite Data Management, secondo la distribuzione, che è basata sugli utenti o basata sui core. Una distribuzione include un’installazione di Tableau Server di produzione con licenza e le installazioni di Tableau Server non di produzione con licenza che supportano l’installazione di produzione. Per ulteriori informazioni sulla distribuzione, consulta la [Guida all’implementazione di Tableau](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_welcome.htm).

Per maggiori informazioni sul funzionamento della licenza di Tableau Prep Conductor, consulta [Licenza di Data Management](https://help.tableau.com/current/server-linux/it-it/dm_license.htm).

### Topologia server

Quando installi Tableau Server e abiliti Tableau Prep Conductor utilizzando il codice prodotto di Data Management, Tableau Prep Conductor viene automaticamente abilitato dal programma di configurazione.

Per impostazione predefinita, per le installazioni distribuite è abilitata un’istanza di Tableau Prep Conductor in tutti i nodi in cui è installato Gestione componenti in background. Nell’esempio seguente, Tableau Prep Conductor è abilitato sui nodi 2 e 3 dove sono abilitate anche istanze di Gestione componenti in background, ma non sui nodi 1, 4 e 5.

![Pagina di stato di Tableau Server che mostra Tableau Prep Conductor abilitato sui nodi 2 e 3 dove sono abilitate anche istanze di Gestione componenti in background, ma non sui nodi 1, 4 e 5.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_multinode.png)

Di seguito è riportata una rappresentazione visiva di tale flusso di lavoro:

![Un diagramma di flusso che guida l'utente attraverso il processo di installazione e configurazione di un nuovo Tableau Server, nonché di aggiornamento di uno esistente.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_config_server_workflow.png)

## Fase successiva:

Nuove installazioni di Tableau Server: [Fase 1 (Nuova installazione): Installare Tableau Server con Tableau Prep Conductor](https://help.tableau.com/current/server-linux/it-it/prep_conductor_new_install.htm)

Installazioni Tableau Server esistenti: [Fase 1 (Installazione esistente): Attivare Tableau Prep Conductor](https://help.tableau.com/current/server-linux/it-it/prep_conductor_add_to_existing_install.htm)

### Chi può farlo

Gli amministratori del server possono installare Tableau Server e abilitare Tableau Prep Conductor.

Le impostazioni a livello di server possono essere configurate dagli amministratori di Tableau Server, mentre le impostazioni a livello di sito possono essere configurate dagli amministratori di Tableau Server e del sito Tableau.

## Altri articoli in questa sezione