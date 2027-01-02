---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c06ea01f56711bcc85bdeab2171bb3bc1ce7dde8bc1414b9398bd35aa9aeffc
title: Aggiornamento di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68fbe7daa68cec2587ee77bfe4010ec26b1f1176b794cd9f4bc5630be8e12efa
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Aggiornamento di Tableau

Quando si aggiorna un’installazione di Tableau Server monitorata da Tableau Resource Monitoring Tool, devono essere seguiti alcuni passaggi aggiuntivi.

## Assicurarsi che Resource Monitoring Tool supporti la nuova versione di Tableau

Prima di aggiornare Tableau, è necessario assicurarsi che la versione installata di Resource Monitoring Tool supporti la versione di Tableau di cui si sta eseguendo l’aggiornamento.

Il modo più veloce per eseguire questa verifica consiste nell’accedere all’interfaccia Web di Resource Monitoring Tool e passare alle schermata _Admin_ | _Environments_. Modifica l’ambiente che stai aggiornando e controlla il menu a discesa _Tableau Version_ per la versione dell’aggiornamento.

## Arrestare gli agenti

Gli agenti Resource Monitoring Tool dovrebbero essere arrestati mentre si esegue l’aggiornamento di Tableau Server. Esegui la procedura seguente su ogni computer del cluster di Tableau Server:

Esegui questo comando come utente `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Eseguire l’upgrade di Tableau

Segui la normale procedura di aggiornamento di Tableau Server. Questo processo è descritto nella [documentazione di Tableau Server](https://help.tableau.com/current/server/it-it/upgrade.htm).

## Aggiornare la versione di Tableau in Resource Monitoring Tool

1. Accedi all’interfaccia Web di Resource Monitoring Tool.
2. Vai ad _Admin_ | _Environments_
3. Modifica l’ambiente aggiornato.
4. Modifica la _Tableau Version_ in modo che corrisponda

## Riavviare gli agenti

Dopo che l’aggiornamento è stato completato, sei pronto a riavviare gli agenti di Resource Monitoring Tool. Esegui la procedura seguente su ogni computer del cluster di Tableau Server:

Esegui questo comando come utente `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Chi può farlo

Per eseguire l’upgrade di Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

- Accesso sudo completo per l’utente sul computer in cui stai installando Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.
- Account di amministratore per Resource Monitoring Tool.