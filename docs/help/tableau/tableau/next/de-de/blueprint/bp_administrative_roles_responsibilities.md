---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38d22b945830e17f0fb2fb6c417c7ad8e0e69ae851cdb6b02e599b83a5170902
title: Rollen und Verantwortlichkeiten für die Überwachung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/v0.0/blueprint/de-de/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a9abc4a1a3c42797579fa967bc1b6324b660e50cb6368096d98b4676b51b56a
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Zum Hauptinhalt springen](#main-content)

# Rollen und Verantwortlichkeiten für die Überwachung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Während der anfänglichen Planungsphase werden [Rollen und Verantwortlichkeiten in Tableau-Projektteams](https://help.tableau.com/v0.0/blueprint/de-de/bp_project_team_roles_responsibilities.htm) definiert und zugewiesen. Diese Rollen enthalten auch jeweils eine spezifische Überwachungszuständigkeit für die jeweiligen technischen Bereiche. Sie müssen dazu mindestens die Rolle „Tableau Server-Administrator“ oder „Tableau Cloud-Site-Administrator“ haben.

<table class="table--plain"><thead><tr><th><p>Tableau-Administratorrolle</p></th><th><p>Überwachungszuständigkeit</p></th></tr></thead><tbody><tr><td><p>Tableau Server-Administrator</p></td><td><p>Der Tableau Server-Administrator überwacht den gesamten Server-Zustand, inklusive Aspekte wie Muster der Server-Nutzung, Prozessstatus (aktiv/inaktiv/Failover), Jobstatus (erfolgreich/fehlerhaft), Festplattenspeicherplatz und veraltete Inhalte. <br></p></td></tr><tr><td><p>Tableau Cloud-Site-Administrator</p></td><td><p>Tableau Cloud-Site-Administratoren überwachen Lizenzbereitstellung, Nutzungsmuster, die Tableau Bridge-Aktivität, Jobstatus (erfolgreich/fehlerhaft), Festplattenspeicherplatz und veraltete Inhalte.</p></td></tr></tbody></table>

Je nach Größe des Unternehmens und Grad der Spezialisierung für eine bestimmte Rolle können Tableau-externe Überwachungszuständigkeiten zentral festgelegt oder auf verschiedene Teams aufgeteilt werden. In einem großen Unternehmen ist jede der im Folgenden aufgeführten organisatorischen Rollen meist genau einer Person zugeordnet, während in kleineren Firmen mehrere Personen eventuell auch mehrere dieser Rollen ausüben. Am wichtigsten ist aber nicht die Anzahl der Personen, sondern dass jede Rolle die Aufgabe wahrnimmt, ihren jeweiligen Bereich zu überwachen.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Rollenname</p></th><th><p>Überwachungszuständigkeit</p></th></tr></thead><tbody><tr><td><p>Systemadministrator</p></td><td><p>Der Systemadministrator überwacht die Tableau Server-Infrastruktur und die Ressourcennutzung (Prozessor, Arbeitsspeicher, Datenträger) oder die Verfügbarkeit und Aktivität des Tableau Bridge-Pools. <br></p></td></tr><tr><td><p>Datenbankadministrator</p></td><td><p>Der Datenbankadministrator überwacht die Datenbankinfrastruktur auf die Ressourcennutzung und bietet eine Unterstützung durch Modellierung, Strukturierung und Optimierung der Datenquellen, mit denen eine Verbindung zu Tableau hergestellt wird.<br></p></td></tr><tr><td><p>Sicherheits- und Compliance-Administrator</p></td><td><p>Der Sicherheits- und Compliance-Verantwortliche überwacht die Einhaltung der Richtlinien zur Unternehmens- und Datensicherheit sowie der externen Vorschriften etwa zu Konten/Kennwörtern und PII.</p></td></tr><tr><td><p>Netzwerkadministrator</p></td><td><p>Der Netzwerkadministrator überwacht die Netzwerkkommunikation und -verbindung mit SSL, VPN, Tableau Bridge und mobilen Netzwerken für den Zugriff auf Tableau.</p></td></tr><tr><td><p>Clientadministrator</p></td><td><p>Der Clientadministrator überwacht die Installation der Clientsoftware, inklusive Versionen, Datenbanktreiber, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile und Tableau Bridge.</p></td></tr><tr><td><p>Administrator für Mobilgeräte</p></td><td><p>Der Administrator für Mobilgeräte überwacht die Installation, die Nutzung und die Versionen der Tableau Mobile-App.</p></td></tr></tbody></table>

Unabhängig vom Umfang der Bereitstellung sind für die Leistung immer sowohl die Administratoren als auch die Benutzer zuständig. Dadurch sind die Überwachung und Ermittlung gleichermaßen wichtig für den allgemeinen Erfolg.

- Bei Tableau Server kann beispielsweise ein Systemadministrator für die Hardware und das Betriebssystem nur über die Überwachungsplattformen des Unternehmens zuständig sein, während die Tableau Server-Administratoren den Zustand von Tableau Server überwachen und wichtige Anwendungsmetriken nachverfolgen. Tableau Server-Site-Administratoren oder Projektleiter messen Inhaltsmetriken in deren jeweiligen Sites oder Projekten, welche die Systemleistung und -stabilität erheblich beeinträchtigen könnten. Solange die Zuständigkeit für die Ermittlung der Werte zu Inhalten und Beteiligung nicht bei den Site-Administratoren oder bei den Projektleitern liegt, sollten diese Metriken vom Tableau Server-Administrator überwacht und ermittelt werden.
- Bei Tableau Cloud überwacht der Tableau Cloud-Site-Administrator die Metriken auf Anwendungsebene. Site-Administratoren oder Projektleiter messen Inhaltsmetriken in deren jeweiligen Sites oder Projekten, indem sie „Erkenntnisse für Admins“ aktivieren und Zuständigkeiten delegieren. Solange die Zuständigkeit für die Ermittlung der Werte zu Inhalten und Beteiligung nicht bei den Projektleitern liegt, sollten diese Metriken vom Tableau Cloud-Site-Administrator überwacht und ermittelt werden.

Weitere Informationen zu Metriken für Inhalte und Beteiligung finden Sie unter [Ermitteln der Tableau-Benutzerbeteiligung und -akzeptanz](https://help.tableau.com/v0.0/blueprint/de-de/bp_measure_user_engagement.htm).