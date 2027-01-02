---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a438142410c2fffbc0842e5a8b19257ad37f79f6a42477a0598c21714be437ff
title: Tableau-Überwachung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de25d88dc55d13d5c09d086a77d8638fb4563fe7625e67222116cb9fdfb2329f
description: Blueprint guidance on why monitoring is essential as Tableau becomes mission-critical for decisions.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Überwachung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Je mehr Benutzer in Ihrem Unternehmen in Analytics eingearbeitet werden und diese nutzen, desto mehr wird Tableau zu einem erfolgsrelevanten Faktor für datengesteuerte Entscheidungen. Ohne Überwachung und ohne entsprechende Pflege einer einmal eingerichteten Bereitstellung kann es schnell zu unzureichenden Ressourcen kommen, mit denen sich die Arbeitslast hochaktiver Benutzer nicht mehr bewältigen lässt. Für den Betrieb und die Unterstützung einer Bereitstellung in großem Umfang sowie für die Erfüllung der Erwartungen Ihrer Benutzer-Community ist eine fortlaufende proaktive Überwachung unabdingbar.

Da Tableau in die Unternehmensarchitektur inklusive Hardware, Netzwerk, Datenbanken und Anwendungen eingebunden wird, ist das Verständnis des Zusammenwirkens dieser Komponenten eine zentrale Voraussetzung für die regelmäßige Überwachung von der Leistung bis zur Fehlerbehebung. Die Überwachungsfunktion ist auf diese Systeme und deren Einbindung in Tableau Server oder Tableau Cloud ausgerichtet. Dies ist in erster Linie eine technische Aufgabe, die von der IT-Abteilung ausgeführt wird. Tableau Server-Administratoren oder Tableau Cloud-Site-Administratoren stellen gemeinsam sicher, dass die Plattform die steigenden Geschäftsanforderungen erfüllt.

BEST-PRACTICE-EMPFEHLUNG:

Kombinieren Sie Überwachungsdaten mit den Daten der [Ermitteln der Tableau-Benutzerbeteiligung und -akzeptanz](https://help.tableau.com/current/blueprint/de-de/bp_measure_user_engagement.htm), um neue Verhaltensweisen zu bewirken und den Prozess zur Umstellung auf ein mehr datengesteuertes Unternehmen zu beschleunigen. Dazu stellen Sie diese Erkenntnisse [Interne Tableau-Aktivitäten](https://help.tableau.com/current/blueprint/de-de/bp_internal_tableau_activities.htm) wie Administrator-, Benutzer- und Champions-Gruppen-Meetings zur Verfügung.

Wenn beispielsweise eine Vielzahl an Datenquellen mit geplanten Aktualisierungen und Arbeitsmappen vorhanden ist, auf die seit 180 Tagen nicht zugegriffen wurde, können Sie der Content-Management-Richtlinie eine Sitzung zum Archivieren und Löschen veralteter Inhalte hinzufügen.

Bei Tableau Server können Sie mit einer Kombination aus Überwachung der Hardwarenutzung, Daten aus dem Tableau Server-Repository und Verwendung von externen Tools den Status von Tableau Server und die Nutzung von Analytics nachvollziehen. Das als Bestandteil von [Tableau Advanced Management](https://help.tableau.com/current/server/de-de/itm_intro.htm) lizenzierte [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) ist eine agentbasierte Überwachungsanwendung. Es bietet erweiterte Erkenntnisse bezüglich des Zustands und der Leistung eines Tableau Server-Clusters. Dafür parst und analysiert es die bei der allgemeinen Server-Nutzung generierten Protokolle und kombiniert dies mit der Überwachung der physischen Systemnutzung (CPU-Auslastung, RAM, Festplatten-E/A usw.). Darüber hinaus haben Sie die Möglichkeit, für die Überwachung Standard-Überwachungsplattformen für Unternehmen wie Splunk, New Relic oder andere agentbasierte Dienstprogramme zu nutzen. Mit den von Tableau und diesen Lösungen erfassten Daten können Sie die Aktivitäten in Tableau Server mithilfe von Tableau Desktop analysieren.

Dabei müssen die Dinge, die funktionieren, ebenso überwacht werden wie die Dinge, die nicht funktionieren. Mit der viralen Übernahme von Tableau in Ihrem Unternehmen müssen Sie auf eine steigende Auslastung vorbereitet sein und bereits proaktiv skalieren, um Ressourcenengpässe zu vermeiden. Auf der anderen Seite können bei einer für die anfängliche Bereitstellung durchaus ausreichenden Hardwarekonfiguration Dinge wie eine nicht überwachte Nutzung, ineffiziente Arbeitsmappen, suboptimale Designs von Datenextrakten oder zu Spitzenzeiten terminierte Aktualisierungen enorme Auswirkungen auf die Serverleistung und auf das Benutzererlebnis haben und die Leistung durch kumulierte Effekte voneinander unabhängiger Vorfälle mindern.

Für die Überwachung und den Betrieb von Tableau Server müssen Systemadministratoren und Tableau Server-Administratoren die folgenden Aufgaben ausführen:

- Einrichtung von Tools zur Überwachung der Hardwarenutzung und zur Gewährleistung von ausreichend Spielraum für künftiges Wachstum und zeitweilige Auslastungsspitzen
- Konfiguration von integrierten Benachrichtigungen und Vorfällen, die bei bestimmten Ereignissen und beim Erreichen von Schwellenwerten gemeldet werden sollen
- Verwendung von Standardverwaltungsansichten zur Ermittlung von erfolgreich/fehlerhaft ausgeführten Hintergrundaufgaben und von Jobs in der Warteschlange, langsam ausgeführten Arbeitsmappen, Festplattennutzung und Lizenzzuordnungen
- Erstellung benutzerdefinierter Verwaltungsansichten aus Repository-Daten für tiefer gehende Analysen Ihrer Bereitstellung sowie Festlegung von benutzerdefinierten Benachrichtigungen in Bezug auf Ihre Unternehmensrichtlinien und -ziele.
- Behebung von Problemen mithilfe von Tableau Server-Protokollen

Da es sich bei Tableau Cloud um eine SaaS-Analytics-Plattform handelt, werden die Infrastruktur und der Betrieb von Tableau überwacht. Für Tableau Cloud-Bereitstellungen müssen darüber hinaus folgende Überwachungsaufgaben ausgeführt werden:

- Abonnieren Sie Aktualisierungen für [Salesforce Trust](https://status.salesforce.com/products/tableau), um E-Mail- oder SMS-Benachrichtigungen zu erhalten, wenn Tableau einen Vorfall erstellt, aktualisiert oder behebt. Sie können auf der [](https://trust.tableau.com/)[Salesforce Trust](https://status.salesforce.com/products/tableau)\-Seite jederzeit den Systemstatus einsehen.
- Überwachung anderer Features und Systeme, die in Tableau Cloud eingebunden sind, wie Authentifizierung, Datenbanken und Netzwerkverbindung.
- Verwendung von Standardverwaltungsansichten zur Ermittlung von erfolgreich/fehlerhaft ausgeführten Hintergrundaufgaben und von Jobs in der Warteschlange, langsam ausgeführten Arbeitsmappen, Festplattennutzung und Lizenzzuordnungen
- Erstellung benutzerdefinierter Verwaltungsansichten im Feature „Erkenntnisse für Admins“ von Tableau Cloud für tiefer gehende Analysen in Ihrer Bereitstellung sowie Festlegung von benutzerdefinierten Benachrichtigungen in Bezug auf Ihre Unternehmensrichtlinien und -ziele.

## Andere Artikel in diesem Abschnitt