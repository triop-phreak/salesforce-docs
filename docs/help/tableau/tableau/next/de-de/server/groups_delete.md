---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57d909e645114f28c0d667f4f0f99fda619579a17565d617c1fce1ba3cfc953a
title: Löschen von Gruppen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 297626607448d8cf6557837108460da2a8cd73e434508c71b3d8a084e4596b95
description: Delete groups on a Tableau site and understand the effects on users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen von Gruppen

Sie können jede beliebige Gruppe vom Server löschen, mit Ausnahme der Gruppe Alle Benutzer. Wenn Sie eine Gruppe löschen, werden die Benutzer aus der Gruppe entfernt, allerdings nicht in dem Server gelöscht.

1. Melden Sie sich in der Tableau Server Site als ein Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Gruppen.
3. Wählen Sie auf der Seite "Gruppen" eine oder mehrere Gruppen aus, die Sie löschen möchten.
4. Wählen Sie Aktionen > Löschen aus.
    
    ![Auf der Gruppenseite sind zwei ausgewählte Gruppen zu sehen, und die Aktion „Gruppe löschen“ ist hervorgehoben.](/tableau/next/de-de/server/de-de/Img/groups6.png)

## Auswirkungen des Löschens von Gruppen

### Gruppen in Gruppensätzen

Ab Tableau Server 2024.2) können Gruppen zu Gruppensätzen hinzugefügt werden. Wenn Inhaltsberechtigungen von einem Gruppensatz abhängig sind, werden Inhaltsfunktionen ausgewertet, wenn Benutzer zu allen Gruppen in dem Gruppensatz gehören. Wenn eine Gruppe gelöscht wird, die zu einem Gruppensatz gehört, kann sich dadurch der Benutzerzugriff auf Tableau-Inhalte ändern, wenn Inhaltsberechtigungen von dem Gruppensatz abhängig sind.