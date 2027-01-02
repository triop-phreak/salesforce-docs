---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60b55397549c61454d019ba13c2fce1a09b50ece829ff707755c4a987a2fe6c0
title: Oracle NetSuite
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3a884376f499227b7a5cc12f927acf7052a86d0fecc15e04c990dea8a47cb2f
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Oracle NetSuite

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Oracle NetSuite und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Umgebungskonto-ID
- Authentifizierungsinformationen

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Oracle NetSuite aus. Für eine vollständige Liste der Datenverbindungen wählen Sie Mehr unter Mit einem Server. Gehen Sie dann wie folgt vor:

1. Geben Sie die Anwendungs-ID ein.
2. Geben Sie die Authentifizierungsinformationen ein.
3. Wählen Sie Anmelden aus.
**Note:** Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Wenn Sie immer noch keine Verbindung herstellen können, wenden Sie sich an Ihren Datenbank- oder Netzwerkadministrator.

3. Führen Sie auf der Datenquellenseite folgende Schritte aus:

a. (Optional) Wählen Sie den Datenquellennamen oben auf der Seite aus und geben Sie dann einen eindeutigen Datenquellennamen ein.

b. Wählen Sie in der Dropdown-Liste "Datenbank" eine Datenbank aus.

c. Wählen Sie unter "Tabelle" eine Tabelle aus oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.

d. Ziehen Sie die Tabelle in den Arbeitsbereich und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/v0.0/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/v0.0/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.