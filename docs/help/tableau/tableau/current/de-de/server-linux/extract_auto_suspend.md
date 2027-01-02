---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16e7a1cf7c677ab8cfa0b60cc7d49a90303e23b5ad87589bfd3788c6bd126849
title: Automatisches Aussetzen von Extraktaktualisierungen für inaktive Arbeitsmappen und Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb0556be73087edfcc776f9010deefebad052b1b1c8b3a34c24f493b5bf9a84b
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisches Aussetzen von Extraktaktualisierungen für inaktive Arbeitsmappen und Datenquellen

Um Ressourcen zu sparen, kann Tableau Extraktaktualisierungsaufgaben für inaktive Arbeitsmappen automatisch aussetzen.Dieses Feature ist nur für vollständige Extraktaktualisierungen verfügbar und gilt nur für Aktualisierungsaufgaben, die häufiger als wöchentlich ausgeführt werden.

Es gilt nicht für:

- Inkrementelle Extraktaktualisierungen
- Aktualisierungsaufgaben, die wöchentlich oder seltener ausgeführt werden
- Veröffentlichte Datenquellen, die von Bridge aktualisiert werden

Serveradministratoren können konfigurieren, wie lange eine Arbeitsmappe inaktiv sein darf, bevor Extraktaktualisierungsaufgaben angehalten werden.Weitere Informationen finden Sie unter [Konfigurieren des Features zum Aussetzen der Extraktaktualisierung](#Config_auto-suspend) weiter unten.

**Hinweis:** Unterstützung für das automatische Aussetzen von Extraktaktualisierungen für Datenquellen ist in Tableau Server ab der Version 2023.1 verfügbar.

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

## Konfigurieren des Features zum Aussetzen der Extraktaktualisierung

1. Melden Sie sich bei Tableau Server als Serveradministrator an.
2. Wechseln Sie zur Registerkarte "Allgemein" auf der Seite "Einstellungen" für die Site:
    
    - Wenn Sie über eine einzelne Site verfügen, klicken Sie oben im Browserfenster auf Einstellungen und Allgemein.
    - Wenn Sie über mehrere Sites verfügen, wählen Sie die zu konfigurierende Site aus und klicken Sie auf Einstellungen und Allgemein.
3. Gehen Sie auf der Seite Allgemein wie folgt vor:
    
    - Aktivieren Sie unter Automatisches Aussetzen von Extraktaktualisierungsaufgaben das Kontrollkästchen Automatisches Aussetzen von Extraktaktualisierungsaufgaben für inaktive Arbeitsmappen und Datenquellen.
    - Geben Sie an, wie viele Tage (7 bis 100) eine Arbeitsmappe inaktiv sein soll, bevor die Extraktaktualisierungsaufgaben angehalten werden.Die Standardeinstellung ist 32 Tage.
    - Klicken Sie auf **Speichern**.

## Benachrichtigungen

E-Mail-Benachrichtigungen werden zu den folgenden Zeiten an den Besitzer der Arbeitsmappe oder Datenquelle gesendet:

- Drei Tage bevor der Extraktaktualisierungszeitplan angehalten wird
- Wenn der Extraktaktualisierungszeitplan angehalten wird

## Fortsetzen angehaltener Extraktaktualisierungen

Angehaltene Extraktaktualisierungen werden nicht automatisch fortgesetzt, wenn jemand die Arbeitsmappe verwendet.Dies muss manuell von einem Server- oder Site-Administrator vorgenommen werden.

So zeigen Sie die angehaltenen Extraktaktualisierungen an und setzen diese fort:

1. Melden Sie sich als Administrator bei der Site an und klicken Sie dann auf **Aufgaben**.
2. Klicken Sie auf die Registerkarte **Extraktaktualisierungen**.
3. Wählen Sie eines oder mehrere Elemente aus.
4. Wählen Sie im Menü **Aktionen** die Option **Fortsetzen** aus.