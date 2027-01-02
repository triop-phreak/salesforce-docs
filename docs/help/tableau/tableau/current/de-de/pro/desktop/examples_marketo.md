---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35115bfb5425f720f285e33adf209678719d8aa16ff16d881a5ea896452ce886
title: Marketo
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ad071a91676fd25bc80c2cf2a5c3666b93ec0721e3e3b68f44b743502ab0c32
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Marketo

In diesem Artikel wird beschrieben, wie eine Verbindung zwischen Tableau und Marketo hergestellt und die Datenquelle eingerichtet werden kann.

**Hinweis:** Dieser Connector ersetzt den veralteten Marketo-Connector, der weiter unten in [Marketo (veraltet)](#Marketo_deprecated) dokumentiert ist.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- REST-Endpunkt-URL
- Client-ID
- Client-Geheimnis

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Marketo aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    1. Geben Sie die REST-Endpunkt-URL ein.
    2. Geben Sie die OAuth-Client-ID und das Client-Geheimnis ein.
    3. Wählen Sie aus, ob Sie die Bulk Extract-API verwenden möchten.
    4. Wählen Sie Anmelden aus.
        
        **Note:** Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Wenn Sie immer noch keine Verbindung herstellen können, wenden Sie sich an Ihren Datenbank- oder Netzwerkadministrator.
2. Führen Sie auf der Datenquellenseite folgende Schritte aus:
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

Marketo (veraltet)

> [!WARNING]
> 
> **Warnung:** Der Marketo-Connector wird am 1. Juli 2026 eingestellt. Der Connector ist seit der Version 2023.1 veraltet. Sie können den Connector verwenden, bis er außer Betrieb genommen wird. Nach der Außerbetriebnahme wird der Connector aus der Tableau-Benutzeroberfläche entfernt, und alle Datenquellen, die den Connector verwenden, funktionieren dann nicht mehr wie erwartet.

**Wichtig:** Auf dieser Themenseite wird ein veralteter Connector beschrieben, der in einer der nächsten Versionen eingestellt wird. Sobald dieser veraltete Connector eingestellt wurde, wird diese Dokumentation entfernt.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Benutzerdefinierter Dienstendpunkt
- Client-ID
- Client-Geheimnis

Weitere Informationen zum Erstellen der benutzerdefinierten Dienstinformationen, die von Marketo für die Verbindung bereitgestellt werden müssen, finden Sie im Bereich zu den [Services für Kunden](http://developers.marketo.com/documentation/rest/custom-service/) auf der Website von Marketo.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Marketo aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    1. Geben Sie Ihren Endpunkt für den Kundendienst, die Client-ID und das Client-Geheimnis ein.
    2. Wählen Sie Anmelden aus.
    3. Wählen Sie Filtertyp: Relativer Datenbereich oder Fester Datenbereich, und wählen Sie dann den Bereich, bzw. legen Sie ihn fest.
    4. Wählen Sie Verbinden aus, um Marketo für die sichere Freigabe Ihrer Daten an Tableau Desktop zu autorisieren.  
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Marketo-Administrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Tabelle eine Tabelle aus, und ziehen Sie sie oben in den Arbeitsbereich.
    3. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.  
        
        Nachdem Sie die Blattregisterkarte ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts. Beachten Sie, dass Tableau Desktop nur Extrakte für Marketo unterstützt. Sie können die Daten aktualisieren, indem Sie den Extrakt neu laden. Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).
        
        Die Erstellung von Extrakten kann je nach enthaltener Datenmenge einige Zeit in Anspruch nehmen.

### Die Massen-API ruft Daten für einige Tabellen ab

Tableau verwendet die Massen-API, um Daten für die Tabellen **Alle Aktivitäten**, **Leads**und **Leads nach Liste <list name>** abzurufen, wodurch die Anzahl der API-Aufrufe reduziert wird. Weitere Informationen finden Sie in der Dokumentation zu [Bulk Extract](https://developers.marketo.com/rest-api/bulk-extract/) (Massenextrakt) auf der Marketo-Website.

Sie können die Tabellen "Daily API Usage" (Tägliche API-Nutzung) und "Weekly API Usage "(Wöchentliche API-Nutzung) verwenden, um Ihre API-Nutzung zu überwachen.

## Verwenden von Beschleunigern

Sie können einen Beschleuniger verwenden, um im Handumdrehen informative Dashboard-Designs zu erstellen, die speziell für wichtige Geschäftsmetriken in Tableau Desktop und Tableau Cloud erstellt wurden. Weitere Informationen dazu finden Sie unter [Verwenden von Beschleunigern zum schnellen Visualisieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/accelerators.htm).

## Die Auswahl von Datenbereichen kann sich auf die Leistung auswirken

Obwohl es verlockend ist, so viele Daten wie möglich für Analysen zu sammeln, ist das Abrufen von Datensätzen von Marketo sehr zeitintensiv. Tableau weiß nicht, welches Datenvolumen sich in einem bestimmten Datenbereich befindet, bis die Daten abgerufen werden. Aus diesem Grund sollten Sie als Erstes Ihren Datenbereich einschränken und dann nach der Leistungsbewertung erweitern.

Um Ihnen eine grobe Vorstellung davon zu vermitteln, wie lange das Abrufen von Daten von Marketo dauert, wurden Prüfungen mit einer Hochgeschwindigkeitsverbindung durchgeführt. In dieser Tabelle wird aufgeführt, wie lange das Abrufen einer bestimmten Anzahl an Datensätzen in der Testumgebung dauerte.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anzahl an Datensätzen</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Zeit zum Abrufen</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 Sekunden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 Sekunden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 Minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1.000.000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 Minuten</p></td></tr></tbody></table>

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.