---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e7a00f3adcdb5c056a5f53d2885028f6cc6af3233c946727f078179d70a2d1b
title: Aggiornamento dell’istanza RDS
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bf404c68e571673c8ff768ad2edecf1dd9acd75b7feda5365c0e49dfbf3c1ac
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Aggiornamento dell’istanza RDS

Se rilevi che l’istanza RDS attualmente in uso per ospitare il repository di Tableau presenta un collo di bottiglia nelle prestazioni, puoi aggiornare l’istanza RDS a una dimensione più estesa. In questo argomento vengono descritti i passaggi da seguire per aggiornare l’istanza di RDS.

1. [Eseguire il backup dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/db_backup.htm).
2. Arresta Tableau Server:
    
    `tsm stop`
3. Dopo aver verificato l’arresto del server, accedi alla console di gestione di AWS e apri la console RDS di Amazon all’indirizzo
    
    https://console.aws.amazon.com/rds/.
4. Nel riquadro di navigazione, scegli **Database** e quindi l’istanza DB che desideri modificare.
5. Scegli **Modifica**. Viene visualizzata la pagina Modifica istanza DB.
6. Modifica l’istanza RDS impostando la classe di istanza DB su quella desiderata.
7. Scegli **Applica subito** per assicurarti che le modifiche vengano applicate subito. Per informazioni più dettagliate, consulta [Modifica di un’istanza database che esegue il motore di database PostgreSQL](https://docs.aws.amazon.com/it_it/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) sul sito AWS.
8. Monitora lo stato dell’istanza RDS nella console di AWS. L’operazione può richiedere alcuni minuti, ma quando lo stato visualizzato è Disponibile, puoi avviare Tableau Server e riprendere le normali operazioni:
    
    `tsm start`

## Chi può farlo

L’amministratore di Tableau Server che ha accesso all’account Amazon RDS può eseguire tutti i passaggi necessari per l’upgrade dell’istanza di Amazon RDS.