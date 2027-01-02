---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15887d1be457bb434dc2c96eb4113d8eaf25d5511b2d33ab61e015e912236b9a
title: Hinzufügen von Benutzern zu einer Gruppe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/users_add_group.md
canonical_url: https://help.tableau.com/current/server/de-de/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cb51003b0a3c9ac3f3b44b66dc7a66673f9fb8756d08f1179fec349eafba086
description: Add users to a group on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Benutzern zu einer Gruppe

Sie können die Tableau Server\-Benutzer in Gruppen unterteilen und sich so bei einer größeren Anzahl von Benutzern die Verwaltung erleichtern. Sie können Gruppen entweder auf dem Server erstellen oder Gruppen aus Active Directory importieren.

Wenn Sie Benutzer mit einem [Externer Identitätsspeicher](https://help.tableau.com/current/server/de-de/plan_identity_store.htm#external) wie Active Directory verwalten, fügen Sie Benutzer über den externen Identitätsspeicher zu einer Gruppe hinzu. Sobald Benutzer einer Gruppe im externen Identitätsspeicher hinzugefügt wurden, kann Tableau Server diese Benutzer aktualisieren, indem die Benutzergruppe im externen Identitätsspeicher mit der Benutzergruppe auf Tableau Server synchronisiert wird.

Um beispielsweise die Active Directory-Gruppenmitgliedschaft auf dem neuesten Stand zu halten, empfehlen wir Folgendes:

- Site-Administratoren können bei Bedarf ausgewählte Gruppen in einer Site synchronisieren. Weitere Informationen finden Sie unter [Synchronisieren von Active Directory-Gruppen in einer Site](https://help.tableau.com/current/server/de-de/groups_create_adsync.htm).
- Server-Administratoren können alle Active Directory-Gruppen auf dem Server nach Plan oder bei Bedarf synchronisieren. Weitere Informationen finden Sie unter [Synchronisieren aller Active Directory-Gruppen auf dem Server](https://help.tableau.com/current/server/de-de/groups_globalsync.htm).

**Hinweise:**

- In Bezug auf die Benutzer- und Gruppensynchronisierung ist eine mit LDAP-Identitätsspeicher konfigurierte Instanz von Tableau Server gleichwertig mit Active Directory. Die Active Directory-Synchronisierungsfunktionen arbeiten in Tableau Server bei ordnungsgemäß konfigurierten LDAP-Verzeichnislösungen nahtlos. Wenn Identitätspools konfiguriert sind, können Sie einem Identitätspool keine Gruppen hinzufügen.
- Das Hinzufügen von Gruppen zu einem [Identitätspool](https://help.tableau.com/current/server/de-de/identity_pools.htm) wird nicht unterstützt. Einem Identitätspool können nur einzelne Benutzer hinzugefügt werden.

Wenn Sie Benutzer mit einem [Lokaler Identitätsspeicher](https://help.tableau.com/current/server/de-de/plan_identity_store.htm#local) verwalten, verwenden Sie die unten beschriebenen Verfahren, um Benutzer zu einer Gruppe hinzuzufügen.

Benutzer können nur einer bereits vorhandenen Gruppe zugewiesen werden.

## Hinzufügen von Benutzern zu einer Gruppe (Seite Benutzer)

1. Klicken Sie in einer Website auf **Benutzer**.
2. Wählen Sie die Benutzer aus, die Sie einer Gruppe hinzufügen möchten, und klicken Sie dann auf **Aktionen** > Gruppenmitgliedschaft.
    
    ![Eine Benutzerliste mit Anzeigenamen, von denen zwei als Teil einer Gruppenaktion ausgewählt sind.](/tableau/current/de-de/server/de-de/Img/users7.png)
3. Wählen Sie im Dialogfeld "Gruppenmitgliedschaft" die Gruppen aus und klicken Sie dann auf **Speichern**.

## Hinzufügen von Benutzern zu einer Gruppe (Seite Gruppe)

1. Klicken Sie in einer Site auf **Gruppen** und dann auf den Namen der Gruppe.
    
    ![Eine Liste von Gruppen mit Kontrollkästchen zur Auswahl.](/tableau/current/de-de/server/de-de/Img/groups_addusers_group.png)
2. Klicken Sie auf der Seite der Gruppe auf **Benutzer hinzufügen**.
    
    ![Gruppenseite mit der Schaltfläche „Benutzer hinzufügen“.](/tableau/current/de-de/server/de-de/Img/groups_addusers.png)
3. Wählen Sie im Dialogfeld "Benutzer hinzufügen" die hinzuzufügenden Benutzer aus und klicken Sie dann auf **Benutzer hinzufügen**.