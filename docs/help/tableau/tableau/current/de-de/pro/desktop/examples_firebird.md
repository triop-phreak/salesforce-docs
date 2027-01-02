---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eebec0b36f1ea08bf59b0df5c1cdafcbfc7867bbfaba16feb7ad578d52863b98
title: Firebird 3
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5547294c598b0190377dde8ffae68574e28a42ef58bf0e2f358e5a2dfbf3057c
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Firebird 3

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Firebird-Datenbank und das Einrichten der Datenquelle beschrieben.

**Hinweis:** In Version 2020.1 wurde der Firebird-Connector durch den Firebird 3-Connector ersetzt. Wenn Sie eine frühere Version von Tableau verwenden, wechseln Sie zur Seite [Tableau-Hilfe](https://www.tableau.com/de-de/support/help), und wählen Sie die gewünschte Version aus der Dropdown-Liste auf der linken Seite aus. Suchen Sie dann nach "Firebird", um Informationen zu diesem Connector zu finden.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten
- Speicherort der Datenbank
- Benutzername und Kennwort

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Firebird 3 aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Servers ein, der die Datenbank hostet.
    2. Geben Sie die Datenbank ein, oder navigieren Sie zum Speicherort der Datenbank.
    3. Geben Sie den Benutzernamen und das Kennwort ein, und wählen Sie anschließend Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie eine Tabelle aus, ziehen Sie sie auf den Arbeitsbereich, und wählen Sie dann die Blattregisterkarte aus, um mit der Analyse zu beginnen.

Ab 2019.2 unterstützt der Firebird-Konnektor keine benutzerdefinierten SQL-Verbindungen mehr.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Aktualisieren eines Firebird-Extrakts

Ab Version 10.5 weist das Format der Extrakte in Tableau das .hyper-Format auf. Diese Formatänderung bedeutet, dass Firebird-Extrakte mithilfe einer früheren Version von Tableau geöffnet und gespeichert werden müssen, bevor sie mit der aktuellen Version von Tableau verwendet werden oder auf das .hyper-Format aktualisiert werden können. Wenn Sie einen Firebird-Extrakt in einer früheren Version von Tableau öffnen und speichern, wird der Firebird-Extrakt auf ein .tde-Format aktualisiert. Befolgen Sie die folgenden Schritte, um einen Firebird-Extrakt zu aktualisieren.

1. Wechseln Sie zu einer älteren Version von Tableau Desktop. Eine ältere Version von Tableau Desktop finden Sie auf der Tableau-Seite [Site für alternative Downloads](https://www.tableau.com/de-de/support/esdalt).
2. Installieren Sie die ältere Version von Tableau Desktop, und verwenden Sie sie dann, um den Firebird-Extrakt zu öffnen.
3. Speichern Sie den Extrakt.
4. Öffnen Sie den aktualisierten Firebird-Extrakt mithilfe der aktuellen Version von Tableau Desktop. Der Extrakt sollte erwartungsgemäß funktionieren.

**Hinweis:** Ab Version 10.5 verwendet Tableau das .hyper-Format. Sie können Ihren Extrakt aus dem .tde-Format in das .hyper-Format aktualisieren, indem Sie Daten > Extrakt > Aktualisieren auswählen. Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/current/pro/desktop/de-de/extracting_upgrade.htm). Ab Tableau-Version 2024.3 können Sie .tde-Dateien nicht mehr verwenden oder aktualisieren.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.