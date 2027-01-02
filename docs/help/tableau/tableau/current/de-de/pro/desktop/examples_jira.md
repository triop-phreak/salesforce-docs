---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a67476fa54fed5267dfc8b290f182bf2f02e56e3fb3c4b70168a15b33a1cc5da
title: Jira
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1351f1743d7416427de0668ab9bd515bcd959b8ac56a5e5c7e3c0d77e756d219
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Jira

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Jira und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Jira-Endpunkt-URL
- Benutzername
- API-Token oder -Kennwort

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Jira aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie die **Jira-Endpunkt-URL** und den **Benutzer** ein.
    2. Wählen Sie ein **Authentifizierungsschema** aus und geben Sie das erforderliche API-Token oder das Kennwort ein.
    3. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor: 
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie das Symbol für die Suche aus der Dropdown-Liste Datenbank aus oder geben Sie den Namen des Schemas in das Textfeld ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann das Schema aus.
    3. Wählen Sie in der Textbox Tabelle eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.