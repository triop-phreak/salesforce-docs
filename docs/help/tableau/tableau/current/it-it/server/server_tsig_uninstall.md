---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b933ef8def8e7137ea241cf7d4bb1120df5537d2581b9940609727fc8e188ac
title: Disinstallare Gateway indipendente da Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/it-it/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c7b5099e52e34dd046dca69284443dead0c5c56bcad38df5e2f3ddf4db75707
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Disinstallare Gateway indipendente da Tableau Server

Questo argomento illustra il processo di disinstallazione di Gateway indipendente Tableau Server.

## Disinstallazione di Gateway indipendente

La disinstallazione di Gateway indipendente è un processo in due fasi:

1. Disabilita l’istanza di Gateway indipendente in Tableau Server utilizzando TSM.
    
    Per disabilitare Gateway indipendente in Tableau Server, esegui questo comando al prompt dei comandi del nodo iniziale di Tableau Server:
    
    tsm topology external-services gateway disable
2. Disinstalla l’istanza di Gateway indipendente che stai aggiornando dal computer su cui è in esecuzione.
    
    Per disinstallare Gateway indipendente da un computer Windows, esegui il programma di installazione e seleziona Disinstalla. Al termine del programma di installazione, Gateway indipendente sarà stato disinstallato.

Per disinstallare un’istanza di Gateway indipendente, rimuovila dal cluster di server utilizzando TSM, quindi, una volta che Tableau Server è completamente riconfigurato, disinstalla Gateway indipendente dal computer in cui è stato installato. Quando si utilizza TSM per rimuovere l’istanza da Tableau Server, TSM non invia più alcuna comunicazione all’istanza di Gateway indipendente, quindi Gateway indipendente non è a conoscenza di eventuali modifiche alla configurazione. Tuttavia, Gateway indipendente continua a rispondere in base all’ultima configurazione nota e Tableau Server continua ad accettare tali risposte. È inoltre necessario rimuovere l’istanza di Gateway indipendente dal computer su cui è in esecuzione.