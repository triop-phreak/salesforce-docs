---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c9c1ea40ad1dd12fdafd41acc4ff4bb292595b88cee6ef5c5825ae97da9b850
title: Requisiti per la rappresentazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/impers_requ.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66759fd2b5711e8c94340164c4a7a9b2186693dbfce114f6759837511cc9e752
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Requisiti per la rappresentazione

Ecco cosa serve per utilizzare la funzionalità:

- **Connessione live solo a SQL Server:** è possibile utilizzare l’impersonificazione solo per le viste che dispongono di una connessione live a un database di SQL Server, versione 2005 o successive.
- **Account di database singoli:** ogni persona che accederà alla vista deve disporre di un account esplicito e individuale nel database di SQL Server a cui si connette la vista. I membri di un gruppo di Active Directory (AD) non possono essere impersonati. Ad esempio, se Rosa Bianchi è un membro del gruppo Vendite di AD e l’amministratore di database aggiunge il gruppo Vendite AD al database di SQL Server, Jane non può essere impersonata.
- **Credenziali e tipo di autenticazione corrispondenti:** le credenziali di ogni account utente di Tableau e il tipo di autenticazione utente di Tableau devono corrispondere alle credenziali e al tipo di autenticazione nel database di SQL Server. Ad esempio, se l’account utente di Tableau Server di Rosa Bianchi è `MyCo\jsmith`, anche il nome utente sul database di SQL Server deve essere `MyCo\jsmith`. SQL Server deve utilizzare l’autenticazione integrata di Windows.
- **Prerequisiti di SQL Server:** in SQL Server dovresti disporre di una tabella di sicurezza dei dati, di una vista che consente di applicare la sicurezza dei dati e dovresti richiedere agli utenti del database di utilizzare la vista.
- **Account IMPERSONATE di SQL:** è necessario un account di database di SQL Server con autorizzazione IMPERSONATE per gli utenti del database. Potrebbe essere un account con il ruolo sysadmin oppure un account con l’autorizzazione IMPERSONATE per ogni singolo account utente (consulta l[MSDN article on EXECUTE AS](http://msdn.microsoft.com/en-us/library/ms181362.aspx)) (articolo di MSDN su ESEGUI COME). L’account di SQL Server deve essere uno dei seguenti:
    
    - L’account servizio Esegui come di Tableau Server. Vedi [Abilitare l’accesso all’account di servizio Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_runas_linux.htm).
    - L’account del publisher della cartella di lavoro. Vedi [Impersonare con le credenziali SQL incorporate](https://help.tableau.com/current/server-linux/it-it/impers_SQL.htm).