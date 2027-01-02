---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f74f3d32fbf52d7ec81af6e17672774347c5282a3c079438968ed05c08fede99
title: Konfigurieren der Verbindungseinstellungen von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/de-de/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e27eaa97196a8471758eb8b4ba47e7eca65a9913b8ec193fc2cf8714729496da
description: Configure data source connection settings for Windows-authenticated data.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Verbindungseinstellungen von Datenquellen

Damit die Benutzer automatisch authentifiziert werden, wenn die Arbeitsmappe, auf die sie zugreifen, eine Verbindung mit einer Live-Datenquelle mit Windows-Authentifizierung herstellt, aktivieren Sie beim Konfigurieren der Tableau-Datenverbindung die Option Windows-Authentifizierung verwenden:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows-Authentifizierung</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Benutzername und Kennwort</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Authentifizierung mit dem Konto "Als Dienst ausführen" des Servers</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Jeder Tableau Server-Benutzer wird zur Eingabe von Datenbankanmeldeinformationen aufgefordert</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/de-de/Img/auth1.png" style="text-align: left;" alt="Ein Dialogfeld mit leeren Feldern zur Anmeldung bei einem Microsoft SQL Server zur Authentifizierung."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/de-de/Img/auth2.png" style="text-align: left;" alt="Ein Dialogfeld mit einem Benutzernamen und einem Kennwort zur Anmeldung bei einem Microsoft SQL Server zur Authentifizierung."></td></tr></tbody></table>

Es ist wichtig, ein Verständnis dafür zu entwickeln, wie das Konto "Als Dienst ausführen" im Namen der Benutzer in Ihrer Organisation auf Daten zugreift. In einigen Fällen greifen Benutzer versehentlich auf Daten zu, für die ihre Benutzerkonten nicht explizit zugelassen sind. Bevor Sie Benutzern den Zugriff auf Daten mit dem Konto "Als Dienst ausführen" erlauben, überprüfen Sie [Datenzugriff mit dem Konto "Als Dienst ausführen"](https://help.tableau.com/current/server/de-de/runas_access.htm).