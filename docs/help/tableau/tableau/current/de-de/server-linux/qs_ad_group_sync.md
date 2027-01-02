---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16bacb97972c4d7698feb38867106fd797e0cf9c5462211708b3c3b41d9dae78
title: Synchronisieren aller Active Directory-Gruppen nach Plan
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5df2c35ba560d8f51d1414c3a86cc412f4b767c904ed823f089417dda2088091
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Zum Hauptinhalt springen](#main-content)

# Synchronisieren aller Active Directory-Gruppen nach Plan

Nach dem Importieren von Active Directory-Gruppen in Tableau Server können Sie einen Zeitplan einrichten, damit diese Gruppen in Tableau Server synchronisiert bleiben. Darüber hinaus können Sie alle Active Directory-Gruppen jederzeit bei Bedarf synchronisieren. Beim Synchronisieren der Benutzer wird die Einstellung für die minimale Site-Rolle der Gruppe angewendet.

**Hinweis**: In Bezug auf die Benutzer- und Gruppensynchronisation ist eine mit LDAP-Identitätsspeicher konfigurierte Instanz von Tableau Server gleichwertig mit Active Directory. Die Active Directory-Synchronisationsfunktionen arbeiten in Tableau Server bei ordnungsgemäß konfigurierten LDAP-Verzeichnislösungen nahtlos.

Ab den Versionen 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1 können Sie ein maximales Zeitlimit festlegen, wie lange eine geplante Gruppensynchronisierung dauern kann, bevor sie abgebrochen wird. Das Standardzeitlimit beträgt 4 Stunden. Weitere Informationen finden Sie unter [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## 1 Festlegen der minimalen Site-Rolle für die Synchronisation

Klicken Sie auf einer Site auf Gruppen. Wählen Sie eine Gruppe, und klicken Sie dann auf Aktionen\> Minimale Siterolle. Wählen Sie die minimale Siterolle aus, und klicken Sie dann auf Site-Rolle ändern. Server- und Site-Administratoren können die minimale Site-Rolle für Gruppenbenutzer festlegen, die bei der Active Directory-Synchronisation angewendet werden soll. Wenn Sie keine minimale Site-Rolle festlegen, werden neue Benutzer als Nicht lizenziert hinzugefügt.

![Ein Dropdown-Menü mit Optionen zum Ändern einer Site-Rolle für eine Gruppe.](/tableau/current/de-de/server-linux/de-de/Img/qs_adsync_1.png)

Durch das Synchronisieren kann die Siterolle eines Benutzers hochgestuft, jedoch niemals herabgestuft werden.

## 2 Festlegen eines Zeitplans

Serveradministratoren können auf der Registerkarte Allgemein der Seite Einstellungen die Synchronisierung für alle Active Directory-Gruppen für den Server aktivieren. Aktivieren Sie die Synchronisation, wählen Sie die Einstellungen für die Frequenz aus, und klicken Sie auf Speichern.

![Ein Formular mit Optionen zum Einrichten der Active Directory-Synchronisierung nach einem regelmäßigen Zeitplan.](/tableau/current/de-de/server-linux/de-de/Img/qs_adsync_2.png)

Alle Active Directory-Gruppen auf dem Server werden nach demselben Zeitplan synchronisiert.

## 3 Ausführen der Synchronisation bei Bedarf (optional)

Klicken Sie auf der Registerkarte Allgemein der Seite Einstellungen auf die Option Alle Gruppen synchronisieren, um alle Active Directory-Gruppen unmittelbar auf Tableau Server zu synchronisieren. Sie können jederzeit auf diese Schaltfläche klicken, damit neue Benutzer und Änderungen in allen Active Directory-Gruppen auf dem Server übernommen werden.

![Ein Formular mit Einstellungsoptionen für die Active Directory-Synchronisierung, einschließlich der Option zum Synchronisieren aller Gruppen.](/tableau/current/de-de/server-linux/de-de/Img/qs_adsync_3.png)

Zum Synchronisieren aller Active Directory-Gruppen auf dem Server außerhalb des Zeitplans klicken Sie auf Alle Gruppen synchronisieren.

## 4 Abrufen des Status der Synchronisationsaufgaben

Server- und Site-Administratoren können die Ergebnisse der Active Directory-Synchronisationsaufträge in der Verwaltungsansicht **Hintergrundaufgaben für Nicht-Extrakte** abrufen. Klicken Sie auf dem Server oder auf einer Site auf Status. Klicken Sie unter Analyse auf Hintergrundaufgaben für Nicht-Extrakte, und filtern Sie die Anzeige nach den Aufgaben Active Directory-Gruppensynchronisation in Warteschlange stellen und Active Directory-Gruppen synchronisieren.

![Das Serverstatusfenster zeigt die im Hintergrund auf dem Server laufenden Aufgaben an.](/tableau/current/de-de/server-linux/de-de/Img/groups_adsync_viewtasks.png)

Mit **Active Directory-Gruppensynchronisation in Warteschlange stellen** werden die auszuführenden Aufgaben **Active Directory-Gruppen synchronisieren** in eine Warteschlange gestellt.