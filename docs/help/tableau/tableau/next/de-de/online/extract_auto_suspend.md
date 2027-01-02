---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bfd6310d15140a9453614d9b1268796a01d0809811e3d34c5d3853f61f79c60
title: Automatisches Aussetzen von Extraktaktualisierungen für inaktive Arbeitsmappen und Datenquellen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50f61ca89599f442cfa588f3e8688601b1f577535e0c1c3c9d3b15a5afeefd2f
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisches Aussetzen von Extraktaktualisierungen für inaktive Arbeitsmappen und Datenquellen

Um Ressourcen zu sparen, kann Tableau Extraktaktualisierungsaufgaben für inaktive Arbeitsmappen automatisch aussetzen.Dieses Feature ist nur für vollständige Extraktaktualisierungen verfügbar und gilt nur für Aktualisierungsaufgaben, die häufiger als wöchentlich ausgeführt werden.

Es gilt nicht für:

- Inkrementelle Extraktaktualisierungen
- Aktualisierungsaufgaben, die wöchentlich oder seltener ausgeführt werden
- Veröffentlichte Datenquellen, die von Bridge aktualisiert werden

Extraktaktualisierungsaufgaben für eine inaktive Arbeitsmappe werden angehalten, nachdem die Arbeitsmappe 32 Tage lang inaktiv war.

**Hinweis:** Unterstützung für das automatische Aussetzen von Extraktaktualisierungen für Datenquellen ist in Tableau Cloud ab der Version vom Juli 2023 verfügbar.

Wenn für eine Arbeitsmappe eines dieser Ereignisse auftritt, wird der Countdown-Timer für die Inaktivität der Arbeitsmappe zurückgesetzt:

- Anzeigen der Arbeitsmappenblätter
- Einrichten einer datengesteuerten Warnung oder eines Abonnements für die Arbeitsmappe
- Herunterladen der Arbeitsmappe
- Verschieben des Speicherorts der Arbeitsmappe oder Ändern des Besitzers

Bei einer veröffentlichten Datenquelle führt jedes Ereignis, das die Daten von der Datenquelle abruft, dazu, dass der Countdown-Timer für ihre Inaktivität zurückgesetzt wird.Dazu gehören:

- Das Laden einer Arbeitsmappenansicht, die mit der Datenquelle verbunden ist
- Das Aufrufen der "Frag die Daten"-Seite der Datenquelle
- Das Herstellen einer Verbindung von Tableau Desktop zu der Datenquelle
- In der Webdokumenterstellung das Öffnen einer Arbeitsmappe, die eine veröffentlichte Datenquelle verwenden, auch wenn die Arbeitsmappe nicht veröffentlicht wird
- Tableau Prep-Schemaausführungen (einschließlich geplanter Prep Conductor-Ausführungen), die eine Datenquelle als Schemaeingabe verwenden
- Eine Tableau Pulse-Metrikzusammenfassung oder -Benutzeransicht, die eine veröffentlichte Datenquelle verwendet
- Vom Benutzer ausgelöste Aktualisierungen einer Datenquelle mit dem Befehl „Jetzt ausführen“.

## Benachrichtigungen

E-Mail-Benachrichtigungen werden zu den folgenden Zeiten an den Besitzer der Arbeitsmappe oder Datenquelle gesendet:

- Drei Tage bevor der Extraktaktualisierungszeitplan angehalten wird
- Wenn der Extraktaktualisierungszeitplan angehalten wird

## Fortsetzen angehaltener Extraktaktualisierungen

Angehaltene Extraktaktualisierungen werden nicht automatisch fortgesetzt, wenn jemand die Arbeitsmappe verwendet.Dies muss manuell von einem Site-Administrator vorgenommen werden.

So zeigen Sie die angehaltenen Extraktaktualisierungen an und setzen diese fort:

1. Melden Sie sich als Administrator bei der Site an und klicken Sie dann auf **Aufgaben**.
2. Klicken Sie auf die Registerkarte **Extraktaktualisierungen**.
3. Wählen Sie eines oder mehrere Elemente aus.
4. Wählen Sie im Menü **Aktionen** die Option **Fortsetzen** aus.