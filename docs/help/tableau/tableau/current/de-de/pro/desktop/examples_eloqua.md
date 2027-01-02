---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5c4f14889ae1f74a5e601903e7e911d1661502a0cd347c4192f51d9f313bbd5
title: Oracle Eloqua
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a1e1e44ae4b65e88a18232ad7a4a4975cfb65509d92e919f75b0844452e4db6
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Oracle Eloqua

Auf dieser Themenseite wird das Herstellen einer Verbindung zwischen Tableau und Oracle Eloqua sowie das Einrichten der Datenquelle beschrieben.

**Hinweis:** Dieser Connector ersetzt den veralteten Eloqua-Connector, der weiter unten in [Eloqua (veraltet)](#Eloqua_\(deprecated\)) dokumentiert ist.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Sie müssen ein Mitglied der folgenden Eloqua-Sicherheitsgruppen sein:
    
    - Erfahrene Benutzer – Marketing
    - API-Benutzer
- Unternehmensname
- Benutzername
- Kennwort

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Oracle Eloqua aus. Eine vollständige Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    1. Geben Sie Benutzer, Kennwort und Firma ein.
    2. Wählen Sie das **Schema** aus.
    3. Wählen Sie Anmelden aus.
        
        **Note:** Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Eloqua-Administrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste **Datenbank** eine Datenbank aus.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

Eloqua (veraltet)

> [!WARNING]
> 
> **Warnung:** Der Oracle Eloqua-Connector ist ab der Version 2023.1 veraltet. Sie können den Connector verwenden, bis er außer Betrieb genommen wird. Nach der Außerbetriebnahme wird der Connector aus der Tableau-Benutzeroberfläche entfernt, und alle Datenquellen, die den Connector verwenden, funktionieren dann nicht mehr wie erwartet. Der veraltete Connector wird ein bis zwei Versionen nach Bereitstellung des Ersatz-Connectors außer Dienst gestellt.

**Wichtig:** Auf dieser Themenseite wird ein veralteter Connector beschrieben, der in einer der nächsten Versionen eingestellt wird. Sobald dieser veraltete Connector eingestellt wurde, wird diese Dokumentation entfernt.

## Voraussetzungen

Erfassen Sie vor dem Beginn die folgenden Informationen, und bestätigen Sie sie für das Herstellen der Verbindung:

- Sie müssen ein Mitglied der folgenden Eloqua-Sicherheitsgruppen sein:
    
    - Erfahrene Benutzer – Marketing
    - API-Benutzer
- Unternehmensname
- Benutzername
- Kennwort

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Oracle Eloqua aus. Eine vollständige Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    1. Geben Sie den Unternehmensnamen, Benutzernamen und das Kennwort ein, und wählen Sie dann Anmelden aus.
    2. Wählen Sie Filtertyp: Relativer Datenbereich oder Fester Datenbereich, und wählen Sie dann den Bereich, bzw. legen Sie ihn fest.
    3. Wählen Sie Verbinden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Eloqua-Administrator.
        
        Nachdem Ihre Anmeldeinformationen überprüft wurden, werden Sie vom Eloqua-Connector nur dann zur Authentifizierung aufgefordert, wenn dies nötig ist. Mit der Option Abmelden wird der Authentifizierungsvorgang neu gestartet.
        
        ![Ein Fenster mit Optionen zum Herstellen einer Verbindung mit Oracle Eloqua.](/tableau/current/de-de/pro/desktop/de-de/Img/example_eloqua_2.png)
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Tabelle eine Tabelle aus, und ziehen Sie sie oben in den Arbeitsbereich.
    3. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.
        
        Nachdem Sie die Blattregisterkarte ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts. Beachten Sie, dass Tableau Desktop nur Extrakte für Eloqua unterstützt. Sie können die Daten aktualisieren, indem Sie den Extrakt neu laden. Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).
        
        Die Erstellung von Extrakten kann je nach enthaltener Datenmenge einige Zeit in Anspruch nehmen.

## Verwenden von Beschleunigern

Sie können einen Beschleuniger verwenden, um im Handumdrehen informative Dashboard-Designs zu erstellen, die speziell für wichtige Geschäftsmetriken in Tableau Desktop und Tableau Cloud erstellt wurden. Weitere Informationen dazu finden Sie unter [Verwenden von Beschleunigern zum schnellen Visualisieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/accelerators.htm).

Die Auswahl von Datenbereichen kann sich auf die Leistung auswirken

Obwohl es verlockend ist, so viele Daten wie möglich für Analysen zu sammeln, ist das Abrufen von Datensätzen von Eloqua sehr zeitintensiv. Tableau weiß nicht, welches Datenvolumen sich in einem bestimmten Datenbereich befindet, bis die Daten abgerufen werden. Aus diesem Grund sollten Sie als Erstes Ihren Datenbereich einschränken und dann nach der Leistungsbewertung erweitern. Sie können den Datenbereich auf der Seite "Datenquelle" ändern. Wählen Sie unter Verbindungen den Dropdown-Pfeil für die Verbindung und dann Verbindung bearbeiten aus.

Um Ihnen eine grobe Vorstellung davon zu vermitteln, wie lange das Abrufen von Daten von Eloqua dauert, wurden Prüfungen mit einer Hochgeschwindigkeitsverbindung durchgeführt. In dieser Tabelle wird aufgeführt, wie lange das Abrufen einer bestimmten Anzahl an Datensätzen in der Testumgebung dauerte. Der Connector ruft 1.000 Datensätze pro Anforderung ab.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Anzahl an Datensätzen</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Zeit zum Abrufen</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50.662 Datensätze</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3:17 Minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95.214 Zeilen</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6:14 Minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194.679 Zeilen</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12:55 Minuten</p></td></tr></tbody></table>

Eloqua-Grenzwerte

### Feldgrenzwerte

Einige Eloqua-Tabellen können so angepasst werden, dass sie über mehr als 250 Felder verfügen. Tableau ruft zurzeit nur die ersten 250 Felder ab und ignoriert den Rest. Wenn Sie eine Tabelle für Ereignisse, benutzerdefinierte Objekte, Verträge oder Konten auswählen und mehr Felder vorhanden sind, als Tableau abrufen kann, wird in Tableau eine Warnung angezeigt.

### Grenzwerte für die tägliche Tabellenanforderung

Jede durch Tableau angeforderte Tabelle wird auf den täglichen Eloqua-Anforderungsgrenzwert von 2.000 angerechnet. Bei Überschreitung des Grenzwerts deaktivieren Eloqua-Vorgänge möglicherweise Tableau, in diesem Fall werden die Kontoinhaber kontaktiert. Sie können Ihre tägliche Nutzung in Eloqua mithilfe von Eloqua Marketing Operations Center überwachen.

### Inkrementelle Aktualisierung

Sie können nun für alle Aktivitätsbeschriftungen (mit Ausnahme von "Aktivitäten – alle") inkrementelle Aktualisierungen implementieren. Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.