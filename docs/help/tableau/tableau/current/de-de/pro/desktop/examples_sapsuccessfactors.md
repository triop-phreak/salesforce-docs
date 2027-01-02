---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce321e8310cb1e5c125740e56e7f38ac3694f762727f103e21c7c6c75dc7a790
title: SAP SuccessFactors
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f96efaa669abf2ddc7be2d4c79b022d6cf9f08d7b5a0ffe623b6c0377a77712b
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# SAP SuccessFactors

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und der SAP SuccessFactors-Anwendung und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst die folgenden Verbindungsinformationen zusammen:

- Umgebungskonto-ID
- Authentifizierungsinformationen

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option SuccessFactors aus. Für eine vollständige Liste der Datenverbindungen wählen Sie Mehr unter Mit einem Server aus. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie die Anwendungs-ID ein.
    2. Geben Sie die Authentifizierungsinformationen ein.
    3. Wählen Sie **Anmelden** aus.
    
    **Note:** Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Wenn Sie immer noch keine Verbindung herstellen können, wenden Sie sich an Ihren Netzwerkadministrator oder Datenbankadministrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Tipp: Geben Sie der Datenquelle einen aussagekräftigen Namen, damit andere Benutzern erkennen können, mit welcher Datenquelle die Verbindung hergestellt wird.
    2. Wählen Sie in der Dropdown-Liste **Datenbank** eine Datenbank aus.
    3. Wählen Sie unter **Tabelle** eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    
    ## Siehe auch
    
    - [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
    - [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.