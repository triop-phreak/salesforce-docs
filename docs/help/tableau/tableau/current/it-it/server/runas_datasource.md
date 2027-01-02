---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7bc71ca7f2f1f11bcc5b4f5fcf262b52254610cb1924e41ba41da2ebf449ca1
title: Configurare le impostazioni di connessione dell’origine dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/it-it/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab9b1b373debf41bfe1011658dbeb01cf9edfbfac66d51e497c574528737b0d0
description: Configure data source connection settings for Windows-authenticated data.
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni di connessione dell’origine dati

Per eseguire automaticamente l’autenticazione degli utenti quando la cartella di lavoro a cui accedono si connette a un’origine dati live e con autenticazione Windows, configura la connessione dati Tableau con l’opzione Usa autenticazione di Windows selezionata:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Autenticazione di Windows</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Nome utente e password</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Esegue l’autenticazione dell’account servizio Esegui come utente</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">A ogni utente di Tableau Server vengono richieste le credenziali del database</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/it-it/Img/auth1.png" style="text-align: left;" alt="Finestra di dialogo con campi vuoti per l’accesso a Microsoft SQL Server da utilizzare per l’autenticazione."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/it-it/Img/auth2.png" style="text-align: left;" alt="Finestra di dialogo in cui sono stati immessi nome utente e password per accedere a un’istanza di Microsoft SQL Server ed eseguire l’autenticazione."></td></tr></tbody></table>

È importante comprendere come l’account di servizio Esegui come accede ai dati per conto degli utenti dell’organizzazione. In alcuni casi, gli utenti possono accedere inavvertitamente a dati per i quali i relativi account utente non sono esplicitamente autorizzati. Prima di consentire agli utenti di accedere ai dati con l’account di servizio Esegui come, consulta [Accesso ai dati con l’account di servizio Esegui come](https://help.tableau.com/current/server/it-it/runas_access.htm).