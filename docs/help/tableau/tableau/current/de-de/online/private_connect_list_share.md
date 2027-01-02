---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6bd9363701935adb4a96311f43767e86476b3edbf9f6389ba64535d023571c0
title: Auflisten und Freigeben von ausgehenden privaten Verbindungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10f34c880df3a77cff0d8fd2def9d864f43d7503f67ff459a8618277428cf1c3
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Auflisten und Freigeben von ausgehenden privaten Verbindungen

## Cloud-Administrator

Als Cloud-Administrator können Sie alle privaten Verbindungen auf der Registerkarte Private Connect in den Einstellungen von Tableau Cloud Manager (TCM) anzeigen:

- Melden Sie sich bei Tableau Cloud Manager (TCM) an.
- Wechseln Sie zu Einstellungen.
- Wählen Sie die Registerkarte Private Connect aus.

![Eine Tabelle der privaten Verbindungen eines Cloud-Administrators](/tableau/current/de-de/online/de-de/Img/private_connect_cloud_admin_private_connection_table.png)

Die Liste der privaten Verbindungen in den TCM-Einstellungen enthält alle privaten Verbindungen, unabhängig von deren Status oder Site-Zuweisung.

Wenn Ihnen die Registerkarte Private Connect nicht angezeigt wird, wenden Sie sich an Ihren Tableau-Accountmanager, und vergewissern Sie sich, dass Sie Tableau Cloud mit einer Enterprise- oder Tableau+-Lizenzedition verwenden, und dass Sie über mindestens eine Private Connect-Endpunkt-Add-on-Lizenz verfügen.

## Site-Administrator

Als Site-Administrator werden Ihnen private Verbindungen, die Sie verwenden können, auf der Registerkarte Private Connect in den Site-Einstellungen angezeigt:

1. Melden Sie sich bei Ihrer Tableau Cloud-Site an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.

![Eine Tabelle der privaten Verbindungen eines Site-Administrators](/tableau/current/de-de/online/de-de/Img/private_connect_site_admin_private_connection_table.png)

Wenn Ihnen die Registerkarte Private Connect nicht angezeigt wird oder die Liste der privaten Verbindungen inkorrekt oder unvollständig aussieht, wenden Sie sich an Ihren Cloud-Administrator.

## Teilen einer privaten Verbindung mit Creators

Creator-Benutzer benötigen die Verbindungsadresse der privaten Verbindung, um eine Verbindung zu den in AWS gehosteten Daten herzustellen. Cloud-Administratoren und Site-Administratoren erfahren die Verbindungsadresse auf der Tabelle „Private Verbindungen“ und geben sie an Creators oder die Gruppe, die sie unterstützt, weiter. Die vollständige Adresse wird aufgrund ihrer Länge oftmals abgeschnitten. Die einfachste Methode, die Verbindungsadresse zu kopieren, ist die Verwendung des Menüs Aktionen (...):

1. Suchen Sie die private Verbindung in der Liste der privaten Verbindungen.
2. Wählen Sie im Menü Aktionen (...) den Eintrag Verbindungsadresse kopieren aus, damit die vollständige Verbindungsadresse in Ihre Zwischenablage kopiert wird.
3. Geben Sie die Verbindungsadresse an Creators weiter.
    
    **Hinweis:** Geben Sie die Verbindungsadresse unverändert weiter. Fügen Sie der Adresse weder `https://` noch andere Elemente hinzu.

In Dialogfeldern für Arbeitsmappen- und Datenquellen-Verbindungen geben Creators die Verbindungsadresse der privaten Verbindung wie jeden anderen Servernamen ein. Die anderen Felder des Verbindungs-Dialogfelds (z. B. Port, Datenbankname oder Authentifizierung) werden von Creators genauso ausgefüllt wie bei der normalen – nicht privaten – Version der Verbindung.