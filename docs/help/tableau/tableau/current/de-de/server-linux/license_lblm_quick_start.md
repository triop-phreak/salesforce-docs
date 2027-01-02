---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 312ea55e02a72478b240c9eb7f70b35ce956ccace9fa3180a50f3df760215387
title: "Schnellstart: Verwendung von login-basierter Lizenzverwaltung mit Tableau Server"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 568e3fc01de831689dc0d46127551eccbf69a4cd9d222f8d9b1cb235b5ce8cda
description: Quick start for using login-based license management with Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Schnellstart: Verwendung von login-basierter Lizenzverwaltung mit Tableau Server

Mit den folgenden Schritten können Sie Anmeldungsbasierte Lizenzverwaltung schnell in Betrieb nehmen.

### Schritt 1: Installieren von Tableau Server

Um Anmeldungsbasierte Lizenzverwaltung zum Aktivieren von Tableau zu verwenden, müssen Sie Tableau Server in der Version 2021.1 (oder höher) installieren und mit einem Produktschlüssel aktivieren, der für Anmeldungsbasierte Lizenzverwaltung freigegeben ist.Anmeldungsbasierte Lizenzverwaltung ermöglicht Tableau Creator-Benutzern die Anmeldung und Aktivierung von Tableau Desktop oder Tableau Prep Builder.

**Hinweis:** Wenn Ihr Tableau Server\-Produktschlüssel im Tableau-Kundenportal nicht für Anmeldungsbasierte Lizenzverwaltung freigegeben ist, wenden Sie sich an Ihren Tableau-Kundenbetreuer.

Die folgenden Themen enthalten weitere Informationen über die Installation von Tableau Server und den Einsatz von Anmeldungsbasierte Lizenzverwaltung zum Aktivieren von Tableau Desktop und Tableau Prep Builder:

- [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm)
- [Erste Schritte in Tableau Server für Linux](https://help.tableau.com/current/server-linux/de-de/get_started_server.htm)

Wie Konfigurationseinstellungen für Anmeldungsbasierte Lizenzverwaltung geändert werden oder Anmeldungsbasierte Lizenzverwaltung für Tableau Server deaktiviert wird, erfahren Sie unter [Ändern von Einstellungen für die Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server-linux/de-de/license_lblm.htm#Step_2).

### Schritt 2: Hinzufügen von autorisierten Benutzern zu Tableau Server

Nachdem Sie Tableau Server aktiviert haben, können Sie [autorisierte Benutzer hinzufügen](https://help.tableau.com/current/server-linux/de-de/users_add.htm).Beim Hinzufügen von Benutzern müssen Sie die Site-spezifische Rolle für den jeweiligen Benutzer auswählen (z. B. Creator, Explorer oder Site-Administrator).Benutzern, die Tableau Desktop oder Tableau Prep Builder aktivieren werden, muss eine Site-spezifische Creator-Rolle (Creator oder Site-Admin-Creator) zugewiesen werden.Weitere Informationen zu Site-spezifischen Rollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm).

### Schritt 3: Aktivieren von Tableau Desktop oder Tableau Prep Builder

Creator-Benutzer müssen Tableau Desktop und/oder Tableau Prep Builder auf ihre Computer herunterladen und installieren, bevor sie mithilfe von Anmeldungsbasierte Lizenzverwaltung aktiviert werden können.Weitere Informationen finden Sie unter [Installieren von Tableau Desktop oder Tableau Prep Builder über die Benutzeroberfläche](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm).

1. Starten Sie Tableau Desktop oder Tableau Prep Builder.
    
    Wenn Sie Tableau Desktop oder Tableau Prep Builder zum ersten Mal starten, haben Sie die Möglichkeit, eine 14-tägige kostenlose Testversion von Tableau Prep Builder zu starten, Tableau Desktop Free Edition herunterzuladen oder Tableau zu aktivieren.
2. Klicken Sie auf Tableau aktivieren.
3. Klicken Sie im Bildschirm Tableau aktivieren auf Durch Anmelden auf einem Server aktivieren, um sich anzumelden und Tableau mithilfe von Anmeldungsbasierte Lizenzverwaltung zu aktivieren.
4. Geben Sie bei Aufforderung die URL für Tableau Server an, um sich mit Ihren Anmeldeinformationen anzumelden.
5. Nachdem Sie von Tableau Server authentifiziert wurden, sind Tableau Desktop und/oder Tableau Prep Builder aktiviert und einsatzbereit.