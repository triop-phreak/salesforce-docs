---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cac4ad14f901e8e164b5f7df6c23dffd5f10f8ca9473c3b0b223623639ae4ff
title: Löschen von Gruppen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9af5ff2c70c538317963cef17b1b3dbcaae1779eee4ec2fac84ee1886a6fd5ed
description: Delete groups on a Tableau site and understand the effects on users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen von Gruppen

Sie können jede beliebige Gruppe vom Server löschen, mit Ausnahme der Gruppe Alle Benutzer. Wenn Sie eine Gruppe löschen, werden die Benutzer aus der Gruppe entfernt, allerdings nicht in dem Server gelöscht.

1. Melden Sie sich in der Tableau Server Site als ein Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Gruppen.
3. Wählen Sie auf der Seite "Gruppen" eine oder mehrere Gruppen aus, die Sie löschen möchten.
4. Wählen Sie Aktionen > Löschen aus.
    
    ![Auf der Gruppenseite sind zwei ausgewählte Gruppen zu sehen, und die Aktion „Gruppe löschen“ ist hervorgehoben.](/tableau/current/de-de/server-linux/de-de/Img/groups6.png)

## Auswirkungen des Löschens von Gruppen

### Gruppen in Gruppensätzen

Ab Tableau Server 2024.2) können Gruppen zu Gruppensätzen hinzugefügt werden. Wenn Inhaltsberechtigungen von einem Gruppensatz abhängig sind, werden Inhaltsfunktionen ausgewertet, wenn Benutzer zu allen Gruppen in dem Gruppensatz gehören. Wenn eine Gruppe gelöscht wird, die zu einem Gruppensatz gehört, kann sich dadurch der Benutzerzugriff auf Tableau-Inhalte ändern, wenn Inhaltsberechtigungen von dem Gruppensatz abhängig sind.