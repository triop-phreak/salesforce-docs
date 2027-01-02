---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 581cbe4b93bf84236a38e3dd23a1d83c23362d8cb7a3f6818122fc2779681e68
title: Manuelles Starten einer Aktualisierungsaufgabe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/de-de/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fba9d4b071a9a05caffced330e9cd53651a2ae7175d14a2a4ead948308144c99
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Zum Hauptinhalt springen](#main-content)

# Manuelles Starten einer Aktualisierungsaufgabe

Sie können Extrakte von gehosteten Daten mit den meisten Cloud-Datenanbietern direkt auf Tableau Cloud aktualisieren. Sie können eine Aktualisierung von Tableau Bridge für die dort von Ihnen eingerichteten Datenquellen ausführen.

Wenn eine Datenquelle geplante Aktualisierungen aufweist, wirkt sich das Ausführen einer manuellen Aktualisierung nicht auf den Zeitplan aus.

## Ausführen einer Aktualisierung unter Tableau Cloud

1. Melden Sie sich bei der Tableau Cloud\-Site an, auf der die Datenquelle veröffentlicht werden soll.
2. Wählen Sie auf der Seite „Datenquellen“ das Symbol Weitere Aktionen (…) neben der Datenquelle aus, die Sie aktualisieren möchten, und wählen Sie dann im Menü die Option Extrakte jetzt aktualisieren aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/data_source_refresh_manual_221x707.png)
3. Klicken Sie unter Extrakte jetzt aktualisieren auf Inkrementelle Aktualisierung oder Vollständige Aktualisierung.
    
    ![](/tableau/current/de-de/online/de-de/Img/data_source_refresh_now_617x132.png)

Inkrementelle Aktualisierung

Mit dieser Option werden nur die neuen Daten abgerufen und an den Extrakt angehängt, wodurch sich die Downloadzeit verkürzt.

Vollständige Aktualisierung

Mit dieser Option wird der gesamte Datenextrakt neu erstellt, was länger dauern und die Datenbank stärker beanspruchen kann.

**Hinweis:** Für Datenquellen, für die Aktualisierungen geplant sind, können Site-Administratoren eine Aktualisierung auch über das Menü Aktionen auf der Seite Aufgaben > Extraktaktualisierungen initiieren.

## Ausführen einer Aktualisierung im Tableau Bridge-Client

Öffnen Sie Tableau Bridge in der Windows-Taskleiste, und wählen Sie das Symbol Jetzt ausführen (![](/tableau/current/de-de/online/de-de/Img/to_sync_runnow_icon.png)) für die Datenquelle aus.