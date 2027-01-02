---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65e8a630f71e534484501cf3841797400e96c1f7930a06a355a788238242ce73
title: Hinzufügen von Benutzern zu einer Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 471893f7f30d7b3eb0ad9cd85c295950a7e47c1b5528195bda990f011876bf7b
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Benutzern zu einer Site

Jede Person, die zum Durchsuchen, Veröffentlichen oder Bearbeiten von Inhalten oder Verwalten der Site auf Tableau Server zugreifen muss, muss als ein Benutzer hinzugefügt werden. Administratoren haben folgende Möglichkeiten, Benutzer hinzuzufügen:

- Hinzufügen eines lokalen Benutzerkontos oder eines Benutzerkontos aus Active Directory, wie später in diesem Thema beschrieben.
    
    Sie können Benutzer auch durch das Importieren einer Active Directory-Gruppe hinzufügen. Details finden Sie unter [Erstellen von Gruppen über Active Directory](https://help.tableau.com/current/server-linux/de-de/groups_create_ad.htm).
    
    Bei Tableau Server unter Linux wird die gesamte externe Verzeichniskonfiguration über einen LDAP-Identitätsspeicher konfiguriert und verwaltet. In Bezug auf die Benutzer- und Gruppensynchronisierung ist eine mit LDAP-Identitätsspeicher konfigurierte Instanz von Tableau Server gleichwertig mit Active Directory. Die Active Directory-Synchronisierungsfunktionen arbeiten in Tableau Server bei ordnungsgemäß konfigurierten LDAP-Verzeichnislösungen nahtlos.
- [Importieren von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_import.htm) aus einer CSV-Datei, die Sie gemäß den [Richtlinien für CSV-Importdatei](https://help.tableau.com/current/server-linux/de-de/csvguidelines.htm) erstellt haben.

## Site-Administratorzugriff auf die Benutzerverwaltung

Standardmäßig können Site-Administratoren Benutzer auf einer Site hinzufügen und entfernen. Diese Berechtigung können Serveradministratoren auf der Seite "Einstellungen" der Site entziehen. In diesem Fall obliegt die Verwaltung der Site-Benutzer den Serveradministratoren.

> [!TIP]
> 
> **Tipp**: Administratorprofile gewähren Nicht-Administratoren bestimmte Funktionen zur Benutzer- und Gruppenverwaltung, ohne ihren Zugriff auf Inhalte zu erweitern.

Ein Site-Administrator kann ein vorhandenes lokales Benutzerkonto nur bearbeiten, wenn der Administrator Zugriff auf alle Sites hat, denen der Benutzer angehört. Wenn Benutzer1 beispielsweise Mitglied der Sites A und B ist, kann ein Administrator für ausschließlich Site B den vollständigen Namen von Benutzer1 nicht ändern und das Kennwort nicht zurücksetzen.

**Hinweis:** Wenn bei Verwendung von lokaler Authentifizierung ein Site-Administrator in der Lage ist, Benutzer hinzuzufügen und zu entfernen, kann er feststellen, ob ein Benutzername als Benutzer auf einer beliebigen Site von Tableau Server konfiguriert ist.

## Hinzufügen lokaler Benutzer zu einer Site

1. Melden Sie sich als Administrator bei Tableau Server an und wählen Sie, sofern zutreffend, die Site aus.
2. Wählen Sie Benutzeraus. Klicken Sie auf der Seite „Benutzer“ auf Benutzer hinzufügen und dann auf Neuer Benutzer.
    
    ![Ein Dialogfeld mit Optionen zum Hinzufügen neuer Benutzer oder zum Importieren von Benutzern aus einer CSV-Datei.](/tableau/current/de-de/server-linux/de-de/Img/users1_local.png)
3. Geben Sie einen Benutzernamen ein. Bei der lokalen Authentifizierung lassen sich Benutzernamenskonflikte am besten durch die Verwendung einer E-Mail-Adresse für den Benutzernamen vermeiden (z. B. _lrodriguez@example.com_ statt _lrodriguez_).
    
    ![Ein Formular zur Erstellung eines neuen Benutzerkontos.](/tableau/current/de-de/server-linux/de-de/Img/users2_local.png)
    
    Bei Benutzernamen wird die Groß-/Kleinschreibung nicht beachtet. Zu den in Benutzernamen unzulässigen Zeichen gehören das Semikolon (;) und der Doppelpunkt (:).
    
    Geben Sie zudem in den folgenden Feldern Informationen ein:
    
    - Anzeigename: Geben Sie einen Anzeigenamen für den Benutzer ein (z. B. _Laura Rodriguez_).
    - Kennwort: Geben Sie ein Kennwort für den Benutzer ein.
    - Kennwort bestätigen: Geben Sie das Kennwort noch einmal ein.
    - E-Mail: Optionale Einstellung, kann später in den Benutzerprofileinstellungen hinzugefügt werden.
4. Wählen Sie eine Site-Rolle aus.
    
    Informationen zu Site-spezifischen Rollendefinitionen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).
5. Klicken Sie auf Benutzer erstellen.

## Hinzufügen von Active Directory-Benutzern zu einer Site

Bevor Sie Benutzer zu einer Site hinzufügen, lesen Sie sich die Informationen unter [Benutzerverwaltung in Bereitstellungen mit externen Identitätsspeichern](https://help.tableau.com/current/server-linux/de-de/users_manage_ad.htm) durch, um zu erfahren, welchen Einfluss mehrere Domänen, die Domänenbenennung, NetBIOS und das Format von Active Directory-Benutzernamen auf die Benutzerverwaltung in Tableau haben.

1. Klicken Sie auf einer Site auf Benutzer > Benutzer hinzufügen > Active Directory-Benutzer.
    
    ![Ein Dialogfeld zum Auswählen, wie Benutzer zur Site hinzugefügt werden.](/tableau/current/de-de/server-linux/de-de/Img/users_site_add_AD.png)
2. Geben Sie mindestens einen Benutzernamen (getrennt durch Semikolons) ein.
    
    Zum Beispiel: _tdavis; jjohnson; hwilson_
    
    Wenn Sie einen Benutzer hinzufügen, der derselben Active Directory-Domäne wie der Server angehört, dann können Sie den Benutzernamen ohne die Domäne eingeben. Dann wird die Domäne des Servers angenommen.
    
    **Hinweis**: Geben Sie in diesem Feld nicht den vollständigen Namen des Benutzers ein, da dies beim Import Fehler verursachen kann.
3. Wählen Sie eine Site-Rolle aus.
    
    Informationen zu Site-spezifischen Rollendefinitionen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).
4. Klicken Sie auf Benutzer importieren.

## Entfernen lokaler Benutzer

1. Melden Sie sich bei Tableau Server als Administrator an, wählen Sie die Site aus und öffnen Sie die Seite Benutzer.
2. Aktivieren Sie die Kontrollkästchen neben den Namen der zu entfernenden Benutzer und wählen Sie im Menü Aktionen die Option Entfernen aus.
    
    Wenn ein Benutzer nur Mitglied dieser einen Site ist und er keine Inhalte besitzt, wird der Benutzer vom Server entfernt.
    
    Wenn ein Benutzer auch Mitglied anderer Sites dieses Servers ist, bleibt sein Status auf diesen Sites unverändert.

## Verwandte Informationen

- Sie können auch Benutzer ohne Site-Zugehörigkeit [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server-linux/de-de/users_add.htm).
- Bei einem Upgrade von Tableau Server vor Version 2018.1 auf Version 2018.1 oder höher ohne Aktivierung benutzerdefinierter Lizenzen ändert sich die Rolle von Benutzern, denen vor der Serverversion 2018.1 die Site-Rolle Viewer (Betrachter) zugewiesen war.
    
    Nähere Informationen hierzu erhalten Sie in der [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm#User-based) im Abschnitt "Benutzerdefinierte Lizenzen" sowie im Thema [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).