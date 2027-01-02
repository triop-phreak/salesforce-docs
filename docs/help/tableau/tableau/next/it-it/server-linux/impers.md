---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b6f3c01b65fd48f15af37279a2999b27a097ed8eee8a67d490ad808cb8120ad
title: Rappresentazione del server SQL
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/impers.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e738a5a1388c1f3b58716f135c306e74eb0f2b3598781d32ef88aebc85ff87f1
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Passa al contenuto principale](#main-content)

# Rappresentazione del server SQL

L’impersonificazione nel contesto di Tableau Server consente a un account utente di agire per conto di un altro account utente. Puoi configurare Tableau e Microsoft SQL Server per eseguire l’impersonificazione degli utenti del database, in modo che l’account del database di SQL Server utilizzato da Tableau Server esegua le query per conto degli utenti del database di SQL Server, che sono anche utenti di Tableau.

Il vantaggio principale di questa funzionalità è che consente agli amministratori di implementare e controllare i propri criteri di sicurezza dei dati in un unico posto: i relativi database. Quando gli utenti di Tableau accedono a una vista con connessione live a un database di SQL Server, la vista visualizza solo i dati che gli utenti sono autorizzati a vedere. Un ulteriore vantaggio, consiste nel fatto che gli utenti non devono rispondere a un prompt di accesso al database quando aprono la vista. Inoltre, i publisher delle cartelle di lavoro non devono basarsi sui filtri specifici dell’utente per limitare le informazioni visualizzate nelle viste.

## Altri articoli in questa sezione