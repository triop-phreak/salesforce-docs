---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05a7dd4a781258e3e089ef87a73de266d3611c1234a2c289e91628569f53873c
title: Aggiungere un account Amministratore
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d32a48582f8836129e82a10f5c31c2377a5eadd6445201dbab283ba55b3a5616
description: Add the initial administrator account to activate Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Aggiungere un account Amministratore

L’ultimo passaggio dell’attivazione di Tableau Server consiste nell’aggiungere l’account amministratore iniziale. L’amministratore disporrà di tutti i tipi di accesso al server, compresa la possibilità di gestire utenti, gruppi e progetti.

Il server deve essere in esecuzione al momento della creazione dell’utente amministratore iniziale.

Se hai configurato l’archivio identità di Tableau Server per l’utilizzo di LDAP o Active Directory, l’utente amministratore iniziale specificato deve essere un account nella directory. L’utente amministratore iniziale è in genere un account distinto rispetto all’account utente nel computer di Tableau Server utilizzato per eseguire `tsm`.

Questi account possono tuttavia essere gli stessi se hai configurato l’archivio identità di Tableau Server in modo da utilizzare LDAP o Active Directory e l’utente amministratore iniziale è membro del gruppo `tsmadmin` nel computer di Tableau Server.

## Prerequisiti

Prima di eseguire di nuovo le procedure su questo argomento, completa i seguenti prerequisiti come descritto in [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm):

- [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm)
- [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm)
- [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm)

Al termine dell’inizializzazione di Tableau Server, il programma di installazione visualizzerà una pagina per creare l’amministratore di Tableau Server.

- Se hai configurato un archivio identità locale durante la configurazione, specifica un nome e una password che desideri utilizzare.
- Se hai configurato un archivio identità LDAP o Active Directory durante la configurazione, specifica un account utente che è un membro della directory.
- Il valore `username` non può includere una chiocciola (@), a meno che il suffisso del nome utente non corrisponda al dominio primario di Tableau Server. Ad esempio, se Tableau Server si connette al dominio "myco.com", non è possibile utilizzare il nome utente "user@example.com@myco.com".

Se stai effettuando l’installazione in remoto, devi accedere a TSM nel computer fisico in cui è installato Tableau Server oppure accedere al computer da remoto ed eseguire il comando tabcmd [initialuser](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#initialu) da una shell.

Devi creare l’account amministratore iniziale per Tableau Server.

- Se hai configurato un archivio identità locale durante la configurazione, specifica un nome e una password che desideri utilizzare.
- Se hai configurato un archivio identità LDAP o Active Directory durante la configurazione, specifica un account utente che è un membro della directory.
- Il valore `username` non può includere una chiocciola (@), a meno che il suffisso del nome utente non corrisponda al dominio primario di Tableau Server. Ad esempio, se Tableau Server si connette al dominio "myco.com", non è possibile utilizzare il nome utente "user@example.com@myco.com".

Per creare l’utente iniziale, esegui il comando `tabcmd` seguente:

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

Ad esempio:

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

Se esegui il protocollo HTTP su una porta diversa dalla numero 80, specifica la porta dopo il nome dell’host, ad esempio: `--server http://localhost:8080`.

Dopo aver eseguito il comando, la shell richiederà una password amministratore.

## Fasi successive

Dopo aver creato l’account amministratore di Tableau Server, continua la distribuzione utilizzando gli argomenti relativi alla configurazione disponibili in [Attività successive all’installazione](https://help.tableau.com/current/server-linux/it-it/config_post_install.htm)

**Importante**: se desideri utilizzare le viste amministrative integrate, devi installare il driver di PostgreSQL. È possibile trovare collegamenti e istruzioni di installazione dei driver per tutti i connettori supportati alla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).