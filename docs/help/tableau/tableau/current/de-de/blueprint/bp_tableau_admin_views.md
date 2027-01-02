---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de7b22429e96fa1ba643b2e1cfaae41fa40d69d23eeaca83b429eb0991e9371f
title: Verwaltungsansichten für die Ermittlung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 154225ed51ce7509be617b526ce2f64ca01ea70bf73c7f4a7a15d5d8a395157f
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Zum Hauptinhalt springen](#main-content)

# Verwaltungsansichten für die Ermittlung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Daten aus dem Tableau Server-Repository oder aus „Erkenntnisse für Admins“ von Tableau Cloud können mithilfe von Standard- und benutzerdefinierten Verwaltungsansichten analysiert werden. Verwaltungsansichten sind Dashboards in Tableau Server oder Tableau Cloud, mit denen ermittelt werden kann, wie Benutzer Inhalte interaktiv nutzen. Site-Administratoren haben Zugriff auf die standardmäßigen [Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview.htm). Sie können die Verwaltungsansichten auf der Seite des Server-Status oder des Site-Status wie im Folgenden gezeigt aufrufen.

<table style="width: 100%;"><tbody><tr><td>Server-Status</td><td>Site-Status</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/de-de/Img/nav_status_multi_site_serveradmin.png" alt="Ein Menü mit Optionen für Startseite, Untersuchen, Favoriten, Letzte, Benutzer, Gruppen, Zeitpläne, Aufgaben, Serverstatus und Einstellungen."></td><td><img src="https://help.tableau.com/current/blueprint/de-de/Img/nav_status_multi_site_serveradmin01.png" alt="Ein Menü mit Optionen für Startseite, Untersuchen, Favoriten, Letzte, Benutzer, Gruppen, Zeitpläne, Aufgaben, Serverstatus und Einstellungen."></td></tr></tbody></table>

Nachfolgend sind kurze Beschreibungen der standardmäßigen Verwaltungsansichten einer Site aufgeführt. Site-Administratoren sollten diese Ansichten wöchentlich aufrufen, um das Benutzerverhalten nachvollziehen zu können.

- Ansichtenverkehr – Nutzung und Benutzer von veröffentlichten Ansichten. Vergleich des Datenverkehrs mit der erwarteten Größe der Zielgruppe. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_serveract.htm))
- Datenquellenverkehr – Nutzung und Benutzer von veröffentlichten Datenquellen. Vergleich des Datenverkehrs mit der erwarteten Größe der Zielgruppe. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_datasources.htm))
- Datenverkehr zu mit Bridge verknüpften Datenquellen – ([Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview_bridge_datasources.htm))
- Aktionen aller Benutzer – Aktionen von Benutzern zur Anzeige der Site-Aktivitäten. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_users_all.htm))
- Aktionen einzelner Benutzer – Aktionen von bestimmten Benutzern, einschließlich verwendeter Elemente. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_user.htm))
- Aktionen kürzlich aktiver Benutzer – Kürzlich erfolgte Aktionen von Benutzern, einschließlich Zeitpunkt der letzten Aktion und Leerlaufzeiten. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_users_recent.htm))
- Hintergrundaufgaben für Extrakte – Enthält Details zu abgeschlossenen, ausstehenden und fehlgeschlagenen Extraktaufgaben mit ausführlichen Informationen zur Fehlerursache. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview_backgrnd.htm))
- Bridge-Extrakte – ([Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview_bridge_extract.htm))
- Hintergrundaufgaben für Nicht-Extrakte – enthält Details zu abgeschlossenen, ausstehenden und fehlgeschlagenen Hintergrundaufgaben, die nichts mit Extrakten zu tun haben, jeweils mit ausführlichen Informationen zur Fehlerursache. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview_backgrnd_nonextract.htm))
- Statistik für Ladezeiten – Ansichtsladezeiten und Leistungsverlauf. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_stats_load_time.htm))
- Statistik für Speicherplatzbelegung – der von veröffentlichten Arbeitsmappen und von Datenquellen, einschließlich Extrakten und Direktverbindungen, belegte Speicherplatz. ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview_space.htm))
- Veraltete Inhalte – ([Tableau Server](https://help.tableau.com/current/server/de-de/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/adminview-stale-content.htm))

Benutzerdefinierte Verwaltungsansichten sind hilfreich für eine tiefer gehende Analyse des Benutzerverhaltens und ermittelter unternehmensspezifischer KPIs. Der Tableau Server-Administrator extrahiert und veröffentlicht die Arbeitsmappe der Standardverwaltungsansichten und deren Datenquellen, damit andere Daten, Inhalte und Benutzerverhalten besser nachvollziehen können.

Benutzer und Projektleiter, die Inhalte verwalten, aber keine vollständigen Administratorrechte haben, sollten in der Lage sein, die Nutzung anzuzeigen und nachzumessen. Tableau Server- und Tableau-Site-Administratoren können mit der veröffentlichten Arbeitsmappe der Standardverwaltungsansichten [datengesteuerte Warnungen](https://help.tableau.com/current/pro/desktop/de-de/data_alerts.htm) festlegen, z. B. bei Auftreten langer Ladezeiten oder zur Ermittlung, welche Arbeitsmappen und Datenquellen das festgelegte Größenlimit überschreiten. Wenn Sie also beispielsweise als Standard festlegen, dass die Größe von Extrakten unter 1 GB liegen soll, wird in der Ansicht „Statistik für Speicherplatzbelegung“ immer dann eine Benachrichtigung angezeigt, wenn ein Extrakt größer oder gleich 1 GB ist. Darüber hinaus sind von der Community unterstützte Datenquellen, als [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights) bezeichnet, zum Herunterladen von GitHub verfügbar.

Im Folgenden sind die Datenquellen von Tableau Server Insights aufgeführt:

- TS Background Tasks (Hintergrundaufgaben) – Dient in erster Linie der Analyse von Aufgaben der Extraktaktualisierung und der Bereitstellung von Abonnements, die als Hintergrundprozesse ausgeführt werden.
- TS Content (Inhalt) – Allgemeine Zusammenfassung der Daten zu jeder Ansicht, jeder Arbeitsmappe und jeder veröffentlichten Datenquelle auf Tableau Server.
- TS Data Connections (Datenverbindungen) – Zuordnung von Arbeitsmappen und veröffentlichten Datenquellen zu den zugrunde liegenden Datenverbindungen. Diese Datenquelle ist hilfreich für die Beantwortung der Frage, welche Arbeitsmappen mit welchen Datenquellen verbunden sind und mit welchen Datenbanken diese Datenquellen dann wiederum verknüpft sind.
- TS Events (Ereignisse) – Eine Master-Audit-Datenquelle mit Ereignissen in Tableau Server wie Anmeldung, Zugriff auf Ansichten, Veröffentlichung von Inhalten usw. durch Benutzer.
- TS Users (Benutzer) – Aggregierte Informationen über die Benutzeraktivität.
- TS Web Requests (Webanfragen) – Anforderungen über die Webserverkomponente von Tableau Server. Diese Datenquelle ist hilfreich für die Ermittlung der Benutzerinteraktion mit Visualisierungen sowie für die Leistungsüberwachung.

Tableau Cloud-Site-Administratoren erstellen das Projekt und die Datenquellen für „Erkenntnisse für Admins“. Anfänglich sind dieses Projekt und dieser Inhalt nur für Site-Administratoren sichtbar. Tableau Cloud-Site-Administratoren sollten ermitteln, für wen diese Daten hilfreich sind und dann entsprechende Berechtigungen gewähren. Im Folgenden sind die Datenquellen von „Erkenntnisse für Admins“ von Tableau Cloud aufgeführt:

- TS Events (Ereignisse) – Eine Master-Audit-Datenquelle mit Ereignissen wie Anmeldung, Zugriff auf Ansichten, Veröffentlichung von Inhalten usw. durch Benutzer.
- TS Users (Benutzer) – Aggregierte Informationen über die Benutzeraktivität.