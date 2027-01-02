---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4c2bfd110fba0e18b102a97a02113106b97763faa4c8edc236446688e02008a
title: Verwaltungsansichten für Schemata
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88a137127b5a2a4de64858947061dc9be09d7bed0c47ea10e2ad8848dcbd07fc
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwaltungsansichten für Schemata

Verwaltungsansichten können verwendet werden, um die Aktivitäten in Bezug auf Schemata, den Leistungsverlauf und den belegten Speicherplatz zu überwachen. Die Seite **Status** enthält eine eingebettete Tableau-Arbeitsmappe mit verschiedenen Verwaltungsansichten, die zum Überwachen verschiedener Typen von Server- oder Site-Aktivitäten verwendet werden können.

Für **Tableau Server**\-Installationen müssen Sie PostgreSQL-Treiber installieren, bevor Sie Verwaltungsansichten anzeigen können. Weitere Informationen finden Sie unter [Datenbanktreiber](https://help.tableau.com/current/server-linux/de-de/dbdriver.htm) (Linux), [Datenbanktreiber](https://help.tableau.com/current/server/de-de/dbdriver.htm) (Windows). Serveradministratoren können diese Ansichten verwenden, um Aktivitäten sowohl auf Ebene des Servers (für alle Sites aggregiert) als auch für eine bestimmte Site anzuzeigen. Nur Serveradministratoren können nach Site filtern.

## Wer kann dies tun?

Tableau Server-Administratoren und Tableau-Site-Administratoren können Verwaltungsansichten anzeigen und damit arbeiten. Nur Serveradministratoren können nach Site filtern.

## Aktion von allen Benutzern

Verwenden Sie diese Ansicht, um Einblicke zu erhalten, wie Schemata verwendet werden. Dazu gehören Aktionen wie Veröffentlichen, Herunterladen und Ausführen von Schemata. Sie können die Ansicht nach Aktionen, Site und Zeitraum filtern. Der Zähler unter "Benutzer gesamt" gibt die Anzahl der Benutzer an, die eine Aktion ausgeführt haben. Dieser Wert wird nicht durch Filterungen beeinflusst. Der Zähler unter "Aktive Benutzer" gibt die Anzahl der Benutzer an, die während des ausgewählten Zeitraums aktiv waren und eine der ausgewählten Aktionen ausgeführt haben.

![Eine Verwaltungsansicht, die ein Liniendiagramm zu Flüssen und ihrer Verwendung zeigt.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_action_allusers.png)

## Aktion von bestimmtem Benutzer

Verwenden Sie diese Ansicht, um Erkenntnisse darüber zu gewinnen, wie ein einzelner Benutzer mit Schemata arbeitet. Sie können die Ansicht nach Benutzername, Aktionstyp, Zeitraum und Site filtern.

![Eine Verwaltungsansicht, die zeigt, wie ein einzelner Benutzer mit Schemata arbeitet.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_action_specificuser.png)

## Aktion von kürzlichen Benutzern

Diese Ansicht zeigt Ihnen, welche Benutzer in Tableau Server in den letzten 24 Stunden aktiv waren.

Dies kann hilfreich sein, wenn Sie Wartungsaktivitäten auf dem Server ausführen müssen und wissen möchten, wie viele und welche Benutzer davon betroffen sind und was die Benutzer gerade tun.

Die Ansicht zeigt **aktive**, **kürzlich aktive** und **untätige** Benutzer an, die derzeit in Tableau Server angemeldet sind.

In dieser Ansicht gilt ein Benutzer als aktiv, der in den letzten 5 Minuten eine Aktion durchgeführt hat. Als kürzlich aktiv gilt ein Benutzer, der in den letzten 30 Minuten eine Aktion vorgenommen hat. Und ein Benutzer, dessen letzte Aktion länger als 30 Minuten her ist, wird als untätig aufgeführt.

Wählen Sie einen Benutzer aus, um nur die Aktionen anzuzeigen, die dieser Benutzer kürzlich ausgeführt hat. Bewegen Sie den Mauszeiger über eine Aktion, um die Details der Aktion anzuzeigen.

![Eine Verwaltungsansicht, die zeigt, welche Schemabenutzer in den letzten 24 Stunden in Tableau Server oder Tableau Cloud aktiv waren.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_action_recentusers.png)

## Verzögerungen von Hintergrundaufgaben

Diese Ansicht zeigt die Verzögerung für Extraktaktualisierungs-, Subscription- und Schemaaufgaben an, d. h. die Zeitspanne zwischen dem geplanten und dem tatsächlichen Zeitpunkt der Ausführung. Mithilfe dieser Ansicht können Sie feststellen, an welchen Stellen Sie die Serverleistung verbessern könnten, indem Sie Ihre Aufgabenzeitpläne verteilen und Aufgaben optimieren.

![Eine Verwaltungsansicht, die die Wartezeiten für Extrahieren, Abonnements und Schemata anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_backgrounder_delays.png)

Mögliche Gründe für Verzögerungen und Maßnahmen zu ihrer Reduzierung wären:

- Viele Aufgaben sind für denselben Zeitpunkt geplant.
    
    In der Beispielansicht häufen sich Aufgaben mit einer langen Verzögerung jeden Tag zum selben Zeitpunkt, was zu einer hohen Wartezeit führt. Sie können den Filter "Zeitachse" auf einen einzelnen Tag einstellen, um Aufgabenverzögerungen nach der Stunde anzuzeigen und festzustellen, zu welchen Uhrzeiten viele Aufgaben gleichzeitig geplant sind. Eine Lösung dieses Problems wäre, die Aufgaben auf Uhrzeiten außerhalb der Spitzenzeiten zu verteilen, um die Serverlast zu reduzieren.
- Andere Serverprozesse, die zur selben Zeit ausgeführt werden, nehmen Serverressourcen in Anspruch, wodurch die Leistung sinkt.
    
    Überwachen Sie die CPU- und Speicherauslastung von Serverprozessen, um zu erkennen, welche Prozesse die meisten Ressourcen belegen, und passen Sie dann die Konfiguration der Prozesse auf Ihrem Server an.
    
    Weitere Informationen zur Überwachung von Prozessen finden Sie im Abschnitt [Sammeln von Daten mit der Windows-Leistungsüberwachung](https://help.tableau.com/current/server/de-de/perf_collect_perfmon.htm).

## Hintergrundaufgaben für Nicht-Extrakte

Hintergrundaufgaben werden erstellt, um Schemata (geplante und ad-hoc) auszuführen. In dieser Ansicht können Sie die Anzahl der erfolgreich ausgeführten oder fehlgeschlagenen Aufgaben auf dieser Site anzeigen. Um Einzelheiten zu einer Aufgabe anzuzeigen, zeigen Sie mit der Maus auf das zugehörige Symbol.

![Eine Verwaltungsansicht, die die Anzahl der erfolgreich ausgeführten oder fehlgeschlagenen Schemaaufgaben auf dieser Site anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## Leistung von Schemaausführungen

Verwenden Sie diese Ansicht, um den Leistungsverlauf für alle Schemata auf einer Site anzuzeigen. Sie können nach dem Schemanamen, Ausgabeschrittnamen, Schemaeigentümer, Ausführungstyp (geplant oder ad-hoc) und dem Startzeitpunkt der Schemaausführung filtern.

![Eine Verwaltungsansicht, die die Schemaleistung im Zeitverlauf zeigt. Jeder Punkt im Diagramm entspricht einem bestimmten Schema-Ausführungsvorgang und zeigt den Schemanamen, den Ausgabeschritt, den Schema-Eigentümer, den Ausführungstyp sowie die Start- und Endzeiten an.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_flow_performance.png)

Zu den Fragen, die Sie mithilfe dieser Ansicht beantworten können, gehören:

- **Welche Schemaaufgaben sind derzeit geplant?** – Verwenden Sie dazu den Filter "Startzeit" und wählen Sie den Zeitrahmen aus, den Sie untersuchen möchten. Um beispielsweise Aufgaben anzuzeigen, die in den nächsten 3 Stunden geplant sind, wählen Sie **Stunden** -> **Nächste** aus und geben Sie eine **3** ein.
- **Wie lange dauern Schemaaufgaben?** – Um dies zu beantworten, klicken Sie auf eine Markierung in der Ansicht, um Details einschließlich der Aufgabendauer anzuzeigen.
- **Wie viele Schemata wurden ad-hoc ausgeführt und wie viele waren geplante Ausführungen?** – Verwenden Sie für die Beantwortung dieser Fragen den Filter **Ausführungstyp** und wählen Sie **Ad-hoc** oder **Geplant** aus.

Diese Ansicht kann Ihnen auch die folgenden Informationen liefern:

- Schemata, die am häufigsten ausgeführt wurden, haben die meisten Markierungen.
- Wenn Sie wissen möchten, wie viele Schemata gerade gleichzeitig ausgeführt werden, gehen Sie wie folgt vor: Halten Sie den Mauszeiger über eine Markierung, auf der "**Wird durchgeführt**" oder "**Ausstehend**" steht, und wählen Sie "**Nur beibehalten**" aus, um alle Schemata zu filtern, die gerade ausgeführt werden.
- Wenn Sie wissen möchten, wie viele Schemata innerhalb eines bestimmten Zeitraums zur selben Zeit ausgeführt werden, wählen Sie einen Bereich für den Filter **Startzeit** aus. So können Sie beispielsweise "**Nächste drei Stunden**" auswählen, um zu sehen, welche Schemata in den nächsten drei Stunden ausgeführt werden.

## Statistik zur Belegung von Festplattenplatz

Verwenden Sie diese Ansicht, um die Schemata zu identifizieren, deren Ausgaben den meisten Festplattenplatz auf dem Server belegen. Der belegte Festplattenplatz wird nach Benutzer, Projekt und Größe der Schemaausgabe angezeigt und auf die nächste Zahl abgerundet.

![Eine Verwaltungsansicht, die zeigt, welche Schemaausgaben den meisten Festplattenplatz auf dem Server belegen.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_admin_views_spaceusage.png)

Verwenden Sie den Filter "Mindestgröße", um festzulegen, welche Schemaausgaben angezeigt werden (basierend auf dem Speicherplatz, den sie einnehmen). Verwenden Sie den Filter "Objekttyp" für Schemata.

- **Welche Benutzer verwenden den meisten Speicherplatz** – In diesem Abschnitt werden die Benutzer angezeigt, die Schemata besitzen (sofern nach Schemata gefiltert), die den meisten Platz einnehmen. Klicken Sie auf einen Benutzernamen, um die nächsten beiden Diagramme nach diesem Benutzer zu filtern.
- **Welche Projekte verwenden den meisten Speicherplatz** – In diesem Abschnitt werden die Projekte mit den Schemata angezeigt (sofern nach Schemata gefiltert), die den meisten Platz einnehmen.
- **Welche Arbeitsmappen, Datenquellen und Schemata verwenden den meisten Speicherplatz** – In diesem Abschnitt werden die Schemata angezeigt (sofern nach Schemata gefiltert), die den meisten Platz einnehmen.

## Wer kann dies tun?

- **Tableau Server-Administratoren**:
    - Einrichten von E-Mail-Benachrichtigungen auf Serverebene
    - Einrichten von E-Mail-Benachrichtigungen für eine Site
    - Anzeigen von Fehlern
    - Fortsetzen ausgesetzter Aufgaben
    - Anzeigen von Benachrichtigungen
    - Anzeigen des Prozessstatus
- **Tableau Site-Administratoren**:
    - Einrichten von E-Mail-Benachrichtigungen auf Site-Ebene
    - Anzeigen von Fehlern
    - Fortsetzen ausgesetzter Aufgaben
    - Anzeigen von Benachrichtigungen
- **Schemaeigentümer, Projektleiter und Benutzer, die Berechtigungen zum Anzeigen des Schemas erhalten**:
    - Anzeigen von Fehlern
    - Fortsetzen ausgesetzter Aufgaben
    - Anzeigen von Warnungen (Schemaeigentümer)