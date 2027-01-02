---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32da7a0a87c9eb9403bf6693b8b2aa730ebc075c853b2ebb54625fac6794bd8d
title: Ablauf der Tableau Desktop-Lizenz
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1531f26babf4dff98cb1bde9c7db39d265231e9b5d7d587ca5ea8b3d8dc7d9b9
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Zum Hauptinhalt springen](#main-content)

# Ablauf der Tableau Desktop-Lizenz

**Hinweis:** Diese Ansicht ist nur für Serveradministratoren verfügbar.Für den Zugriff auf Serveransichten in Bereitstellungen mit mehreren Sites klicken Sie auf das Menü "Site", und wählen Sie dann **Alle Sites verwalten** aus.Weitere Informationen zum Navigieren zu Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/v0.0/server-linux/de-de/adminview.htm) .

Die Ansicht „Ablauf der Tableau Desktop\-Lizenz“ stellt Serveradministratoren Informationen darüber bereit, welche Tableau Desktop\-Lizenzen in Ihrer Organisation abgelaufen sind oder für welche der Wartungsvertrag verlängert werden muss.Dies kann Sie dabei unterstützen, Lizenzen effizient zu verwalten.Diese Ansicht kann Ihnen dabei helfen, die folgenden Fragen zu beantworten:

- Was für befristete Lizenzen sind abgelaufen?
- Bei welchen Dauerlizenzen ist der Wartungsvertrag abgelaufen?
- Bei welchen Dauerlizenzen müssen die Wartungsverträge erneuert werden?

Informationen zur Erneuerung einer Lizenz finden Sie unter [Wie Sie Ihre Tableau-Lizenzen verlängern](https://www.tableau.com/de-de/support/renew).

**Hinweis:** Um Daten zu Lizenzen abzurufen, muss jede Kopie von Tableau Desktop so konfiguriert sein, dass Daten an Tableau Server gesendet werden.Diese Konfiguration kann zur Installationszeit mithilfe von Skripterstellungs- oder Drittanbietersoftware erfolgen, um Tableau zu installieren und zu konfigurieren.Weitere Informationen finden Sie unter [Konfigurieren der Tableau Desktop\-Lizenzberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm).  
  
Um Lizenzdaten anzeigen zu können, muss die Tableau Desktop\-Lizenzberichterstattung in Tableau Server aktiviert sein.Weitere Informationen finden Sie unter [Aktivieren und Konfigurieren der Tableau Desktop\-Lizenzberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm#enable).

Filter:

- **Produktschlüssel**: Geben Sie eine Zeichenfolge ein, um das Dashboard nur auf die Lizenzen einzuschränken, in denen die Zeichenfolge im Lizenzschlüssel enthalten ist.Geben Sie TDTD ein, um beispielsweise nur Lizenzen anzuzeigen, die mit TDTD beginnen, und drücken Sie dann die Eingabetaste, um die Ansicht zu filtern.Klicken Sie auf die Schaltfläche "x". nach der Zeichenfolge, um den Filter zurückzusetzen.
- **Abteilung**: Verwenden Sie diesen Filter, um zu steuern, für welche Abteilungen das Dashboard Lizenzen anzeigt.Der Filter wird anhand der beim Registrieren von Tableau Desktop\-Kopien verwendeten Werte vom Typ "Abteilung" aufgefüllt.
- **Zeitdauer**: Verwenden Sie diesen Filter,um zu steuern, wie lange das Dashboard Informationen anzeigt.

Die Ansicht enthält die folgenden Tabellen, die von den Filtern betroffen sind, die Sie oben in der Ansicht festlegen:

- Schlüssel mit abgelaufenem Wartungsvertrag: Diese Tabelle enthält die Product Keys, deren Wartungsvertrag abgelaufen ist, mit einer vertikalen Linie, die angibt, wann das sechsmonatige Zeitfenster für das Verlängern des Wartungsvertrags geschlossen wird.Wenn der Wartungsvertrag für einen Schlüssel für mehr als sechs Monate abgelaufen ist, müssen Sie einen neuen Schlüssel erwerben, um Support oder Upgrades in Anspruch nehmen zu können.
- **Abgelaufene befristete Lizenzen**: Zeigt die befristeten Produktschlüssel an, die abgelaufen sind.
- Wartungszeitplan für eigene Schlüssel: Zeigt die Schlüssel und ihren Wartungsvertragsstatus an