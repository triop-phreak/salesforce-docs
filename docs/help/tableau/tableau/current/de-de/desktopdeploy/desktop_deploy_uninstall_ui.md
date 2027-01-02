---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c012c87d375f62b7ad9e3923585cb5d903d78848edcb08f6bab2d6a55233c4a
title: Verwenden des Deinstallationsprogramms für die Benutzeroberfläche
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b78a92f0e3bb8ee4facf6830e271ecb2425ba61d50d89b8a2501045308efb68a
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden des Deinstallationsprogramms für die Benutzeroberfläche

Auf Ihrem Computer können mehrere Tableau Desktop\- und Tableau Prep Builder-Installationen vorhanden sein. Wenn Sie ältere Versionen entfernen oder eine Neuinstallation mit Standardeinstellungen durchführen möchten, können Sie die Produkte vollständig entfernen, einschließlich der Einstellungen, des gespeicherten Anwendungsstatus und der Beispieldateien.

**Windows**

1. Gehen Sie zu Systemsteuerung > Programme > Programme und Funktionen.
2. Klicken Sie in der Programmliste mit der rechten Maustaste auf das Tableau-Produkt und wählen Sie Deinstallieren/Ändern aus.
3. Wählen Sie im Menü zum Ändern der Einstellungen die Option Deinstallieren.
4. Navigieren Sie zu C:/Program Files/Tableau.
5. Löschen Sie den Ordner Tableau <version\> für die Version des Tableau-Produkts, das Sie deinstalliert haben.

**Mac**

1. Löschen Sie aus dem Anwendungsordner die Tableau-Anwendung.
2. Löschen Sie aus Ihrem Ordner "Dokumente" Mein Tableau-Repository. Achten Sie darauf, alle von Benutzern erstellten Dateien aufzubewahren. Als Alternative zum Löschen von "Mein Tableau-Repository" können Sie den Ordner umbenennen. Beispiel: _Mein Tableau-Repository-Sicherung_.
3. Löschen Sie in den Voreinstellungen im Bibliotheksordner alle Dateien, deren Namen mit com.tableau beginnen.
4. Löschen Sie aus dem Ordner "Gespeicherter Anwendungsstatus" im Ordner "Bibliothek" alle Ordner, deren Namen mit com.tableau beginnen.

Einige Ordner sind auf dem Mac ausgeblendet.

- Um versteckte Ordner anzuzeigen, drücken Sie Befehlstaste+Umschalttaste+Punkt.
- So navigieren Sie zu versteckten Ordnern:
    1. Wählen Sie im Finder Gehe zu > Gehe zu Ordner... aus. (Befehlstaste+Umschalttaste+G).
    2. Geben Sie im Dialogfeld den Namen des Ordners ein, z. B. ~/Library/Preferences.

> Die ~ ist eine Abkürzung für das Home-Verzeichnis des aktuellen Benutzers, das sich unter /Users/<_username_\> befindet. Wenn Tableau Desktop oder Tableau Prep von mehreren Benutzern auf dem betroffenen Computer verwendet wird, wiederholen Sie die Schritte 2 bis 4 für jeden Benutzer.