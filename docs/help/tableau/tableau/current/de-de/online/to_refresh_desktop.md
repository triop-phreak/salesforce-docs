---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9370286e25c782829fd80127c05f7895e5e038d218e3e1cffaea2bf73181a949
title: Aktualisieren veröffentlichter Extrakte über Tableau Desktop
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/current/online/de-de/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b80d6e75aa3735e9dc5e8ed40459b5ef7c122665161b083c8af61ee561d6185
description: Refresh published extracts from Tableau Desktop.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren veröffentlichter Extrakte über Tableau Desktop

Sie können Aktualisierungen über Tableau Desktop an veröffentlichte Extrakte senden.Diese Option ist am besten für das Aktualisieren von Datenextrakten, die Sie in Ihrem lokalen Netzwerk verwalten.

1. Stellen Sie in Tableau Desktop eine Verbindung mit den in Tableau Cloud veröffentlichten Daten her, oder öffnen Sie eine Arbeitsmappe, die eine Verbindung mit diesen herstellt.
    
    Verwenden Sie die Adresse **https://online.tableau.com**, um eine Verbindung zum Server herzustellen.
    
    Im Bereich Daten wird neben dem Namen einer auf einem Tableau-Server veröffentlichten Datenquelle ein Tableau-Symbol angezeigt.
    
    ![Beispiel einer Superstore-Datenquelle auf dem Server.](/tableau/current/de-de/online/de-de/Img/DataSourceOnServer.png)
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