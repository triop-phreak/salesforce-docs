---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be1009b1a9d5134808125393796204d076d982d1f62536de14644915de24ef4e
title: Installare l’agente tramite l’interfaccia Web
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89fcc474d7ac4e963984e10dac55240cdee5d47e74e70944a5b087101ea0a9e5
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Installare l’agente tramite l’interfaccia Web

L’agente è un processo leggero che consuma pochissime risorse del server e invia i dati al server Resource Monitoring Tool (server RMT). Installa l’agente Resource Monitoring Tool su ogni nodo di Tableau Server. Per installare e registrare un agente, scarica il file di configurazione di bootstrap dell’agente e salvalo in una posizione accessibile dai nodi dell’agente Resource Monitoring Tool.

L’installazione tramite l’interfaccia Web è attualmente supportata solo per le installazioni Windows. Se desideri eseguire l’installazione in Linux, consulta [Installare l’agente tramite la riga di comando](https://help.tableau.com/current/server-linux/it-it/rmt-admin-agent-install-cli.htm).

**Nota**: a partire dalla versione 2026.3.4, un aggiornamento del programma di installazione di Windows ha modificato leggermente il flusso di lavoro dell’installazione.

## Prima dell’installazione

- Scarica il file di bootstrap. **I file di bootstrap sono validi solo per 24 ore dopo il download. Dovrai rigenerare il file di bootstrap se quello che stai utilizzando ha più di 24 ore.**
- La registrazione dell’agente dovrà comunicare sia tramite un endpoint https che RabbitMQ per essere completata. Assicurati che entrambe le porte 443 e 5672 siano aperte per queste comunicazioni.

## Passaggi per scaricare il file di bootstrap dell’agente

Utilizza la procedura seguente se non hai ancora scaricato il file di bootstrap dal server RMT.

1. Usando l’interfaccia Web (_https://<nomehost>_) sul server RMT, dal menu Admin seleziona Environments.
2. Il file di bootstrap può essere scaricato direttamente dalla scheda della panoramica dell’ambiente nella home page.
    
    **Nota:** se non hai creato un ambiente durante l’installazione del server RMT, segui i passaggi da 12 a 15 descritti nell’argomento [Installare il server RMT tramite l’interfaccia Web](https://help.tableau.com/current/server-linux/it-it/rmt-admin-master-install.htm).
3. Salva il file di configurazione di bootstrap in una posizione accessibile dai nodi Tableau Server in cui installerai l’agente Resource Monitoring Tool.

## Passaggi per installare l’agente

L’installazione tramite l’interfaccia Web è attualmente supportata solo per le [installazioni Windows](https://help.tableau.com/current/server-linux/it-it/rmt-admin-agent-install.htm#steps-to-install-agent). Se desideri eseguire l’installazione in Linux, consulta [Installare l’agente tramite la riga di comando](https://help.tableau.com/current/server-linux/it-it/rmt-admin-agent-install-cli.htm).

## Chi può farlo

Per installare Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

- Autorizzazioni di amministratore sul computer in cui desideri installare Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.

## Fasi successive

[Configurazione del server Resource Monitoring Tool](https://help.tableau.com/current/server-linux/it-it/rmt-config-configGui.htm#post-install-config)