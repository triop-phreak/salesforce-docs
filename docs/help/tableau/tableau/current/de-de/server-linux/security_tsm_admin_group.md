---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17ee0a5c927a6c13a5f665d4dbaf8e509dbdd3c315838438a0644cf2957a9484
title: Konfigurieren einer benutzerdefinierten TSM-Verwaltungsgruppe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaabd4c6dcbc9953cb5af877d9038c87cba0edc934442ff6239f8042528fa519
description: Configure a custom TSM administration group on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren einer benutzerdefinierten TSM-Verwaltungsgruppe

In diesem Thema wird beschrieben, wie eine benutzerdefinierte TSM-Verwaltungsgruppe konfiguriert wird.

Standardmäßig erstellt der Tableau Server-Installationsprozess eine Gruppe mit dem Namen `tsmadmin`. Benutzer in dieser Gruppe sind als Administratoren von TSM autorisiert. Sie können diese Standardgruppe während der Installation ändern. Siehe [Hilfe-Ausgabe für das Skript initialize-tsm](https://help.tableau.com/current/server-linux/de-de/initialize_tsm-h.htm).

Wenn Sie Tableau Server bereits installiert haben und die für die TSM-Verwaltung verwendete Gruppe ändern möchten, führen Sie das Verfahren in diesem Thema aus.

Sie können Tableau Server so konfigurieren, dass eine beliebige Gruppe als benutzerdefinierte TSM-Verwaltungsgruppe verwendet wird. Nach Abschluss der Konfiguration können Benutzer, die Mitglied der benutzerdefinierten Gruppe sind, TSM verwalten.

## Schritt 1: Erstellen der neuen Gruppe

Erstellen Sie eine neue Gruppe auf Ihrem Computer. Ändern Sie nicht die Berechtigungen für die von Linux erstellte Standardgruppe.

## Schritt 2: Konfigurieren von Tableau Server

Der benutzerdefinierte TSM-Verwaltungsgruppenname wird im Konfigurationsschlüssel `tsm.authorized.groups` gespeichert. Wenn Sie einen Gruppennamen (außer `tsmadmin`) angeben möchten, müssen Sie den Konfigurationsschlüssel `tsm.authorized.groups` aktualisieren und Tableau Server neu starten.

Verwenden Sie den Befehl "tsm configuration set", um den Wert des Gruppennamens festzulegen. Führen Sie beispielsweise die folgenden Befehle aus, um den TSM-Verwaltungsgruppennamen in `myadmingroup` zu ändern:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Hinweise**

- Durch Festlegen des Konfigurationsschlüssels `tsm.authorized.groups` werden die auf diesem Schlüssel gespeicherten Werte überschrieben.
- Wenn Benutzer in der vorhandenen `tsmadmin`\-Gruppe vorhanden sind und Sie den Konfigurationsschlüssel `tsm.authorized.groups` mit einem neuen Wert überschreiben, werden die Benutzer in der vorhandenen `tsmadmin`\-Gruppe nicht mehr für TSM autorisiert.
- Sie können mehrere Gruppen angeben, indem Sie eine durch Komma getrennte Liste von Gruppennamen als Wert eingeben.

## Schritt 3: Hinzufügen von Benutzern zur neuen Gruppe

Nachdem Sie die Einstellung `tsm.authorized.groups` abgeschlossen haben, verfügen die Benutzer in den von Ihnen angegebenen neuen Gruppen über vollständige TSM-Administratorrechte für Tableau Server.