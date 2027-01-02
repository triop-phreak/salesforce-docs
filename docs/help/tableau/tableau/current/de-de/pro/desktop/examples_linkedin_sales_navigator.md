---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36449fa161fee1b26d8b12f438decc745a87aa411fa37866c9d1a8a17c18b585
title: LinkedIn Sales Navigator (veraltet)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d616f593c7c8377e9274ea37f99f655b19b5c1be97cc28c6e5e4537ba6075e12
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# LinkedIn Sales Navigator (veraltet)

In diesem Thema wird beschrieben, wie Tableau mit einer LinkedIn Sales Navigator-Datenbank verbunden und die Datenquelle eingerichtet wird.

> [!WARNING]
> 
> **Warnung:** Der LinkedIn Sales Navigator-Connector wird mit Version 2026.3 (Herbst 2026) eingestellt. Der Connector wird seit der Version 2023.1 nicht mehr unterstützt. Sie können den Connector verwenden, bis er außer Betrieb genommen wird. Nach der Außerbetriebnahme wird der Connector aus der Tableau-Benutzeroberfläche entfernt, und alle Datenquellen, die den Connector verwenden, funktionieren dann nicht mehr wie erwartet.

**Hinweis:** Microsoft hat die LinkedIn Sales API eingeschränkt, was unsere Fähigkeit zum Erstellen eines Ersatz-Connectors einschränkt. Weitere Informationen finden Sie in der Microsoft-Dokumentation.

## Voraussetzungen

Halten Sie für die nächsten Schritte die E-Mail-Adresse oder Telefonnummer und das Kennwort Ihres LinkedIn Sales Navigator-Kontos bereit.

Sie benötigen einen Sales Navigator Enterprise-Plan und Sales Navigator-Administrator- oder Berichtsberechtigungen. Beachten Sie, dass ein berichtspflichtiger Benutzer im Vertrag keine Sales Navigator-Lizenz in Anspruch nimmt.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option LinkedIn Sales Navigator aus. Eine vollständige Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Wählen Sie Anmelden aus, um sich in Ihrem Standardbrowser bei LinkedIn zu authentifizieren.
    2. Geben Sie Ihre E-Mail-Adresse oder Telefonnummer und Ihr Kennwort für das LinkedIn Sales Navigator-Konto ein.
    3. Wählen Sie Anmelden aus.
    4. Schließen Sie das Browserfenster, wenn Sie dazu aufgefordert werden.
    5. Wählen Sie im Dialogfeld "Verbindung mit LinkedIn Sales Navigator" Folgendes aus:
    
    - Verträge: benutzerdefiniert oder alle
    - Datumsbereich: relativ oder fixiert
    
    7. Wählen Sie Verbinden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer nicht auf LinkedIn zugreifen. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie eine Standardverbindung aus, oder erstellen Sie Ihre eigene benutzerdefinierte Verbindung.
        
        Unter Standardverbindung können Sie aus einer Liste vordefinierter Tabellen- und Verknüpfungsoptionen auswählen, die gängige Szenarien und Anwendungsfälle darstellen. Alternativ können Sie unter Tabelle eine Tabelle auswählen oder anhand des Namens nach einer Tabelle suchen.
    3. Ziehen Sie die Standardverbindung oder Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

## Verwenden von Beschleunigern

Sie können einen Beschleuniger verwenden, um im Handumdrehen informative Dashboard-Designs zu erstellen, die speziell für wichtige Geschäftsmetriken in Tableau Desktop und Tableau Cloud erstellt wurden. Weitere Informationen dazu finden Sie unter [Verwenden von Beschleunigern zum schnellen Visualisieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/accelerators.htm).

## Die Auswahl von Datenbereichen kann sich auf die Leistung auswirken.

Es ist verlockend, so viele Daten wie möglich zu sammeln, wenn Sie eine Analyse ausführen. Tableau weiß nicht, welches Datenvolumen sich in einem bestimmten Datenbereich befindet, bis die Daten abgerufen werden. Aus diesem Grund sollten Sie als Erstes Ihren Datenbereich einschränken und dann nach der Leistungsbewertung erweitern.

## Aktualisieren der LinkedIn Sales Navigator-Daten

Nachdem Sie die Blattregisterkarten ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts. Tableau Desktop unterstützt nur Extrakte für LinkedIn Sales Navigator. Beachten Sie, dass der erste Extrakt einige Zeit in Anspruch nehmen kann.

Wählen Sie zur Aktualisierung nacheinander die Optionen Daten > \[Datenquellenname\] > Extrakt > Aktualisieren aus.