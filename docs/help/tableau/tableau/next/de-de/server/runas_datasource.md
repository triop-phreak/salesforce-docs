---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 663183fd2e5df71a1457d94b6c7430658d569a9853aa92e5da06a956075f2a73
title: Konfigurieren der Verbindungseinstellungen von Datenquellen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/runas_datasource.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccb2d609923b30d43ffb189847bda487790f0151370f687e35e11f85ee39f048
description: Configure data source connection settings for Windows-authenticated data.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Verbindungseinstellungen von Datenquellen

Damit die Benutzer automatisch authentifiziert werden, wenn die Arbeitsmappe, auf die sie zugreifen, eine Verbindung mit einer Live-Datenquelle mit Windows-Authentifizierung herstellt, aktivieren Sie beim Konfigurieren der Tableau-Datenverbindung die Option Windows-Authentifizierung verwenden:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows-Authentifizierung</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Benutzername und Kennwort</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Authentifizierung mit dem Konto "Als Dienst ausführen" des Servers</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Jeder Tableau Server-Benutzer wird zur Eingabe von Datenbankanmeldeinformationen aufgefordert</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/v0.0/server/de-de/Img/auth1.png" style="text-align: left;" alt="Ein Dialogfeld mit leeren Feldern zur Anmeldung bei einem Microsoft SQL Server zur Authentifizierung."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/v0.0/server/de-de/Img/auth2.png" style="text-align: left;" alt="Ein Dialogfeld mit einem Benutzernamen und einem Kennwort zur Anmeldung bei einem Microsoft SQL Server zur Authentifizierung."></td></tr></tbody></table>

Es ist wichtig, ein Verständnis dafür zu entwickeln, wie das Konto "Als Dienst ausführen" im Namen der Benutzer in Ihrer Organisation auf Daten zugreift. In einigen Fällen greifen Benutzer versehentlich auf Daten zu, für die ihre Benutzerkonten nicht explizit zugelassen sind. Bevor Sie Benutzern den Zugriff auf Daten mit dem Konto "Als Dienst ausführen" erlauben, überprüfen Sie [Datenzugriff mit dem Konto "Als Dienst ausführen"](https://help.tableau.com/v0.0/server/de-de/runas_access.htm).