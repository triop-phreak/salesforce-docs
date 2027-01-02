---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fabcbe2a5b6680c1d07193c38b28ff3338c909bd060a8896fadfe89b962ab3f6
title: Hinzufügen von Benutzern zu einer Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/de-de/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c22e9b15b061854dbf20461898d72a594ad4d71e30ae417d8d1ab22964fac38
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Benutzern zu einer Site

Jede Person, die zum Durchsuchen, Veröffentlichen oder Bearbeiten von Inhalten oder Verwalten der Site auf Tableau Cloud zugreifen muss, muss als ein Benutzer hinzugefügt werden. Administratoren haben folgende Möglichkeiten, Benutzer hinzuzufügen:

- Geben Sie die Benutzernamen (E-Mail-Adressen) der Benutzer einzeln ein.
- [Importieren von Benutzern](https://help.tableau.com/current/online/de-de/users_import.htm) aus einer CSV-Datei, die Sie gemäß den [Richtlinien für CSV-Importdatei](https://help.tableau.com/current/online/de-de/csvguidelines.htm) erstellt haben.

Dieses Thema richtet sich an Site-Administratoren und erläutert, wie Benutzer auf Site-Ebene hinzugefügt werden. Informationen für Cloud-Administratoren, die Benutzer zu Tableau Cloud Manager hinzufügen, finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).

### Hinzufügen von Benutzern

1. Wenn Sie auf der Tableau Cloud\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Klicken Sie auf der Seite Benutzer auf Benutzer hinzufügen und dann auf Benutzer per Benutzername hinzufügen.
    
    ![](/tableau/current/de-de/online/de-de/Img/users_add_online.png)
3. Wählen Sie die Authentifizierungsmethode aus, mit der importierte Benutzer sich bei Tableau Cloud anmelden sollen. Wenn auf der Site keine Authentifizierung konfiguriert ist, wird importierten Benutzern Tableau mit der MFA-Authentifizierungsmethode zugewiesen.
    
    **Hinweis:** Sie können jederzeit zur Seite Benutzer wechseln, um den Authentifizierungstyp der Benutzer zu ändern, nachdem Sie ihn hinzugefügt haben.
4. Geben Sie im Textfeld **Benutzernamen eingeben** die Benutzernamen der Benutzer ein (im E-Mail-Adressformat). Wenn Sie mehr als einen Benutzer hinzufügen, trennen Sie jeden Benutzernamen mit einem Semikolon.
    
    Beispiel: _tdavis@example.com, jjohnson@example.com, hwilson@example.com_
5. Wählen Sie in der Dropdown-Liste eine Site-spezifische Rolle aus, um diese allen Benutzern zuzuweisen, die Sie hinzufügen möchten.
    
    Informationen zu Site-spezifischen Rollendefinitionen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/online/de-de/users_site_roles.htm).
6. Klicken Sie auf Benutzer hinzufügen.

Wenn der Benutzername eines neuen Benutzers bereits mit einem Konto bei tableau.com verknüpft ist, wird der Benutzer aufgefordert, sich mit der bestehenden E-Mail-Adresse und dem bestehenden Kennwort für dieses Konto anzumelden.

Wenn der Benutzername eines neuen Benutzers noch nicht mit einem Konto bei tableau.com verknüpft ist, wird der Benutzer aufgefordert, seinen Vor- und Nachnamen sowie ein Kennwort anzugeben.

Bevor der Benutzer diese Werte angibt, wird für seinen Eintrag in der Benutzerliste in Tableau Cloud seine E-Mail-Adresse mit einem vorangestellten Punkt angezeigt. Beispiel:

`.snguyen@example.com`

Nachdem sich der Benutzer angemeldet hat, wird der Eintrag auf den vollständigen Namen aktualisiert. Beispiel:

`Susan Nguyen`