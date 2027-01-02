---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bd1edc03aa2329bf21f8bf25e05269f1ddfb761bca9813cc0f3ce7326a146be
title: Aktivieren der Planung für die Extraktaktualisierung und Fehlerbenachrichtigung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/schedule_enable.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/schedule_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d9c356ee709a913e0d1f5a66dee8df85a73d64a822304903b9aebca63026e46
description: Enable extract refresh scheduling and failure notifications on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren der Planung für die Extraktaktualisierung und Fehlerbenachrichtigung

Ihre Herausgeber können Extraktaktualisierungen planen, wenn zwei Bedingungen erfüllt sind:

- Tableau Server ist so konfiguriert, dass E-Mail-Nachrichten gesendet werden, wenn Extraktaktualisierungen fehlschlagen. Dies wird von einem Tableau Server Manager (TSM)-Administrator konfiguriert und ist standardmäßig aktiviert. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server-linux/de-de/email.htm).
- Die Site oder die Sites, in denen Sie Herausgebern das Planen von Extraktaktualisierungen ermöglichen möchten, ist so konfiguriert, dass E-Mails gesendet werden, wenn die Aktualisierung fehlschlägt. Dies wird von einem Serveradministrator in Tableau Server konfiguriert und ist standardmäßig aktiviert. In den folgenden Anweisungen wird erläutert, wie Sie vorgehen, wenn die Funktion nicht aktiviert ist.

Bei der Aktivierung der Zeitplanung können Sie festlegen, ob E-Mail-Benachrichtigungen an Besitzer von Datenquellen oder Arbeitsmappen gesendet werden sollen, die aktualisiert werden, wenn diese Extraktaktualisierungen nicht erfolgreich durchgeführt werden konnte. Im Folgenden finden Sie weitere Informationen zu diesen E-Mail-Benachrichtigungen. Wenn Sie die E-Mail-Benachrichtigung für Fehler bei der Aktualisierung aktivieren, können die Eigentümer der Inhalte, die einen Zeitplan für Aktualisierungen haben, diese individuell durch eine Änderung ihrer Kontoeinstellungen deaktivieren.

1. Melden Sie sich bei Tableau Server als Serveradministrator an.
2. Wechseln Sie zur Registerkarte "Allgemein" auf der Seite "Einstellungen" für die Site, die Sie für Abonnements konfigurieren möchten:
    
    - Wenn Sie über eine einzelne Site verfügen, klicken Sie oben im Browserfenster auf Einstellungen und Allgemein.
    - Wenn Sie über mehrere Sites verfügen, wählen Sie die zu konfigurierende Site aus und klicken Sie auf Einstellungen und Allgemein.
3. Gehen Sie auf der Seite Allgemein wie folgt vor:
    
    - Scrollen Sie zu den Einstellungen Benachrichtigungen verwalten und aktivieren Sie Extraktaufträge.
        
        Schlägt die Aktualisierung mit Zeitplan für eine bestimmte Datenquelle fehl, erhalten nur die Eigentümer dieser Datenquelle eine E-Mail, nicht die Eigentümer von Arbeitsmappen, die mit dieser Datenquelle verbunden sind.
    - Wählen Sie unter Eingebettete Anmeldeinformationen beide Optionen, um Publishern das Einbetten von Anmeldeinformationen und das Planen von Extrakt-Aktualisierungen zu ermöglichen. (Für automatische Aktualisierungszeitpläne sind eingebettete Anmeldeinformationen erforderlich, damit Tableau Server direkt auf Daten zugreifen kann.)
        
        **Hinweis:** Auf einem Server, der mehrere Sites umfasst, sind Fehlerbenachrichtigungen den Site-Einstellungen zuzuordnen und die eingebetteten Anmeldeinformationen den Servereinstellungen. Um eingebettete Anmeldeinformationen auf einem Server mit mehreren Sites zu konfigurieren, wählen Sie Alle Sites verwalten und dann Einstellungen aus.

## Verwalten von Zeitplänen über den Server

In Ihrer Organisation ist es ggf. hilfreich, eingebettete Anmeldeinformationen und geplante Aktualisierungen zentral vom Server aus zu verwalten. Deaktivieren Sie hierfür die Kontrollkästchen im oben beschriebenen Bereich Eingebettete Anmeldeinformationen, sodass die Planungsoptionen für Tableau Desktop\-Publisher während des Veröffentlichens nicht angezeigt werden.

Die zentrale Verwaltung von Zeitplänen ermöglicht es Ihnen, die Aufgaben zur Extraktaktualisierung und zu Abonnements zu verteilen und dann auszuführen, wenn ein Großteil der Nutzer offline ist. Zudem können Sie nachvollziehen, welche Anmeldeinformationen in Verbindungen eingebettet sind.

## Funktionsweise der E-Mail-Benachrichtigungen über fehlgeschlagene Aktualisierungen

In der E-Mail-Benachrichtigung über fehlgeschlagene Aktualisierungen werden folgende Informationen aufgeführt: Extraktname und Speicherort auf dem Server, Uhrzeit der letzten erfolgreichen Aktualisierung, die Anzahl an nacheinander fehlgeschlagenen Aktualisierungsversuchen sowie Vorschläge für die Ursache des Fehlers und mögliche Lösungen.

Nach fünf nacheinander fehlgeschlagenen Versuchen wird die geplante Aktualisierung ausgesetzt, bis Sie oder der Datenbesitzer eine Maßnahme zum Beheben der Fehlerursache ergreifen, wie beispielsweise das Aktualisieren von Datenbankanmeldeinformationen oder eines Pfads zur Original-Datendatei.

## Aktivieren der Aktualisierungsfehler-E-Mails für Nicht-Administratoren

**Hinweis:** Diese Option ist nicht für veröffentlichte Datenquellen verfügbar, die über Bridge erstellt oder aktualisiert werden.

Standardmäßig erhalten nur die Besitzer von Inhalten eine Benachrichtigung, wenn beim Aktualisieren eines Extrakts ein Problem auftritt. Administratoren können jedoch optional festlegen, dass sie Benachrichtigungen erhalten möchten, wenn ein Extrakt fehlschlägt.

Um E-Mail-Benachrichtigungen zu aktivieren, wenn ein Extrahieren fehlschlägt, öffnen Sie das Kontextmenü (**...**) im Extrakt-Dashboard, wählen Sie Benachrichtigung über Extraktionsfehler und wählen Sie **Ja**, um Benachrichtigungen zu erhalten, oder **Nein**, um die Benachrichtigungen zu stoppen.

![Menü mit Benachrichtigung über Extraktionsfehler](/tableau/current/de-de/server-linux/de-de/Img/extract_failure_notify_menu.png "Kontextmenü")

**Hinweis**: Wenn der aktuelle Benutzer Eigentümer des Extrakts ist, gibt es im Kontextmenü keine Option zum Aktivieren oder Deaktivieren von Fehlerbenachrichtigungen.

### Funktionsweise für die Ermittlung des Datums der letzten erfolgreichen Aktualisierung

Das Datum und die Uhrzeit der letzten erfolgreichen Aktualisierung werden angezeigt, wenn diese Aktualisierung nur ein paar Tage zurückliegt. Standardmäßig umfasst der Zeitraum 14 Tage, und dieser Wert wird unter `wgserver.alerts.observed_days` festgelegt. Wenn die Anzahl an Tagen, die seit der letzten erfolgreichen Aktualisierung vergangen sind, die in dieser Einstellung festgelegte Anzahl überschreitet, wird in der Benachrichtigungs-E-Mail die Meldung "Nicht in den letzten _N_ Tagen" angezeigt.