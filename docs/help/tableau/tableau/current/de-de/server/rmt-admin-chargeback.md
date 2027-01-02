---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10c1a33dfd6fedbad6ac7b48a30072e2faf5512d5a9383b8f8c82ff57d6ea2b3
title: Chargeback-Berichte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc60f614004f6dc66278628c8bb7aac0ab247b8ea154551952d295a87e2828c9
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Chargeback-Berichte

Chargebackberichte zeigen die Nutzung projekt- oder standortbezogen an und sind für zulässige Benutzer über das Menü _Admin_ verfügbar. Der Bericht wird als Tableau-Arbeitsmappe mit einem generierten Extrakt erstellt, so dass Sie den Bericht nach Bedarf ändern oder das Extrakt wiederverwenden können.

Das Arbeitsblatt _Chargeback Übersicht_ zeigt eine Aufschlüsselung verschiedener Metriken nach Site und/oder Projekt:

![Übersicht](/tableau/current/de-de/server/de-de/Img/rmt-rpts-chgback_overview.png)

Übersicht

Die Dollarbeträge können über das Feld Gesamtkosten und durch die Anpassung der Gewichtung der Kosten für jede Metrik angepasst werden.

Wenn Sie auf ein Projekt oder eine Website klicken, gelangen Sie zu einem benutzerdefinierten Detailbericht im Rechnungsformat für dieses Projekt/diese Website:

![Detail](/tableau/current/de-de/server/de-de/Img/rmt-rpts-chgback_detail.png)

Detail

## Sicherheit

Der Benutzerzugriff wird über die Serverfunktion _Chargeback-Berichte generieren_ gesteuert.

## Datengenerierung

Die Daten für den Chargeback-Report werden auf Tagesebene aggregiert, wobei die folgenden Metriken im Datensatz enthalten sind:

| Metrik | Beschreibung |
| --- | --- |
| Verwendung der Extraktionsdatei | Die Größe der Extraktdateien, in Kilobyte, wird einmal täglich gesammelt. Für den Standardbericht wird dies für Verhältnis- / Vergleichszwecke zwischen Projekten / Standorten einfach über den Zeitraum summiert. |
| Abfragedauer extrahieren | Die Zeitspanne in Millisekunden, für die Abfragen ausgeführt wurden, die für extrahierte Dateien ausgeführt wurden, wurde pro Tag berechnet. |
| Extrahieren der Dauer der Aufgabenlaufzeit | Die Zeitspanne in Millisekunden, welche die Extraktaktualisierung der Hintergrundaufgaben ausgeführt hat, insgesamt pro Tag. |
| Dauer der Abfrage | Die Zeitspanne, in Millisekunden, in der die Abfragen insgesamt pro Tag ausgeführt wurden. Dazu gehören sowohl extrahierte als auch nicht-extrahierte Abfragen. |
| Dauer der Anfrage anzeigen | Die Zeitspanne, in Millisekunden, in der Anfragen zur Darstellung von Ansichten insgesamt pro Tag ausgeführt wurden. Dazu gehört auch die Dauer von Datenabfragen, die das Rendern von Ansichten blockiert haben. |

### Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.