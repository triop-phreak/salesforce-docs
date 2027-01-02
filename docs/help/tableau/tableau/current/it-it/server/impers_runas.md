---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86f97798ba1c5ea4afe55d2b282cba89332ab9dcd2ed72edc4b6a7be13259b70
title: Impersonare con un account servizio Esegui come
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/it-it/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40f7ef752a8fbcc1cd1226af00dcaabfa4c1addac5f2e875415ce672c72ef821
description: Configure SQL Server impersonation using a Run As service account.
---
[Passa al contenuto principale](#main-content)

# Impersonare con un account servizio Esegui come

L’impersonificazione tramite un account servizio Esegui come è il metodo consigliato per eseguire l’impersonificazione. L’account servizio Esegui come è un account utente di Active Directory che può essere eseguito nel computer che ospita Tableau Server (consulta [Account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm)). Questo stesso account deve disporre dell’autorizzazione IMPERSONATE per gli account utente del database di SQL Server. Dal punto di vista della sicurezza dei dati, l’utilizzo dell’account servizio Esegui come di Tableau Server per l’impersonificazione consente all’amministratore un maggior controllo.

Per impostare l’impersonificazione con un account utente Esegui come:

1. Quando configuri Tableau Server durante l’installazione, seleziona Active Directory come archivio identità e specifica l’account utente con l’autorizzazione IMPERSONATE come account servizio Esegui come. Consulta [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server/it-it/config_general.htm).
    
    Se hai installato Tableau Server con l’archivio identità configurato per l’utilizzo di Active Directory, puoi impostare l’account servizio Esegui come dopo l’installazione. Consulta [Modificare l’account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas_acct.htm).
2. Creare una cartella di lavoro di Tableau Desktop. Quando crei la connessione dati, seleziona Usa sicurezza integrata di Windows NT per la connessione live della cartella di lavoro a un database di SQL Server:
    
    ![Finestra di configurazione della connessione a SQL Server con l'opzione di accedere al server utilizzando la sicurezza integrata di Windows NT selezionata.](/tableau/current/it-it/server/it-it/Img/impers_runas_nt.png)
3. In Tableau Desktop, pubblica la cartella di lavoro su Tableau Server (Server > Pubblica cartella di lavoro).
4. Nella finestra di dialogo Pubblica, fai clic su Autenticazione, quindi nella finestra di dialogo Autenticazione, seleziona Impersona tramite account Esegui come del server dall’elenco a discesa:
    
    ![Finestra di dialogo di autenticazione con l'opzione “Impersona tramite account Esegui come del server” cerchiata.](/tableau/current/it-it/server/it-it/Img/impers_runas_publish.png)
5. Fai clic su OK.
6. Testa la connessione eseguendo l’accesso a Tableau Server come utente. Quando fai clic su una vista, non dovrebbero esserti richieste le credenziali del database e dovresti vedere solo i dati che l’utente è autorizzato a vedere.