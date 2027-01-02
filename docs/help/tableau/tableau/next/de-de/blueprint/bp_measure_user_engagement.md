---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0aec4cb9d5e0ed8325103e275af1bf7450e43262d596c10a7e618dde785c0de2
title: Ermitteln der Tableau-Benutzerbeteiligung und -akzeptanz
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/v0.0/blueprint/de-de/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7467d4799a168fc163110a911ff5c41a388051ce4dcae2b40229fc8245ca11c
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[Zum Hauptinhalt springen](#main-content)

# Ermitteln der Tableau-Benutzerbeteiligung und -akzeptanz

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Da Tableau unternehmensweit für Benutzer aller Qualifikationsstufen bereitgestellt wird, müssen Administratoren dafür sorgen, dass die erstellten und genutzten Inhalte gefunden werden können sowie aktuelle und für die Zielgruppen relevante Daten enthalten. Um dies zu erreichen, sollten Administratoren die Benutzerbeteiligung und -akzeptanz messen.

Mit diesen Informationen kann sichergestellt werden, dass Ihre Bereitstellung dem Bedarf genügt und weiterentwickelt werden kann. Sie tragen vor allem zum Verständnis des Benutzerverhaltens bei: Wer erstellt und nutzt Inhalte in welcher Qualität, sind die veröffentlichten Dashboards und Datenquellen relevant und wie verteilt sich die Nutzung zwischen zertifizierten und Sandbox-Inhalten? Wenn bestimmte Inhalte nicht genutzt werden, können Sie auch dies damit feststellen und die entsprechenden Schritte zum Archivieren oder Löschen in die Wege leiten.

BEST-PRACTICE-EMPFEHLUNG:

Kombinieren Sie die Ermittlung der Daten zur Benutzerbeteiligung und -akzeptanz für Tableau mit [Tableau-Überwachung](https://help.tableau.com/v0.0/blueprint/de-de/bp_monitoring.htm), um neue Verhaltensweisen zu bewirken und den Prozess zur Umstellung auf ein mehr datengesteuertes Unternehmen zu beschleunigen. Dazu stellen Sie diese Erkenntnisse [Interne Tableau-Aktivitäten](https://help.tableau.com/v0.0/blueprint/de-de/bp_internal_tableau_activities.htm) wie Administrator-, Benutzer- und Champions-Gruppen-Meetings zur Verfügung.

Angenommen, Sie haben festgestellt, dass nur eine begrenzte Anzahl an veröffentlichten Datenquellen vorhanden ist, die zudem nicht zertifiziert sind. Sie können dann durch Hinzufügen einer Sitzung zu Ihrem nächsten Benutzergruppen-Meeting für die Ermittlung von Anwendungsfällen, das Festlegen einer Veröffentlichung nach Zielgruppengröße und das Zertifizieren von Datenquellen mithilfe der Best-Practices-Checkliste Ihres Unternehmens neue Möglichkeiten für die Kuratierung von Daten aktivieren.

Die Ermittlung des Verhältnisses zwischen Datenquellen- und Arbeitsmappeninhalten und Benutzern sowie von Systemleistung, Skalierbarkeit und Volumen ist eine zuverlässige Methode zur Bestimmung des Benutzerverhaltens und des künftigen Wachstums. Die Planung für neue Benutzer und Anwendungsfälle auf der Plattform erfordert eine offene Kommunikation zwischen Tableau Server-Administratoren und Tableau-Site-Administratoren und Projektleitern bzw. zwischen Tableau Cloud-Site-Administratoren und Projektleitern. Berücksichtigen Sie dabei Folgendes:

- Teams oder Gruppen von Benutzern verfügen über eine bekannte Sammlung von Datenquellen, die identifiziert und als veröffentlichte Datenquellen oder in Arbeitsmappen eingebettet vorbereitet werden können.
- Veröffentlichte sowie eingebettete Datenquellen liefern die Daten für Dashboards.
- Dashboards sind immer für eine bestimmte Zielgruppe oder für eine Gruppe von Benutzern gedacht.
- Speziell bei Tableau Server ist die Benutzerbeteiligung im Hinblick auf Entscheidungen zur Server-Skalierbarkeit und -Größe der zentrale Faktor, um Hardwareanforderungen zu definieren, die auf die Budgetplanung und die Anforderungen an die Beschaffung abgestimmt sind. Da Tableau Cloud eine gehostete Analytics-Lösung ist, wird die Skalierung von Tableau verwaltet.

![Ein Diagramm, das die Beziehung zwischen Datenquellen, Dashboards, Benutzerzugriff und Servergröße veranschaulicht.](/tableau/next/de-de/blueprint/de-de/Img/bp_measure_user_engagement_691x194.png)

## Andere Artikel in diesem Abschnitt