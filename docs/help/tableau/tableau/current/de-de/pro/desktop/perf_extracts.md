---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25dccbb6910725a5b33c90903cee1c1abfbe1f2a16ae287b1430eb7b8da47075
title: Testen der Daten und Verwenden von Extrakten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/perf_extracts.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/perf_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5100d0b1d8934296ec634b9ce118767d9842ce35486b35d18dae31da93dce1f2
description: Test your data and use extracts to improve workbook performance.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Testen der Daten und Verwenden von Extrakten

In der Regel fällt die Hardware, die Bearbeitungsleistung und der Festplattenspeicher für Ihre Datenbank nicht in Ihren Einflussbereich. Dies gilt auch für die Anzahl der Personen, die gleichzeitig auf die Datenbank zugreifen, auf die Anzahl der ausgeführten Dienste oder auf die Robustheit des Netzwerks. Sie können jedoch die _Rohleistung_ der Daten testen, bevor Sie eine Arbeitsmappe aufbauen, und damit Ihre Arbeitsumgebung näher untersuchen. Außerdem können Sie die Leistung Ihrer Arbeitsmappen beeinflussen. Das beginnt mit der Wahl der Datenverbindung: den Treibern, die Sie verwenden, und ob Sie den Verbindungstyp _Live_ oder _Extrakt_ auswählen.

## So nahe an den Daten testen wie möglich

Eine gute Methode zum Testen der reinen Leistung der Daten besteht darin, Tableau Desktop auf dem Computer zu installieren, auf dem sich die Daten befinden, und einige Abfragen auszuführen. Dadurch werden externe Faktoren wie die Netzwerkbandbreite und -latenz aus den Ergebnissen ausgeschlossen, und Sie erhalten ein besseres Verständnis für die reine Leistung der Abfrage in der Datenquelle.

Zusätzlich können Sie den _localhost_\-Namen für die Daten statt des DNS-Namens verwenden, um festzustellen, ob Umgebungsfaktoren wie langsame Namensauflösung oder Proxyserver die Leistung beeinträchtigen.

## Verbindungen über systemeigene Datenbanktreiber herstellen

Wenn Sie eine Verbindung zu einer Datenquelle über systemeigene Datenbanktreiber herstellen, werden Sie oft eine viel schnellere Leistung feststellen, als wenn Sie zur selben Datenquelle eine Verbindung über ODBC-Treiber herstellen. Wenn Sie systemeigene Datenbanktreiber verwenden, stellen Sie sicher, dass Sie die neueste Version benutzen. Datenbankanbieter arbeiten ständig an der Verbesserung ihrer Treiber. Eine Liste der Treiber finden Sie unter [Treiber und Aktivierung](http://www.tableau.com/de-de/support/drivers) auf der Tableau-Website.

## Arbeiten mit Extrakten anstelle von Livedaten

Abhängig von Ihren Daten können Sie auf der Datenquellenseite eine Live- oder Extrakt-Verbindung auswählen. Eine _Live_\-Verbindung ist eine direkte Verbindung zu Ihren Daten. In Tableau ist ein Daten-_Extrakt_ eine komprimierte Momentaufnahme lokal gespeicherter Daten, die nach Bedarf in den Arbeitsspeicher geladen werden, um eine Tableau-Visualisierung anzuzeigen. Extrakte sind dazu ausgelegt, den gesamten Arbeitsspeicher Ihres Computers optimal zu nutzen.

Es gibt mehrere Gründe für die Verwendung von Extrakten. Bezogen auf die Leistung werden Extrakte hauptsächlich dann verwendet, wenn Abfragen zu langsam ausgeführt werden. Das Extraktdatenformat ist dazu konzipiert, bei analytischen Abfragen schnelle Antworten zu bieten. In diesem Fall können Sie Extrakte als Abfrage-Beschleunigungscache betrachten.

Weitere Informationen zu Tableau-Extrakten finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm). Eine weitere Informationsquelle ist der erste Post [Understanding Tableau Data Extracts](https://www.tableau.com/about/blog/2014/7/understanding-tableau-data-extracts-part1) eines dreiteiligen Blogbeitrags.

## Datenmenge reduzieren

Verwenden Sie Filter zur Erstellung eines Extrakts, um Daten auszuschließen, die Sie nicht benötigen. Fragen Sie sich auch, ob Sie alle Datensätze in einer Datenquelle benötigen oder ob Sie den Extrakt auf ein repräsentatives Beispiel beschränken können. Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).

## Ausblenden nicht verwendeter Felder

Ausgeblendete Felder werden bei der Erstellung eines Extrakts nicht eingeschlossen. Mit der Option Nicht verwendete Felder ausblenden blenden Sie nicht benötigte Felder vor dem Erstellen eines Extrakts aus. Dadurch wird der Extrakt verkleinert und die Leistung verbessert. Weitere Informationen finden Sie unter [Aus- oder Einblenden von Feldern](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm#HideUnhide).

## Optimieren von Extrakten

Die Option Berechnungen jetzt durchführen materialisiert Berechnungen in Ihrem Extrakt, was bedeutet, dass bestimmte Berechnungen im Voraus erfolgen und ihre Werte im Extrakt gespeichert werden. Je nach Komplexität der in Ihrem Extrakt verwendeten Berechnungen kann dies zukünftige Abfragen unter Umständen beschleunigen.

Um Berechnungen zu materialisieren, wählen Sie eine Datenquelle im Menü Daten und dann Extrahieren \>> Berechnungen jetzt durchführen. Weitere Informationen finden Sie unter [Materialisieren von Berechnungen in Ihren Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_optimize.htm).

## Verwenden von Extrakten für dateibasierte Daten

Es hat sich allgemein bewährt, dateibasierte Daten – Textdateien wie CSV, Microsoft Excel-Tabellen und Microsoft Access-Dateien sowie statistische Dateien wie SPSS, SAS und R – in Tableau zu importieren. Dadurch können Abfragen deutlich schneller ausgeführt werden, und die Datei mit den gespeicherten Datenwerten wird erheblich kleiner.

Wenn sich Ihre Daten in einer großen Text- oder Excel-Datei befinden, verbessert die Verwendung eines Extrakts nicht nur die Leistung, sondern Sie erhalten auch Zugriff auf zusätzliche Funktionen. Beachten Sie, dass Sie bei Verbindung von Tableau mit einer großen Textdatei dazu aufgefordert werden, die Daten zu extrahieren, wenn Tableau feststellt, dass die Datei für eine optimale Leistung zu groß ist.

## Vermeiden der Verwendung von angepasster SQL

In den meisten Fällen dauert die Ausführung von benutzerdefinierter SQL länger als Abfragen, die mit Tableau erstellt wurden. Tableau kann keine Abfrageoptimierungen für benutzerdefinierten SQL-Code vornehmen. Verwenden Sie in Fällen, in denen Sie benutzerdefinierten SQL-Code verwenden müssen, einen Extrakt, damit die Abfrage nur einmal ausgeführt wird. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).