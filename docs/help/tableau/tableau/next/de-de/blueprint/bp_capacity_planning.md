---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f852b57492264461205f16854f6660d4ecc993c4ccc1181fe73d406aa80524ba
title: Kapazitätsplanung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/v0.0/blueprint/de-de/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0d0db61d6351d34398d58931b07499b4dfc1eae23e64bc017dfdb303d0a1530
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Zum Hauptinhalt springen](#main-content)

# Kapazitätsplanung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Für eine optimale Leistung von Tableau Server und eine ausreichenden Kapazität zur Verarbeitung einer erhöhten Auslastung müssen Sie die Erweiterung Ihres Systems bereits im Voraus planen. Durch Kapazitätsplanung können Sie Ihre Infrastruktur für die zunehmende Nutzung von Analytics und für eine rasche Anpassung im gesamten Unternehmen skalieren. Damit lässt sich für ausreichend Spielraum sorgen und der Gefahr eines Ressourcenkonflikts vorbeugen. Leistungsdaten, Zeitpläne für die Benutzereinführung und Belastungstestergebnisse bieten Anhaltspunkte für die Bestimmung des künftigen Servervolumens und die Entwicklung des Kapazitätsplans.

Folgende Faktoren können für die Kapazitätsplanung eine Rolle spielen:

- Ein neu bereitgestellter Satz von Datenquellen in Verbindung mit einem Dashboard, das für das gesamte Unternehmen interessant ist.
- Verbesserte Fertigkeiten und die Verankerung von Analytics im Alltag des Unternehmens.
- Neue, auf der Plattform veröffentlichte Features, die die gesamte Benutzerinteraktivität erhöhen können.
- Änderung der zugrunde liegenden Datenstrategie, die diese Dashboards unterstützt, etwa in Bezug auf Umfang und Komplexität der Daten, Datenbanktechnologie, Benutzersicherheit usw.

Zur Vervollständigung der folgenden Tabelle müssen Sie die Anzahl der Benutzer in der Registerkarte [Tableau-Benutzer](https://help.tableau.com/v0.0/blueprint/de-de/bp_users.htm) in [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_de-DE.xlsx) aggregieren.

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Jahr 1*</p></th><th><p>Jahr 2</p></th><th><p>Jahr 3</p></th></tr></thead><tbody><tr><td><p>Benutzer gesamt</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Knotenpunkte</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Kerne gesamt</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Hinweis: Je nach Anzahl der Benutzer und Einführungsrate können Sie halbjährliche, vierteljährliche oder monatliche Intervalle festlegen.