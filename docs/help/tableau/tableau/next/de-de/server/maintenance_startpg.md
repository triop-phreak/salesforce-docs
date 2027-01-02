---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74d8feabedf19602998474dacec3fb3e49b3b46cd15136c95bdf1971da490cd3
title: Standardstartseite für alle Benutzer festlegen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33d6f832d66a8ffbc97f655fc0f5896768e9eb4273f3bcafea7381af1269c84a
description: Set the default start page for all users on a Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Standardstartseite für alle Benutzer festlegen

In einer neuen Bereitstellung werden Benutzer, die sich in der Tableau Server Web-Authoring-Umgebung anmelden, zum Startbildschirm geleitet, der ein rollenbasiertes Willkommensbanner anzeigt. Home zeigt auch die neuesten Ansichten, Favoriten und die meistgesehenen Inhalte der Website an. Als Serveradministrator können Sie die Standard-Landingpage der Benutzer auf Server- und Standortebene ändern. Beispielsweise können Sie festlegen, dass alle Arbeitsmappen angezeigt werden. Nach der Anmeldung sieht ein Benutzer dann alle Arbeitsmappen, auf die er Zugriff hat.

### So legen Sie die Standardstartseite für alle Benutzer fest:

1. Zeigen Sie die Seite bzw. die gefilterte Ansicht an, die Ihren Benutzern nach der Anmeldung bei der Site als Standardstartseite angezeigt werden soll.
2. Wählen Sie Ihr Profilsymbol im oberen rechten Bereich der Seite.
3. Um die Startseite festzulegen für:
    
    - Alle Benutzer auf einer Site: Klicken Sie auf Als Startseite festlegen und Für Benutzer auf dieser Site.
    - Alle Benutzer auf dem Server: Klicken Sie auf Als Startseite festlegen und Für alle Serverbenutzer.
    
    ![Menü zum Festlegen der Startseite für alle Serverbenutzer.](/tableau/next/de-de/server/de-de/Img/maintenance_set_defaultpg.png)

## Benutzerdefinierte Startseiten und Hierarchie

Benutzer können ihre eigenen Startseiten über ihr Profilsymbol einstellen und ihre Startseiten in ihren Kontoeinstellungen (siehe [Zugriff auf Ihr Profil und Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/help.htm#useracct.htm)).

Wenn ein Benutzer seine eigene Startseite einstellt, überschreibt er jede von einem Serveradministrator eingestellte Startseite. Wenn sich der Benutzer das nächste Mal anmeldet, landet er auf der von ihm eingestellten Startseite. Wenn ein Serveradministrator Startseiten sowohl für einen Server als auch für eine Site festlegt, werden die Benutzer standardmäßig auf die für sie selbst festgelegte Startseite (falls vorhanden), dann auf die Startseite der Site und dann auf die Startseite des Servers festgelegt. Wenn weder ein Benutzer noch ein Administrator eine Startseite eingerichtet hat, werden die Benutzer standardmäßig auf die Startseite geleitet.