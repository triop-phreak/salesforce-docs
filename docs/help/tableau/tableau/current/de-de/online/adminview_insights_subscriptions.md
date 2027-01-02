---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7edc6954cda48a8ccc2f398399f886a8e65c791b35bde9ca670a7561739af052
title: Die Datenquelle „Subscriptions“ (Abonnements)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fd1ce99090d1654c3a116eb93490ace18e613625054cb7ccdecabbb17df3f9e
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Zum Hauptinhalt springen](#main-content)

# Die Datenquelle „Subscriptions“ (Abonnements)

Die Datenquelle „Subscriptions“ (Abonnements) stellt Details zu Abonnements auf der Site bereit, einschließlich der Namen von Ersteller und Empfänger, Inhaltselement, Auftragsstatus und Zeitpläne. Site-Administratoren können diese Daten verwenden, um die Darstellung für Benutzer zu verbessern, die über Abonnements auf Inhalte zugreifen.

Ab Februar 2024 enthält die Datenquelle „Abonnements“ Tableau Pulse-Informationen für Ihre Site. Die Felder „Name der Abonnentengruppe“ und „LUID der Abonnentengruppe“ wurden in den Benutzerordner aufgenommen. In diesen Feldern werden der Gruppenname und die LUID angezeigt, wenn ein Benutzer im Rahmen einer Gruppe einer Metrik folgt.

## Erstellen von benutzerdefinierten Ansichten

Wenn Sie ein Site-Admin oder ein Benutzer sind, der über Zugriff auf das Projekt „Erkenntnisse für Admins“ verfügt, können Sie direkt von Tableau Cloud aus per Webdokumenterstellung oder über Tableau Desktop auf die „Erkenntnisse für Admins“-Datenquellen zugreifen, um benutzerdefinierte Ansichten zu erstellen. Weitere Informationen darüber, wie Verbindungen zu „Erkenntnisse für Admins“-Datenquellen hergestellt werden, finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Beispiel: Wie oft erhalten Benutzer Abonnements?

Führen Sie die folgenden Schritte aus, um eine Ansicht zu erstellen, die anzeigt, wie oft Benutzer Abonnements erhalten.

1. Stellen Sie eine Verbindung zu den Datenquellen „Subscriptions“ (Abonnements) und „TS Events“ (TS-Ereignisse) her.
2. Wählen Sie Daten > Verschmelzungsbeziehungen bearbeiten aus.
3. Legen Sie im Dialogfeld "Datenverschmelzungsbeziehungen" die primäre Datenquelle mit Abonnements fest und wählen Sie das Optionsfeld Benutzerdefiniert aus.
4. Klicken Sie auf Hinzufügen.
5. Ordnen Sie im Dialogfeld "Feldzuordnung hinzufügen/bearbeiten" das Element Subscriber Email (Abonnenten-E-Mail) dem Element Actor User Name (Name des Akteurs) zu und klicken Sie auf OK.
6. Klicken Sie auf OK um das Dialogfeld "Datenverschmelzungsbeziehungen" zu schließen.
7. Ziehen Sie Subscriber Email (E-Mail-Adresse des Abonnenten), Subject (Betreff) und Last Sent (local) (Zuletzt gesendet (lokal)) aus dem Bereich Daten in den Zeilen-Container.
8. Ziehen Sie Number of Events (Anzahl der Ereignisse) aus dem Bereich Daten in den Spalten-Container.
9. Überprüfen Sie, dass Item LUID (Element-LUID), Item Type (Elementtyp( und Actor User Name Akteur-Name) Verknüpfungsfelder im Bereich Daten sind. Wenn es defekte Links gibt, klicken Sie auf das Symbol neben dem Feldnamen, um die beiden Datenquellen zu verbinden.
10. Ziehen Sie Subscription Status (Abonnementstatus) aus dem Bereich Daten zu Farbe auf der Karte „Markierungen“.

### Beispiel: Welche Pulse-Metriken sind am beliebtesten?

Führen Sie die folgenden Schritte aus, um eine Ansicht zu erstellen, die die beliebtesten Tableau Pulse-Metriken anzeigt.

1. Stellen Sie eine Verbindung mit der Datenquelle „Subscriptions“ (Abonnements) her.
2. Ziehen Sie Item Type (Elementtyp) aus dem Bereich Daten in den Filter-Container und aktivieren Sie dann das Kontrollkästchen Metrik in dem Dialogfeld.
3. Ziehen Sie Item LUID (Element-LUID) und Item Name (Elementname) in den Zeilen-Container.
4. Ziehen Sie CNT(LUID der Abonnentengruppe) in den Spalten-Container.
5. Wählen Sie in der Symbolleiste die Schaltfläche Absteigend sortieren aus, um die X-Achse zu sortieren.
    
    **Hinweis:** Die Visualisierung zeigt abonnierte Benutzer einzeln an. Um abonnierte Benutzer per Gruppe anzuzeigen, verwenden Sie die Felder „Name der Abonnentengruppe“ und „LUID der Abonnentengruppe“.
6. Klicken Sie im Menü auf Analyse > Berechnetes Feld erstellen.
    
    1. Name:
        
        Is Group Follow
    2. Berechnung:
        
        NOT ISNULL(Subscriber Group LUID)
7. Ziehen Sie Is Group Follow aus dem Bereich Daten zu Farbe auf der Karte „Markierungen“.
8. Ziehen Sie Name der Abonnentengruppe zu Details auf der Karte „Markierungen“.
    
    > [!TIP]
    > 
    > **Tipp:** Wenn Sie wissen, welche Benutzer sich selbst dafür entschieden haben, einer Metrik zu folgen, anstatt von anderen hinzugefügt zu werden, können Sie leichter erkennen, welche Metriken von Natur aus beliebt sind.
9. Klicken Sie im Menü auf Analyse > Berechnetes Feld erstellen.
    
    1. Name:
        
        User Self-Followed
    2. Berechnung:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. Ziehen Sie User Self-Followed aus dem Bereich Daten zu Farbe auf der Karte „Markierungen“.

## Machen Sie mehr aus Ihren Daten

Mit Tableau Prep können Sie „Subscriptions“ (Abonnements) mit anderen „Erkenntnisse für Admins“-Datenquellen über die folgenden Felder zusammenführen, um mehr Einblicke in Ihre Site zu erhalten. Wenn Sie Daten von mehreren Tableau Cloud-Sites analysieren, müssen Sie auch per „Site LUID = Site LUID“ verknüpfen.

- Verknüpfen Sie Abonnements mit "TS Events" (TS-Ereignissen) unter "Subscriber Email = Actor User Name".

Weitere Informationen finden Sie unter [Aggregieren, Verknüpfen oder Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm) in der Tableau Prep-Hilfe.

## Datenschema

In der folgenden Tabelle sind die in der Datenquelle „Subscriptions“ (Abonnements) enthaltenen Felder aufgeführt. Jede Datenzeile entspricht einer Kombination von Abonnement und Empfänger.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Ordner</th><th>Feldname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Zeichenfolge</td><td>Die LUID des in dem Abonnement enthaltenen Elements</td></tr><tr><td>Item Type</td><td>Zeichenfolge</td><td>Der Typ des in dem Abonnement enthaltenen Elements (entweder eine Arbeitsmappe oder eine Ansicht).</td></tr><tr><td>Item Name</td><td>Zeichenfolge</td><td>Der Anzeigename des in dem Abonnement enthaltenen Elements</td></tr><tr><td>Item Owner Email</td><td>Zeichenfolge</td><td>Die E-Mail-Adresse des Besitzers des Elements.</td></tr><tr><td>Item Hyperlink</td><td>Zeichenfolge</td><td>Vollständige URL des Elements in der Site</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Zeichenfolge</td><td>Die Bedingung, wann Abonnements gesendet werden sollen (entweder „Immer“ oder „Wenn Daten verfügbar sind“)</td></tr><tr><td>Has Image Attached</td><td>Boolesch</td><td>Gibt an, ob der Abonnement-E-Mail ein Bild angegefügt ist</td></tr><tr><td>Has PDF Attached</td><td>Boolesch</td><td>Gibt an, ob der Abonnement-E-Mail eine PDF-Datei angefügt ist</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Boolesch</td><td>Gibt an, ob der mit dem Abonnement verknüpfte Datenextrakt aktualisiert wurde</td></tr><tr><td>Schedule LUID</td><td>Zeichenfolge</td><td>Die LUID des Zeitplans</td></tr><tr><td>Schedule Name</td><td>Zeichenfolge</td><td>Name des Zeitplans</td></tr><tr><td>Subject</td><td>Zeichenfolge</td><td>Der Betreff des Abonnements</td></tr><tr><td>Subscription LUID</td><td>Zeichenfolge</td><td>Die LUID des Abonnements</td></tr><tr><td>Subscription Status</td><td>Zeichenfolge</td><td>Status des Abonnements (entweder „Aktiv“ oder „Verfügbarkeit aufgehoben“).</td></tr><tr><td>Subscription ID</td><td>Zahl</td><td>Die ID des Abonnements</td></tr><tr><td>Created At</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit) in UTC, zu dem das Abonnement erstellt wurde</td></tr><tr><td>Created At (Local) (Erstellt am/um (lokal))</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit)&nbsp;– an die von dem Timezone-Parameter festgelegte Zeitzone angepasst&nbsp;–, zu dem das Abonnement erstellt wurde.</td></tr><tr><td>Last Sent</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit) in UTC, zu dem das Abonnement zuletzt gesendet wurde</td></tr><tr><td>Last Sent (Local) (Zuletzt gesendet (lokal))</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit)&nbsp;– an die von dem Timezone-Parameter festgelegte Zeitzone angepasst&nbsp;–, zu dem das Abonnement zuletzt gesendet wurde.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der das Abonnement erstellt hat</td></tr><tr><td>Created By User LUID</td><td>Zeichenfolge</td><td>Die LUID des Benutzers, der das Abonnement erstellt hat</td></tr><tr><td>Subscriber Email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der das Abonnement erhält</td></tr><tr><td>Subscriber User LUID</td><td>Zeichenfolge</td><td>Die LUID des Benutzers, der das Abonnement erhält</td></tr><tr><td>Subscriber Group Name</td><td>Zeichenfolge</td><td>Wenn der Benutzer im Rahmen einer Gruppe einer Metrik folgt, ist das der Name der Gruppe.</td></tr><tr><td>Subscriber Group LUID</td><td>Zeichenfolge</td><td>Wenn der Benutzer im Rahmen einer Gruppe einer Metrik folgt, ist das die LUID der Gruppe.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Zeichenfolge</td><td>Der Tag des Monats, an dem dieser Zeitplan ausgeführt werden soll</td></tr><tr><td>Day of Week</td><td>Zeichenfolge</td><td>Der Tag der Woche, an dem dieser Zeitplan ausgeführt werden soll</td></tr><tr><td>Schedule Type</td><td>Zeichenfolge</td><td>Gibt an, ob der Zeitplan stündlich, täglich, wöchentlich oder monatlich ausgeführt wird.</td></tr><tr><td>Minute Interval</td><td>Zeichenfolge</td><td>Die Häufigkeit der Ausführung des Zeitplans in Minuten.</td></tr><tr><td>Start At Minute</td><td>Zeichenfolge</td><td>Die Uhrzeit, zu der der Zeitplan beginnt</td></tr><tr><td>End At Minute</td><td>Zeichenfolge</td><td>Die Uhrzeit, zu der der Zeitplan endet</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Zeichenfolge</td><td>Die LUID der Aufgabe</td></tr><tr><td>Task ID</td><td>Zahl</td><td>Die ID der Aufgabe</td></tr><tr><td>Task Type</td><td>Zeichenfolge</td><td>Der Typ des Hintergrundauftrags, der dieser Aufgabe zugeordnet ist (z.&nbsp;B. Extrakt, Abonnement oder Bridge-Aktualisierung).</td></tr><tr><td>Consecutive Failure Count</td><td>Zahl</td><td>Die Angabe, wie oft diese Aufgabe fehlgeschlagen ist</td></tr><tr><td>Historical Queue Time</td><td>Zahl</td><td>Die Zeitdauer (in Sekunden), die die Aufgabe in der Warteschlange verbracht hat.</td></tr><tr><td>Historical Run Time</td><td>Zahl</td><td>Die Zeitdauer (in Sekunden), die es gedauert hat, bis die Aufgabe abgeschlossen war. Die Aufenthaltszeit in einer Warteschlange ist hier nicht enthalten.</td></tr><tr><td rowspan="4">–</td><td>Admin Insights Published At</td><td>Datum/Uhrzeit</td><td>Datum und Uhrzeit (in UTC) der letzten Veröffentlichung der „Erkenntnisse für Admins“-Datenquelle</td></tr><tr><td>Number of Recipients</td><td>Zahl</td><td>Die eindeutige Anzahl von Empfängern</td></tr><tr><td>Number of Subscriptions</td><td>Zahl</td><td>Die eindeutige Anzahl von Abonnements</td></tr><tr><td>Timezone</td><td>Zeichenfolge</td><td>Gibt die Zeitzone für die Anzeige von Datumswerten an. Dieses Feld stellt einen ganzzahligen Wert dar, der den Versatz (in Stunden) von UTC angibt. Anpassungen an die Sommerzeit werden nicht berücksichtigt.</td></tr></tbody></table>