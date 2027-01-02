---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc94c406720fd9c4b23cd3fcd71477d45ddeb3c7477623f33935c1b7c2696b33
title: Verwenden von Tableau Cloud Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41a93454ac51398b3ccaf3c45ab7b9b8e4c635ba19df078c753f3d88caec57a5
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Tableau Cloud Manager

Tableau Cloud Manager (TCM) stellt Administratoren eine zentralisierte Verwaltungsoberfläche bereit, in der sie die Tableau Cloud-Sites ihres Unternehmens überblicken können. Mit TCM können Cloud-Administratoren Sites erstellen und bearbeiten, Benutzer verwalten und den Lizenzverbrauch über mehrere Sites hinweg überwachen – alles von einer einzigen Stelle aus. Alle in TCM vorgenommenen Änderungen werden auf der obersten Ebene oder dem Mandanten angewendet und dann auf allen zugehörigen Sites gemeinsam genutzt. Dadurch wird eine optimierte Verwaltung und Steuerung sichergestellt.

Informationen zu den REST API-Funktionen von Tableau Cloud Manager finden Sie unter [Tableau Cloud Manager-REST API](https://help.tableau.com/current/api/cloud-manager/de-de/index.html).

Cloud-Administratoren sind die einzigen Benutzer mit Zugriff auf Tableau Cloud Manager, eine Rolle, die innerhalb von TCM explizit zugewiesen wird. Während die meisten Cloud-Administratoren normalerweise auf einen einzigen TCM-Mandanten zugreifen, kann die Struktur Ihres Unternehmens den Zugriff auf mehrere Mandanten gestatten.

Nachdem wir nun die Funktionen von TCM besprochen haben, möchten wir uns die Punkte näher ansehen, die das Tool in Tableau Cloud verwaltet.

## Grundlegendes zur Mandanten- und Site-Verwaltung in Tableau Cloud

Bevor Sie sich in Tableau Cloud Manager (TCM) stürzen, ist es wichtig, dass Sie sich mit den Konzepten von „Mandant“ und „Site“ vertraut machen, um die Verwaltungsstruktur von Tableau Cloud zu verstehen.

**Mandant:** Ein Mandant in Tableau Cloud ist die oberste Verwaltungsebene, die die Tableau Cloud-Bereitstellung Ihres Unternehmens umfasst. Stellen Sie sich einen Mandanten als den Container vor, der alle Ihre Sites, Benutzer und Lizenzen enthält. Cloud-Administratoren agieren auf dieser Ebene über TCM, was eine zentrale Kontrolle über Tableau Cloud sicherstellt. Innerhalb dieser Struktur fungiert TCM als zentrale Stelle zum Konfigurieren von Änderungen für mehrere Sites, wie zum Beispiel zum Hinzufügen oder Löschen von Benutzern und zur Lizenzverwaltung.

**Site:** Eine Site hingegen befindet sich unter dem Mandanten und kann als Arbeitsbereich oder dedizierte Umgebung für ein bestimmtes Team, Abteilung oder Projekt betrachtet werden. Jede Site verfügt über eigene Inhalte, Benutzer und Berechtigungen, die von Site-Administratoren verwaltet werden. Site-Administratoren haben zwar die Kontrolle über ihre einzelnen Sites (einschließlich der Verwaltung von Arbeitsmappen, Datenquellen und Benutzerzugriffen), agieren jedoch innerhalb der Einschränkungen, die auf der Mandantenebene festgelegt sind. Sites bieten einen fokussierten Bereich für Zusammenarbeit und Analysen, ohne die Verwaltungsfunktionen des Mandanten offenzulegen.

![](/tableau/current/de-de/online/de-de/Img/tcm_tenant_sites.png)

Zusammengefasst gesagt: Der Mandant ist die Verwaltungsebene, die alle Sites enthält, und eine Site ist eine darin enthaltene Umgebung, in der Teams unabhängig arbeiten können. Diese Struktur ermöglicht eine zentrale Steuerung auf der Mandantenebene und eine flexible Verwaltung auf der Site-Ebene, sodass Unternehmen ihre Nutzung von Tableau Cloud effizient und sicher skalieren können.

## Andere Artikel in diesem Abschnitt