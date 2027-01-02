---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 407224237afa1699f16ba11078fc23c3b2eb347e29c75258572ebec882724da7
title: Manuelles Starten einer Aktualisierungsaufgabe
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 959b520e9de13f3702992c7aaa3004d2afe67f2241aa48f44b80549b5011c7f7
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Zum Hauptinhalt springen](#main-content)

# Manuelles Starten einer Aktualisierungsaufgabe

Sie können Extrakte von gehosteten Daten mit den meisten Cloud-Datenanbietern direkt auf Tableau Cloud aktualisieren. Sie können eine Aktualisierung von Tableau Bridge für die dort von Ihnen eingerichteten Datenquellen ausführen.

Wenn eine Datenquelle geplante Aktualisierungen aufweist, wirkt sich das Ausführen einer manuellen Aktualisierung nicht auf den Zeitplan aus.

## Ausführen einer Aktualisierung unter Tableau Cloud

1. Melden Sie sich bei der Tableau Cloud\-Site an, auf der die Datenquelle veröffentlicht werden soll.
2. Wählen Sie auf der Seite „Datenquellen“ das Symbol Weitere Aktionen (…) neben der Datenquelle aus, die Sie aktualisieren möchten, und wählen Sie dann im Menü die Option Extrakte jetzt aktualisieren aus.
    
    ![](/tableau/next/de-de/online/de-de/Img/data_source_refresh_manual_221x707.png)
3. Klicken Sie unter Extrakte jetzt aktualisieren auf Inkrementelle Aktualisierung oder Vollständige Aktualisierung.
    
    ![](/tableau/next/de-de/online/de-de/Img/data_source_refresh_now_617x132.png)

Inkrementelle Aktualisierung

Mit dieser Option werden nur die neuen Daten abgerufen und an den Extrakt angehängt, wodurch sich die Downloadzeit verkürzt.

Vollständige Aktualisierung

Mit dieser Option wird der gesamte Datenextrakt neu erstellt, was länger dauern und die Datenbank stärker beanspruchen kann.

**Hinweis:** Für Datenquellen, für die Aktualisierungen geplant sind, können Site-Administratoren eine Aktualisierung auch über das Menü Aktionen auf der Seite Aufgaben > Extraktaktualisierungen initiieren.

## Ausführen einer Aktualisierung im Tableau Bridge-Client

Öffnen Sie Tableau Bridge in der Windows-Taskleiste, und wählen Sie das Symbol Jetzt ausführen (![](/tableau/next/de-de/online/de-de/Img/to_sync_runnow_icon.png)) für die Datenquelle aus.