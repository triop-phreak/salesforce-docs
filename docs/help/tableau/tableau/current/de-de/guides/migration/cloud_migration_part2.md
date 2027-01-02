---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f715e2c6af0a57032138b966398ce64cea85436085b9b45880786e3e4f1edc1
title: Erstellen und konfigurieren einer Tableau Cloud-Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddc84df48d48af3df4a221935b77e412c6e3a9731f36037f35960c3948e40395
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen und konfigurieren einer Tableau Cloud-Site

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Der in diesem Leitfaden beschriebene Migrationsprozess beginnt damit, dass Sie mit Ihrem Account Manager zusammenarbeiten, um Ihre Tableau-Lizenzen vom Server in die Cloud zu übertragen. Wenn Sie Tableau Cloud vor Ihrer Migration testen möchten, können Sie das auch jederzeit mit der [Testversion von Tableau Cloud](https://www.tableau.com/de-de/products/trial) gerne tun.

## Schritt 1: Arbeiten Sie mit einem Tableau Account Manager zusammen, um die Lizenzierung umzustellen

Der erste Schritt bei Ihrer Migration besteht darin, mit Ihrem Account Manager zusammenzuarbeiten, um Ihre Lizenzierung vom Server auf die Cloud umzustellen. Danach haben Sie 60 Tage lang Zugriff auf beide Produkte. Die meisten Kunden mit 100 oder weniger Benutzern schließen diesen Migrationsprozess innerhalb einer Woche ab, sodass während der Umstellung ausreichend Zeit für den Zugriff auf beide Produkte vorhanden sein sollte. Sie können mit Ihrem Account Manager zusammenarbeiten, wenn Sie mehr Zeit benötigen.

## Schritt 2: Zusätzliche Tableau Cloud-Sites erstellen

Wenn Sie mehrere Sites auf Tableau Server erstellt haben, möchten Sie möglicherweise entsprechende Sites auf Tableau Cloud erstellen, indem Sie [Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm) verwenden. Als Cloud-Administrator können Sie [Websites hinzufügen](https://help.tableau.com/current/online/de-de/cloud_manager_sites.htm), um Inhaltsumgebungen zu trennen, Benutzer und Lizenzen zu verwalten und Berechtigungen zu steuern. Die Anzahl der Tableau Cloud-Sites, die Sie erstellen können, hängt von der von Ihnen erworbenen Tableau-Edition ab.

Fahren Sie nach dem Erstellen zusätzlicher Sites mit den verbleibenden Schritten in diesem Thema für jede Site fort.

## Schritt 3: Angeben einer Authentifizierungsmethode

Die Standardauthentifizierungsmethode besteht aus Benutzernamen und Passwort (TableauID). Für TableauID-Benutzer ist eine mehrstufige Authentifizierung erforderlich, um einen sicheren Zugriff auf die Tableau Cloud zu gewährleisten. Wir unterstützen auch viele Single-Sign-On-Optionen nach Industriestandards. Weitere Informationen finden Sie unter [Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm), wo Sie bestimmen können, welche Authentifizierungsmethode für Ihr Unternehmen am sinnvollsten ist.

## Schritt 4: Machen Sie sich mit der Website vertraut

Gehen Sie durch die [Seiteneinstellungen](https://help.tableau.com/current/online/de-de/sites_add.htm) und stellen Sie sicher, dass sie entsprechend den Anforderungen Ihrer Organisation konfiguriert sind.

## Schritt 5: Konfigurieren der Datenkonnektivität

Die Art und Weise, wie Tableau Cloud eine Verbindung zu Daten herstellt, hängt davon ab, wo die Daten gespeichert sind. Jede Methode kann eine andere Vorbereitung erfordern und wird unten dargelegt. Wenn Sie sich nicht sicher sind, welche Option die richtige für Sie ist, wenden Sie sich bitte an Ihren Account Manager.

### Öffentlich verfügbare Cloud-Daten

Zu den öffentlich verfügbaren Cloud-Daten gehören beispielsweise Google Drive, Dropbox, OneDrive und Snowflake.

Wenn es sich bei der Verbindung um eine Datenbank handelt, müssen Sie möglicherweise Tableau Cloud aktivieren, um sie abzufragen. Zum Aktivieren der Konnektivität siehe [Autorisieren des Zugriffs auf Cloud-Daten, die in Tableau Cloud veröffentlicht sind](https://help.tableau.com/current/pro/desktop/de-de/publish_tableau_online_ip_authorization.htm).

Für Einfachdateien wie Excel- und CSV-Dateien: Wir empfehlen, diese Dateien in einem Cloud-Speicher wie Google Drive, Dropbox oder OneDrive zu speichern. Anschließend können Sie die direkte Verbindung zu den Daten von Tableau Cloud aus aktivieren. Wenn dies nicht möglich ist, müssen Sie Tableau Bridge konfigurieren, um die Verbindung zu lokal gespeicherten Einfachdateien aufrechtzuerhalten.

### On-Premises, lokale Dateien oder private Cloud-Daten

Lokale Dateien, private Cloud-Daten und On-Premises-Daten können beispielsweise SQL Server-, Oracle- oder lokale Excel-Dateien sein.

Wenn Sie private Datenanforderungen haben, müssen Sie installieren und konfigurieren [Tableau Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm) installieren und konfigurieren. Tableau Bridge bietet sichere Kommunikation zwischen Tableau Cloud und Daten hinter Firewalls. Installieren Sie Bridge hinter Ihrer Firewall auf einem separaten Computer, der Zugriff auf Ihre Daten hat. Siehe [Über den Bridge-Client.](https://help.tableau.com/current/online/de-de/to_bridge_client.htm)

Optional: Lokale Dateien (Excel, CSV usw.) können Sie in einem Cloud-Speicher wie Google Drive, Dropbox oder Onebox speichern, anstatt Tableau Bridge zu verwenden.

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm)
2. **Sie sind hier:** Tableau Cloud Site erstellen und konfigurieren 00
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm)