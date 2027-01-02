---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c335af7d564581d7d04ff936c1f07fc13e46d93ee555155d7dbd564f9c5d5425
title: Microsoft Access
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47f6f238d667c5e91f6f7a5f4cbc99eae97df7445bb26a6b2e4e9e8edaabeaee
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Microsoft Access

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Microsoft Access-Datei (\*.mdb, \*.accdb) und das Einrichten der Datenquelle beschrieben. Tableau unterstützt alle Access-Datentypen mit Ausnahme der Typen "OLE-Objekt" und "Hyperlink".

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Access-Dateiname.
- Wenn die Datei kennwortgeschützt ist, benötigen Sie das Datenbank-Kennwort.
- Wenn die Arbeitsgruppensicherheit für die Datei gilt, benötigen Sie die Anmeldeinformationen für die Arbeitsgruppensicherheit:
    
    - Arbeitsgruppen-Dateiname
    - Benutzer
    - Kennwort

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden erst die Option Access, dann die Access-Datei, zu der Sie eine Verbindung herstellen möchten, und schließlich die Option Anmelden aus.
    
    - Kennwortgeschützt – Wenn die Access-Datei kennwortgeschützt ist, wählen Sie Datenbankkennwort aus, und geben Sie dann das Kennwort ein.
    - Arbeitsgruppensicherheit – Wenn die Access-Datei mittels Arbeitsgruppensicherheit geschützt ist, wählen Sie Arbeitsgruppensicherheit aus, und geben Sie dann den Namen der Arbeitsgruppendatei, den Benutzer und das Kennwort in die entsprechenden Textfelder ein.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll. Der Standardname wird auf Grundlage des Dateinamens automatisch generiert.
    2. Ziehen Sie eine Tabelle auf den Canvas. Sie können eine Tabelle oder eine Abfrage ziehen und ablegen.
    3. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/public/desktop/de-de/customsql.htm).

**Hinweis:** Falls die Access-Datei Spalten enthält, die mehr als 254 Zeichen breit sind, kann Tableau diese Felder nicht verwenden. Entfernen Sie die Spalten entweder aus der Tabelle, oder passen Sie diese auf eine Breite von 254 Zeichen an, bevor Sie die Verbindung mit Tableau herstellen.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.