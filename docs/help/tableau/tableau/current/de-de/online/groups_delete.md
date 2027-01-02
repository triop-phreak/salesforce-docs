---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1f10f89f90ca3e7203b252a5b7562af02c2168f89613c41eac5e6577a29e01a
title: Löschen von Gruppen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/groups_delete.md
canonical_url: https://help.tableau.com/current/online/de-de/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17f60d2be64ccf187c23aa52b47e8d2ef88911b18a7551eaa132f55412e0a0a1
description: Delete groups on a Tableau site and understand the effects on users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen von Gruppen

Sie können jede beliebige Gruppe , mit Ausnahme der Gruppe Alle Benutzer. Wenn Sie eine Gruppe löschen, werden die Benutzer aus der Gruppe entfernt, allerdings nicht in der Site gelöscht.

1. Melden Sie sich in der Tableau Cloud als Site-Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Gruppen.
3. Wählen Sie auf der Seite "Gruppen" eine oder mehrere Gruppen aus, die Sie löschen möchten.
4. Wählen Sie Aktionen > Löschen aus.
    
    ![Auf der Gruppenseite sind zwei ausgewählte Gruppen zu sehen, und die Aktion „Gruppe löschen“ ist hervorgehoben.](/tableau/current/de-de/online/de-de/Img/groups6.png)

## Auswirkungen des Löschens von Gruppen

### Gruppen mit On-Demand-Zugriff

Ab Oktober 2023 können einige Sites die On-Demand-Zugriffsfunktion für Gruppen aktivieren. Wenn Sie eine oder mehrere Gruppen mit aktivierter On-Demand-Zugriffsfunktion löschen, können eingebettete Tableau-Inhalte, die für nicht in Ihrer Site bereitgestellte Benutzer zugreifbar waren, nicht mehr auf die Inhalte zugreifen.

### Gruppen in Gruppensätzen

Ab Juni 2024 (Tableau 2024.2) können Gruppen zu Gruppensätzen hinzugefügt werden. Wenn Inhaltsberechtigungen von einem Gruppensatz abhängig sind, werden Inhaltsfunktionen ausgewertet, wenn Benutzer zu allen Gruppen in dem Gruppensatz gehören. Wenn eine Gruppe gelöscht wird, die zu einem Gruppensatz gehört, kann sich dadurch der Benutzerzugriff auf Tableau-Inhalte ändern, wenn Inhaltsberechtigungen von dem Gruppensatz abhängig sind.