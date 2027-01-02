---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c5c674a033cc7183ad9ac90e0842594c686541b6c30c6b04b89d097c0b04dee
title: Hinzufügen restlicher Benutzer zu Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36dd7d013959a8423e7290f08b25a85ae4b7630ee491a43a2f5c985c71bb4e73
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen restlicher Benutzer zu Tableau Cloud

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Nachdem Sie alle Inhalte migriert und Ihre Projekte, Gruppen und Berechtigungen eingerichtet haben, können Sie nun die restlichen (oder alle) Benutzer hinzufügen.

In diesem Thema wird beschrieben, wie Benutzer innerhalb einer Site hinzugefügt werden. Um Benutzer über mehrere Sites hinweg hinzuzufügen oder zu entfernen und ihre Site-Rollen zu ändern, können Cloud-Administratoren Tableau Cloud Manager verwenden. Weitere Informationen finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).

## Hinzufügen von Benutzern

Sobald Sie Benutzer hinzufügen, können diese auf Inhalte zugreifen. Bevor Sie Benutzer hinzufügen, müssen Sie unbedingt die unter [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm) aufgeführten Verfahren durchgeführt haben.

Wir empfehlen außerdem, dass Sie sich über Site-spezifische Benutzerrollen informieren, bevor Sie zu Tableau Cloud migrieren. Siehe dazu [Festlegen von Site-spezifischen Rollen eines Benutzers](https://help.tableau.com/current/online/de-de/users_site_roles.htm)

Sie können Benutzer manuell hinzufügen, wie unten gezeigt. Wenn Sie viele Benutzer haben und diese per Batch-Import mit einer CSV-Datei importieren möchten, finden Sie weitere Informationen unter [Importieren von Benutzern](https://help.tableau.com/current/online/de-de/users_import.htm).

### Manuelles Hinzufügen von Benutzern

1. Wenn Sie auf der Tableau Server\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Klicken Sie auf der Seite Benutzer auf Benutzer hinzufügen und dann auf Benutzer per Benutzername hinzufügen.
    
    ![](/tableau/current/de-de/guides/migration/de-de/Img/users_add_online.png)
3. Wählen Sie die Authentifizierungsmethode aus, mit der importierte Benutzer sich bei Tableau Cloud anmelden sollen. Wenn auf der Site keine Authentifizierung konfiguriert ist, wird importierten Benutzern Tableau mit der MFA-Authentifizierungsmethode zugewiesen.
    
    **Hinweis:** Sie können jederzeit zur Seite Benutzer wechseln, um den Authentifizierungstyp der Benutzer zu ändern, nachdem Sie ihn hinzugefügt haben.
4. Geben Sie im Textfeld **Benutzernamen eingeben** die Benutzernamen der Benutzer ein (im E-Mail-Adressformat). Wenn Sie mehr als einen Benutzer hinzufügen, trennen Sie jeden Benutzernamen mit einem Semikolon.
    
    Beispiel: _tdavis@example.com, jjohnson@example.com, hwilson@example.com_
5. Wählen Sie in der Dropdown-Liste eine Site-spezifische Rolle aus, um diese allen Benutzern zuzuweisen, die Sie hinzufügen möchten.
    
    Informationen zu Site-spezifischen Rollendefinitionen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/online/de-de/users_site_roles.htm).
6. Klicken Sie auf Benutzer hinzufügen.

Wenn der Benutzername eines neuen Benutzers bereits mit einem Konto bei tableau.com verknüpft ist, wird der Benutzer aufgefordert, sich mit der bestehenden E-Mail-Adresse und dem bestehenden Kennwort für dieses Konto anzumelden.

Wenn der Benutzername eines neuen Benutzers noch nicht mit einem Konto bei tableau.com verknüpft ist, wird der Benutzer aufgefordert, seinen Vor- und Nachnamen sowie ein Kennwort anzugeben.

Bevor der Benutzer diese Werte angibt, wird für seinen Eintrag in der Benutzerliste in Tableau Server seine E-Mail-Adresse mit einem vorangestellten Punkt angezeigt. Beispiel:

`.snguyen@example.com`

Nachdem sich der Benutzer angemeldet hat, wird der Eintrag auf den vollständigen Namen aktualisiert. Beispiel:

`Susan Nguyen`

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. **Sie sind hier**: Benutzer zu Tableau Cloud hinzufügen
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm)