---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2524c24c5ef8258a20884171ec480dca4a2807f7a21c57cef80ecfbbda74f9e
title: Rollen und Verantwortlichkeiten für die Ermittlung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/v0.0/blueprint/de-de/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b10372e603c509265ca4c563220267c8fc82b287ed08309bfd786394b3f1c254
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Zum Hauptinhalt springen](#main-content)

# Rollen und Verantwortlichkeiten für die Ermittlung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Während der anfänglichen Planungsphase werden [Rollen und Verantwortlichkeiten in Tableau-Projektteams](https://help.tableau.com/v0.0/blueprint/de-de/bp_project_team_roles_responsibilities.htm) definiert und zugewiesen. Je nach Größe des Unternehmens und Umfang der Bereitstellung kann die Zuständigkeit für Überwachung und Ermittlung der Kennzahlen zwischen verschiedenen Teams aufgeteilt sein.

Sie müssen dazu mindestens die Rolle „Tableau Server-Administrator“ oder „Tableau Cloud-Site-Administrator“ haben. Wenn Ihr Unternehmen die ersten Schritte mit Tableau unternimmt oder die Bereitstellung keinen großen Umfang hat, können die Überwachungs- und Ermittlungsaufgaben von einer einzigen Person wahrgenommen werden. Dazu gehören auch die täglichen Aufgaben der Inhaltsorganisation, die Vergabe von Berechtigungen sowie die Benutzer- und Gruppenverwaltung. Bei größeren Bereitstellungen steht bei diesen Aufgaben in der Regel die technische Plattform sowie die Überwachung der Tableau Server- oder Tableau Cloud-Anwendung im Vordergrund. Weitere Informationen finden Sie unter [Rollen und Verantwortlichkeiten für die Überwachung](https://help.tableau.com/v0.0/blueprint/de-de/bp_administrative_roles_responsibilities.htm).

Wenn Sie Tableau breiter skalieren, müssen Sie die Zuständigkeit für die Ermittlung der Inhaltsnutzung, der Benutzerbeteiligung, der erweiterten Nutzung durch Mitarbeiter mit einem größeren Verständnis der Geschäftsziele, der kritischen Metriken und des erwarteten Datenverkehrs bzw. Verhaltens für die jeweiligen Bereiche delegieren. Die Rollen des Tableau-Site-Administrators und des Projektleiters beinhalten bereichsbezogene administrative Zuständigkeiten. Site-Administratoren sind für die Site-Ebene von Tableau Server oder Tableau Cloud verantwortlich, während Projektleiter für Projekte zuständig sind.

<table class="table--plain"><thead><tr><th><p>Tableau-Rolle</p></th><th><p>Zuständigkeit für die Ermittlung</p></th></tr></thead><tbody><tr><td><p>Tableau Site-Administrator</p></td><td><p>Wenn Sites für die Isolierung einer Untergruppe von Benutzern, Gruppen und Inhalten in Tableau Server erforderlich sind, verwenden Tableau Server-Site-Administratoren Standard- und benutzerdefinierte Verwaltungsansichten auf Site-Ebene, um den Inhalts- und Datenquellenverkehr, Leistung und Größe von Inhalten, Jobstatus, die direkte und indirekte Benutzerbeteiligung sowie andere Werte wie die Anmeldehäufigkeit und die Tage seit der letzten Anmeldung zu messen.</p><p>Bei Tableau Cloud ist der Site-Administrator die Administratorrolle mit der höchsten Berechtigungsstufe. Tableau Cloud-Site-Administratoren nutzen Standardverwaltungsansichten auf Site-Ebene sowie „Erkenntnisse für Admins“ von Tableau Cloud, um Inhalts- und Datenquellenverkehr, Leistung und Größe von Inhalten, Jobstatus, die direkte und indirekte Benutzerbeteiligung sowie andere Werte wie die Anmeldehäufigkeit und die Tage seit der letzten Anmeldung zu messen.</p></td></tr><tr><td>Projektleiter</td><td>Die Einstellung für den Projektleiter bietet eine Möglichkeit, um mehreren Benutzern Zugriff auf ein Projekt, auf dessen untergeordnete Projekte sowie auf alle Arbeitsmappen und Datenquellen in diesen Projekten zu gewähren. Ein Projektleiter muss nicht gleichzeitig Projektinhaber oder Projektadministrator sein. Projektleiter nutzen in Tableau Server Insights oder Tableau Cloud Insights erstellte Inhalte, um die Inhaltsnutzung und die Benutzerbeteiligung für ihre jeweiligen Projekte nachzumessen.</td></tr></tbody></table>