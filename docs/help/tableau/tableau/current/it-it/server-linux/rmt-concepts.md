---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bc28ded5511e630aab84de6d74c9b43bae4e5157c6d0c17a68da7aaeab7af94
title: Concetti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9381de4a009f705cbf9c53c606da91bb60ce7b8803bbbd54a6f8204e2c0f5b9f
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Concetti

Questo documento spiega brevemente alcuni concetti fondamentali di Tableau Resource Monitoring Tool e definisce alcuni termini che vedrai spesso.

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Potrai comunque continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

## Agente

L’agente Resource Monitoring Tool viene eseguito come servizio in background su ciascuno dei tuoi server Tableau. Deve essere installato su tutti i nodi di un’installazione di Tableau Server che desideri monitorare.

L’agente è un processo leggero che controlla l’attività di Tableau e le prestazioni generali del server su cui è installato. Questi dettagli vengono poi riportati al server Resource Monitoring Tool.

## Server Resource Monitoring Tool (server RMT)

Il server Resource Monitoring Tool ospita l’applicazione Web con cui interagiscono gli utenti. Svolge anche gran parte dell’elaborazione in background per raccogliere e monitorare i dati provenienti dagli agenti. Verrà utilizzato il termine **Server RMT** per fare riferimento a questo componente.

## Ambiente

_Ambiente_ è il termine utilizzato per fare riferimento a un’installazione di Tableau Server a nodo singolo o a un cluster Tableau Server. Nell’interfaccia Web del server RMT ogni nodo di Tableau Server è denominato **Server**.

Resource Monitoring Tool è in grado di monitorare più installazioni di Tableau Server. Ad esempio, si possono avere sia la produzione che la gestione dei server Tableau. In Resource Monitoring Tool, è possibile creare due ambienti_(__Produzione e Gestione_) e monitorare entrambi i cluster di Tableau Server.

## Stato ambiente

Lo _stato dell’ambiente_ indica lo stato dell’ambiente Tableau attuale. Lo stato è determinato dal numero e dal tipo di incidenti e dallo stato dei vari processi di Tableau. Le sezioni seguenti descriveranno cosa significa ogni stato in questi termini.

#### OK

![Icona di operazione riuscita.](/tableau/current/it-it/server-linux/it-it/Img/rmt-env-status-ok.png)

Al momento non si è verificato alcun avviso o incidente critico e non ci sono attualmente processi con esito negativo.

#### Avviso

![Icona di avviso.](/tableau/current/it-it/server-linux/it-it/Img/rmt-env-status-warning.png)

L’ambiente è in uno stato di **avviso** quando una delle seguenti condizioni è vera:

- Oggi si è verificato almeno un evento imprevisto di avviso.
- Un processo è **senza licenza.**
- Un processo è **offline.**

#### Critico

![Nessuna icona.](/tableau/current/it-it/server-linux/it-it/Img/rmt-env-status-critical.png)

L’ambiente è in uno stato **critico** quando una delle seguenti condizioni è vera:

- Oggi si è verificato almeno un evento imprevisto critico.
- Il gateway primario è **offline.**
- Tutte le istanze di un processo sono **senza licenza.**
- Tutte le istanze di un processo sono **offline.**

## Server

_Server_ è il termine utilizzato per riferirsi a ogni nodo dell’installazione di Tableau Server. Tutti i computer su cui viene installato l’agente Resource Monitoring Tool sono considerati _server_.