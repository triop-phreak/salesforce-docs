---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 386832ed2d608f55f5576f88799aa94d22ff89beb7dded7571e37dd5424acb5a
title: Optimieren der Arbeitsmappenleistung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/performance_tips.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb0dff964fc839130e87a0649d022e8621800bb66322a776e0727a04d3bdc54e
description: Overview of tips for optimizing workbook performance in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Optimieren der Arbeitsmappenleistung

Die _Leistung_ bezeichnet die Geschwindigkeit, mit der Sie in Tableau arbeiten können. Dies kann die Geschwindigkeit der Datenanalyse bedeuten, z. B. das Arbeiten in Tableau Desktop auf einer großen Unternehmensdatenbank, auf die Sie remote zugreifen. Oder sie bezieht sich auf die Geschwindigkeit beim Laden von Ansichten oder Dashboards, auf die Sie über Ihren Desktop von Tableau Server zugreifen.

Wenn Sie mit kleinen Datenmengen arbeiten, ist der Großteil der Empfehlungen in diesem Abschnitt für Sie optional. Die Arbeitsmappenleistung ist vermutlich ohnehin so schnell wie erwartet. Aber wenn Sie mit Hunderten von Millionen von Datensätzen arbeiten, ist das Design einer effizienten Arbeitsmappe entscheidend für die Geschwindigkeit, in der Sie arbeiten können. Lesen Sie nach Möglichkeit zunächst die Themen und Tipps in diesem Abschnitt, bevor Sie Ihre erste Ansicht aufbauen.

Leistungsverbesserungen lassen sich in den meisten Fällen nur dann erzielen, wenn Sie gewisse Kompromisse eingehen. Beispiel: Nehmen Sie Einbußen bei der Geschwindigkeit hin, damit Sie stets topaktuelle Daten erhalten? Müssen _alle_ Daten in der Analyse berücksichtigt werden, oder reicht eine schnellere Teilmenge? Je größer und komplizierter die Daten, desto länger dauert die Interpretation und Darstellung. Es gibt jedoch Dinge, mit denen Sie den Prozess beschleunigen können. Stellen Sie sich die Feinabstimmung der Arbeitsmappenleistung wie ein Puzzle mit vielen Teilen vor. Wählen Sie die Themen in diesem Abschnitt aus, um die Teile zu finden, die Ihr spezielles Puzzle lösen.

In diesem Abschnitt über Leistung wird zunächst das Gesamtbild vorgestellt, anschließend werden bestimmte Funktionen erörtert. Zu Beginn werden Datenbanken, Daten und Extrakte besprochen, dann konzentriert es sich auf Dinge, die Ihre Datenquelle, Ihre Arbeitsmappen, Ihre Berechnungen und Visualisierungen betreffen. In den nächsten Themen erfahren Sie dann, wie Sie die Arbeitsmappenleistung festhalten und analysieren. Zum Schluss wird erläutert, wie Sie den Zeitaufwand zum Hochladen auf einen Tableau-Server reduzieren.

**Weitere Informationen**: Umfassendere und verwandte Informationen über dieses Thema hinaus finden Sie unter:  
Whitepaper [Entwerfen von effizienten Arbeitsmappen](https://www.tableau.com/de-de/learn/whitepapers/designing-efficient-workbooks) auf tableau.com  
Kostenlose Videopräsentationen [Entwerfen effizienter Arbeitsmappen](https://youtu.be/Si_ieb51DSs) (1 Stunde) und [Best Practices für die Leistung](https://youtu.be/D2dzCp9CBy0) (50 Minuten),  
[Das Tableau Flussdiagramm zur Leistungsoptimierung](https://interworks.com/blog/rrouse/2018/05/16/the-Tableau-performance-optimization-flowchart/) , [Die Tableau-Leistungs-Checkliste](https://interworks.com/blog/bfair/2015/02/23/Tableau-performance-checklist/) und die [Tableau-Leistungs-Checkliste Blog-Serie](https://interworks.com/blog/series/the-tableau-performance-checklist) auf dem [InterWorks Blog](https://interworks.com/blog/).

## Allgemeine Tipps

Mit dieser allgemeinen Liste von Überlegungen lernen Sie, wie Sie Arbeitsmappen optimieren können. Sie stammt von der TL;DR-Seite im Whitepaper [Effiziente Arbeitsmappen entwerfen](https://www.tableau.com/de-de/learn/whitepapers/designing-efficient-workbooks) .

- Je sauberer Ihre Daten sind und desto besser der Struktur Ihrer Fragen entspricht, desto schneller werden die Arbeitsmappen ausgeführt und desto glücklicher wird Ihr Leben. Stellen Sie nur eine Verbindung mit denjenigen Daten her, die Sie für die Analyse benötigen.
- Extrakte sind eine schnelle und einfache Möglichkeit, die meisten Arbeitsmappen schneller auszuführen. Wenn Sie keine Echtzeitdaten benötigen und nicht über Milliarden Zeilen von Datenzeilen arbeiten, sollten Sie versuchen, diese zu testen.
- Die meisten langsamen Dashboards werden durch schlechte Entwürfe verursacht – insbesondere zu viele Diagramme auf einem einzigen Dashboard oder zu sehr viele Daten gleichzeitig. Halten Sie es einfach. Ermöglichen Sie es Ihren Benutzern, die Details schrittweise zu erfassen, anstatt alles anzuzeigen, und filtern Sie dann (geführte Analysen).
- Verwenden Sie keine Daten, die Sie nicht benötigen – sowohl in Bezug auf die Felder, auf die Sie verweisen als auch auf die Granularität der zurückgegebenen Datensätze . Verwenden Sie Filter, blenden Sie nicht verwendete Felder aus und fassen Sie sie zusammen.
- Stellen Sie beim Reduzieren der Daten sicher, dass Sie Filter effizient verwenden.
- Zeichenfolgen und Datumsangaben sind langsam, Zahlen und Boolesche Werte sind schnell.
- Es gibt keine Wunderwaffe gegen ineffiziente Arbeitsmappen. Beginnen Sie mit einem Blick auf den Performance-Recorder, um zu erfahren, wo die Zeit bleibt. Abfragen, die lange brauchen? Viele Abfragen? Langsame Berechnungen? Komplexes Rendering? Nutzen Sie diesen Einblick, um Ihre Bemühungen in die richtige Richtung zu lenken.
- Durch ein Upgrade auf die neueste Version kann die Leistung gesteigert werden, ohne dass etwas anderes erforderlich ist.
- Wenn es in der Datenquelle langsam zugeht, ist es in Tableau Desktop langsam. Wenn es in Tableau Desktop langsam ist, ist es in Tableau Server (fast immer) langsam.
- Die Leistungsoptimierung ist für den Kontext Ihrer Umgebung, Daten, Analyse und Arbeitsmappe äußerst individuell. Was in einer Situation funktioniert, funktioniert in einer anderen möglicherweise nicht - testen und iterieren Sie, um zu sehen, was in Ihrem speziellen Fall funktioniert.

## Andere Artikel in diesem Abschnitt