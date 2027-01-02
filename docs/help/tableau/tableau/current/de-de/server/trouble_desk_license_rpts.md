---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be3c170629c55ee90e22e653a95a8e3496c3c1b62fa91868a0b3a613b84d1c0b
title: Problembehebung bei der Lizenzberichterstattung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/de-de/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e010b8be36295b8bd7f3c9ee38df74a068695807ea43415ce31ba71b4f2701fb
description: Troubleshoot Desktop license reporting administrative views.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung bei der Lizenzberichterstattung

Wenn die Tableau Server- und Tableau Desktop\-Instanzen ordnungsgemäß konfiguriert sind, werden die Informationen zur Lizenznutzung von Tableau Desktop in zwei Administrationsansichten aufgeführt: [Tableau Desktop-Lizenznutzung](https://help.tableau.com/current/server/de-de/adminview_desktop_license_usage.htm) und [Ablauf der Tableau Desktop-Lizenz](https://help.tableau.com/current/server/de-de/adminview_desktop_license_expiration.htm). Wenn diese Ansichten nicht angezeigt werden, prüfen Sie die folgenden Anforderungen. Wenn die Ansichten angezeigt werden, sich jedoch keine Daten in ihnen befinden, können Sie die Problembehebung unter Berücksichtigung des Themas "Problembehebung" im Desktop-Bereitstellungshandbuch vornehmen: [Problembehebung bei der Lizenzberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot.htm#trouble). Einzelheiten zum Konfigurieren von Tableau Desktop finden Sie unter [Konfigurieren der Desktop-Lizenzberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm) im Tableau Desktop\-Bereitstellungshandbuch.

## Verwaltungsansichten sind nicht verfügbar

Die Administrationsansichten der Desktop-Lizenzberichterstattung sind nur für Tableau Server-Administratoren verfügbar. Wenn auf der Seite "Server-Status" keine Links zur Desktop-Lizenznutzung und zum Desktop-Lizenzablauf angezeigt werden (wählen Sie im Site-Menü die Option Alle Sites verwalten), überprüfen Sie Folgendes:

- Sie sind als Tableau Server-Administrator angemeldet.
- Sie führen die Version 10.0 oder höher von Tableau Server aus, und die Benutzer führen die Version 10.0 oder höher von Tableau Desktop aus. Die Desktop-Lizenzberichterstattung ist erst beginnend mit Version 10.0 von Tableau Server und Tableau Desktop verfügbar.
- In Tableau Server ist die Desktop-Lizenzberichterstattung aktiviert. (Die Funktion ist standardmäßig deaktiviert.) Weitere Informationen finden Sie unter [Aktivieren und Konfigurieren der Desktop-Lizenzberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm#enable).