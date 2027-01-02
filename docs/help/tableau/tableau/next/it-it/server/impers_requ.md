---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b4fbc60285f210c625d75be877ec71c3dd385433cfd662fecef8f61f3177021
title: Requisiti per la rappresentazione
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/impers_requ.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d730c076635d355796ed667ff4ba40ad9960505257279c781c55484aaace3cb4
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
    
    - L’account servizio Esegui come di Tableau Server. Vedi [Impersonare con un account servizio Esegui come](https://help.tableau.com/v0.0/server/it-it/impers_runas.htm).
    - L’account del publisher della cartella di lavoro. Vedi [Impersonare con le credenziali SQL incorporate](https://help.tableau.com/v0.0/server/it-it/impers_SQL.htm).