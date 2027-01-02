---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe7f920c034d95bfb7bb1dd7a5a66109c723123d11ed692e5c46da4ef9258ce7
title: Aktualisieren veröffentlichter Extrakte über Tableau Desktop
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea110ade60bf9f1b5dc1e428ec788c379407949df75e4358c90d7ad76da28f2b
description: Refresh published extracts from Tableau Desktop.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren veröffentlichter Extrakte über Tableau Desktop

Sie können Aktualisierungen über Tableau Desktop an veröffentlichte Extrakte senden.Diese Option ist am besten für das Aktualisieren von Datenextrakten, die Sie in Ihrem lokalen Netzwerk verwalten.

1. Stellen Sie in Tableau Desktop eine Verbindung mit den in Tableau Cloud veröffentlichten Daten her, oder öffnen Sie eine Arbeitsmappe, die eine Verbindung mit diesen herstellt.
    
    Verwenden Sie die Adresse **https://online.tableau.com**, um eine Verbindung zum Server herzustellen.
    
    Im Bereich Daten wird neben dem Namen einer auf einem Tableau-Server veröffentlichten Datenquelle ein Tableau-Symbol angezeigt.
    
    ![Beispiel einer Superstore-Datenquelle auf dem Server.](/tableau/next/de-de/online/de-de/Img/DataSourceOnServer.png)
2. Wählen Sie Daten > Tableau-Datenserver, und wählen Sie dann eine der folgenden Optionen:
    
    - Aus Quelle aktualisieren
        
        Aktualisiert den Extrakt (vollständig oder inkrementell) mit den Daten in der ursprünglichen Datenquelle.
        
        Dieser Befehl ist nur für Extrakte verfügbar, die eine Verbindung zur ursprünglichen Datenquelle enthalten.Wenn Sie direkt eine Verbindung zu einer Extraktdatei hergestellt und diese veröffentlicht haben, ist die Verbindung zur ursprünglichen Datenquelle nicht enthalten.
    - Daten aus Datenquelle anfügen
        
        Aktualisiert den Extrakt aus einer anderen Datenquelle der Arbeitsmappe.
    - Daten aus Datei anfügen
        
        Aktualisiert den Extrakt aus den Inhalten einer Datei, wenn der Typ der ursprünglichen Datenquelle des Extrakts dieselbe dateibasierte Datenquelle oder eine Extraktdatei ist.

**Hinweis:** Wenn Ihnen die Option Tableau-Datenserver nicht angezeigt wird, ist Ihre Datenquelle nicht in Tableau Cloud veröffentlicht (in diesem Fall wird das Symbol oben nicht angezeigt).Wenn die Option Tableau-Datenserver angezeigt wird, Aktualisierungsbefehle jedoch nicht verfügbar sind, ist die Datenquelle auf dem Server zwar vorhanden, doch handelt es sich nicht um einen Extrakt.Beispielsweise kann es sich um eine Live-Verbindung mit Daten handeln, die im Internet gespeichert sind.

## Siehe auch

Themen im Abschnitt [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/help.htm#extracting_data.htm) in der Tableau-Hilfe.