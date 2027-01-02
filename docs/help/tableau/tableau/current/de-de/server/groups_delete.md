---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34e11367f067ea22552d0e6a3b6de64a5d44369288c6eca3990297a30b09371f
title: Löschen von Gruppen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/de-de/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8520b7dcb159e524c08561888b7267e3fc422f61b4cde5a223bcd85e8bc60d51
description: Delete groups on a Tableau site and understand the effects on users.
---
[Zum Hauptinhalt springen](#main-content)

# Löschen von Gruppen

Sie können jede beliebige Gruppe vom Server löschen, mit Ausnahme der Gruppe Alle Benutzer. Wenn Sie eine Gruppe löschen, werden die Benutzer aus der Gruppe entfernt, allerdings nicht in dem Server gelöscht.

1. Melden Sie sich in der Tableau Server Site als ein Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Gruppen.
3. Wählen Sie auf der Seite "Gruppen" eine oder mehrere Gruppen aus, die Sie löschen möchten.
4. Wählen Sie Aktionen > Löschen aus.
    
    ![Auf der Gruppenseite sind zwei ausgewählte Gruppen zu sehen, und die Aktion „Gruppe löschen“ ist hervorgehoben.](/tableau/current/de-de/server/de-de/Img/groups6.png)

## Auswirkungen des Löschens von Gruppen

### Gruppen in Gruppensätzen

Ab Tableau Server 2024.2) können Gruppen zu Gruppensätzen hinzugefügt werden. Wenn Inhaltsberechtigungen von einem Gruppensatz abhängig sind, werden Inhaltsfunktionen ausgewertet, wenn Benutzer zu allen Gruppen in dem Gruppensatz gehören. Wenn eine Gruppe gelöscht wird, die zu einem Gruppensatz gehört, kann sich dadurch der Benutzerzugriff auf Tableau-Inhalte ändern, wenn Inhaltsberechtigungen von dem Gruppensatz abhängig sind.