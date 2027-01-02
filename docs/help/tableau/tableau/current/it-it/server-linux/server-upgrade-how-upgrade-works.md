---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ac2074483233d66374a2f90c5b6bd0aca6740f594dde69be2d3d0f64aa0df9b
title: Funzionamento dell’upgrade di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 453352b080f8cc84decbb5cf782d93e92355e6b72e8d241492072b784bd81b91
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Passa al contenuto principale](#main-content)

# Funzionamento dell’upgrade di Tableau Server

Quando viene eseguito l’upgrade da Tableau Server 2018.2 o versioni successive, non viene disinstallata la versione precedente. Il processo di upgrade è stato progettato per installare una nuova versione affiancata alla versione esistente, per poi passare dalla versione precedente a quella successiva.

Quando esegui un upgrade da TSM a TSM (dalla versione 2018.2.x a una versione successiva), devi mantenere installata e in esecuzione la versione esistente fino a poco prima dell’upgrade effettuato tramite lo script di upgrade. Se disinstalli la versione esistente prima dell’upgrade, non sarà possibile effettuare il processo. Per gli utenti finali, il risultato sarà la riduzione dei tempi di inattività perché la nuova versione viene installata mentre quella esistente è in esecuzione. L’unico momento in cui il server non è in funzione è il periodo in cui lo script di upgrade sta effettivamente eseguendo l’upgrade alla nuova versione.

Dopo aver eseguito l’upgrade e installato la nuova versione, puoi disinstallare la versione precedente quando preferisci. Puoi lasciare la versione meno recente installata per un tempo indefinito, anche se potresti scegliere di disinstallarla per liberare lo spazio del disco occupato da file specifici. Per comprendere la differenza tra la disinstallazione di Tableau Server e la rimozione completa di tutti gli aspetti di Tableau Server, consulta [Disinstallazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/uninstall_server.htm).

L’upgrade di Tableau Server richiede un arresto e un riavvio del server come parte del processo. Durante questa procedura di arresto/riavvio, Tableau Server non è disponibile.