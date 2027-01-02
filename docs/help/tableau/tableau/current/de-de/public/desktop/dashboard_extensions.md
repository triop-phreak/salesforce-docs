---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c89d68def09e274dc2c8af2f32ac9e0bda70d6562d34a57177127a1dea3463e3
title: Verwenden von Dashboarderweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b076fb7fe71ffdbab37eb66ba7ac043699cb7d4a3c5a9f2013476d2b67d5f96
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Dashboarderweiterungen

Mithilfe von Erweiterungen können Sie Dashboards einzigartige Funktionen hinzufügen oder sie direkt in Anwendungen außerhalb von Tableau integrieren.Das Hinzufügen von Erweiterungen ist einfach. Dazu fügen Sie sie wie andere Dashboard-Objekte auch in Dashboard-Layouts ein.

Durch Erweiterungen wird die Dashboard-Funktionalität anhand von Webanwendungen ausgebaut. Dabei kommen von Fremdentwicklern erstellte Webanwendungen zum Einsatz.Wenn Sie Entwickler sind und Ihre eigenen Erweiterungen erstellen möchten, schlagen Sie in der [Tableau-Erweiterungs-API-Dokumentation](https://tableau.github.io/extensions-api/) auf GitHub nach.

**Hinweis**: Tableau-Administratoren können Dashboarderweiterungen für [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/de-de/dashboard_extensions_server.htm) und [Tableau Cloud](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm) deaktivieren.

## Hinzufügen einer Erweiterung zu einem Dashboard

1. Öffnen Sie in einer Tableau-Arbeitsmappe ein Dashboard-Arbeitsblatt.
2. Ziehen Sie im Bereich Objekte den Eintrag Erweiterung auf das Dashboard.
    
    ![Pfeil, der zeigt, wie einem Dashboard eine Erweiterung hinzugefügt werden kann.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_extension_add.png)
3. Führen Sie im Dialogfeld "Erweiterung hinzufügen" eine der folgenden Aktionen aus:
    
    - Suchen Sie eine Erweiterung, und wählen Sie sie aus.
    - Klicken Sie auf Meine Erweiterungen und navigieren Sie zu einer TREX-Datei, die Sie zuvor heruntergeladen haben.
4. Gewähren Sie der Dashboarderweiterung auf Aufforderung Zugriff (oder keinen Zugriff) auf die Daten in der Arbeitsmappe.Weitere Informationen finden Sie unter [Datensicherheit, vertrauenswürdige Tableau-Erweiterungen und netzwerkfähige Erweiterungen](#Data).
    
    Wenn Sie den Zugriff zulassen, befolgen Sie die Bildschirmanweisungen zum Konfigurieren der Erweiterung.
    
    **Hinweis:** Wenn Sie Tableau Server oder Tableau Cloud verwenden, werden Erweiterungsobjekte in Ausdrucken, PDFs und Bildern von Dashboards (einschließlich Bildern in Abonnement-E-Mails) leer angezeigt.

### Konfigurieren einer Dashboarderweiterung

Einige Dashboarderweiterungen bieten Konfigurationsoptionen, mit deren Hilfe Sie Funktionen anpassen können.

1. Wählen Sie die Erweiterung im Dashboard aus, und wählen Sie im Dropdown-Menü oben rechts die Option Konfigurieren aus.
2. Befolgen Sie die Bildschirmanweisungen zum Konfigurieren der Erweiterung.
    
    ![Kontextmenü zum Konfigurieren einer Erweiterung auf einem Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_extension_configure.png)

### Erneutes Laden einer Dashboarderweiterung

Wenn eine Dashboarderweiterung nicht mehr reagiert, müssen Sie sie möglicherweise neu laden. Dies ähnelt dem Aktualisieren einer Webseite in einem Browser.

1. Wählen Sie die Erweiterung im Dashboard aus, und wählen Sie im Dropdown-Menü oben rechts die Option Neu laden aus.
    
    Die Dashboarderweiterung wird aktualisiert und auf ihren ursprünglichen Zustand zurückgesetzt.
2. Wenn das Neuladen der Erweiterung fehlschlägt und sie in einen nicht nutzbaren Zustand versetzt wird, versuchen Sie, die Erweiterung aus dem Dashboard zu entfernen und ihm erneut hinzuzufügen.

## Datensicherheit, vertrauenswürdige Tableau-Erweiterungen und netzwerkfähige Erweiterungen

Erweiterungen sind Webanwendungen, die es in zwei Standards gibt:

- _Vertrauenswürdige Tableau-Erweiterungen_ wurden speziell durch von Tableau verwaltete Hosts geprüft und bereitgestellt.Dazu gehören Erweiterungen, die von Tableau entwickelt und verwaltet werden, Erweiterungen, die von Tableau Exchange-Partnern erstellt und mit dem Erweiterungsprüfungs- und Hostdienst von Tableau bereitgestellt werden, sowie Erweiterungen innerhalb unseres alten Sandbox-Erweiterungshosts.
- _Netzwerkfähige Erweiterungen_ werden von einem Drittanbieterhost gehostet.Diese Erweiterungen ermöglichen es Entwicklern, die Bereitstellung ihrer Erweiterungen ohne die Vermittlung von Tableau zu verwalten.Dazu gehören Erweiterungen, die von Partnern direkt verwaltet werden, um einen besseren Produktionssupport zu bieten, sowie Erweiterungen, die in Ihrem lokalen Netzwerk gehostet und bereitgestellt werden, und Erweiterungen, die die Kommunikation mit Diensten von Drittanbietern außerhalb von Tableau erfordern.

Bevor Sie eine netzwerkfähige Erweiterung erlauben, stellen Sie sicher, dass der Entwickler und die hostende Website vertrauenswürdig sind.

Erweiterungen verwenden standardmäßig das HTTPS-Protokoll, das die Nutzung eines verschlüsselten Kanals für das Senden und Empfangen von Daten gewährleistet und einen gewissen Datenschutz und Sicherheit bietet.Weitere Informationen zur Datensicherheit bei Verwendung von Dashboarderweiterungen finden Sie unter [Sicherheit von Erweiterungen – Best Practices für die Bereitstellung](https://help.tableau.com/current/server/de-de/security_extensions.htm).

### Zulassen oder Verweigern einer netzwerkfähigen Erweiterung

Standardmäßig müssen netzwerkfähige Erweiterungen eine Ausführungsberechtigung anfordern.Dieses Berechtigungsdialogfeld enthält Informationen über den Drittanbieterserver, auf dem es gehostet wird, sowie über die Datenzugriffsebene, die für die Erweiterung erforderlich ist.Wir empfehlen Ihnen, diese Informationen zu lesen, bevor Sie die Ausführung einer Erweiterung zulassen.

Erweiterungen greifen in der Regel auf sichtbare Daten in einer Ansicht zu.Eine Erweiterung kann einen tieferen Datenzugriff in der Arbeitsmappe anfordern, wenn sie „Vollständigen Datenzugriff“ anfordert.Dies kann den Zugriff auf die vollständigen zugrunde liegenden Daten, Tabellen- und Feldnamen aus Datenquellen und Informationen über Datenquellenverbindungen umfassen.Bevor Sie die Ausführung der Erweiterung in der Arbeitsmappe zulassen, sollten Sie die im Dialogfeld für die Erweiterungsberechtigungen angegebenen Informationen überprüfen und entscheiden, ob Sie das Ausführen der Erweiterung und den Zugriff auf diese Daten zulassen oder verweigern möchten.

Wenn Sie ein Dashboard mit einer Erweiterung anzeigen, für die vollständiger Datenzugriff erforderlich ist, und dieser Zugriff nicht gewährt wird, wird anstelle der Erweiterung eine Meldung angezeigt.Wenn Sie der Erweiterung vertrauen und sie verwenden möchten, können Sie Berechtigungen zurücksetzen und die Ausführung der Erweiterung zulassen.

![Kontextmenü zum Zurücksetzen der Berechtigungen für eine Erweiterung auf einem Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_extension_reset_perms.png)

1. Wählen Sie die Erweiterung im Dashboard und dann im Dropdown-Menü oben rechts die Option Berechtigungen zurücksetzen aus.
2. Klicken Sie auf Zulassen, um die Ausführung der Erweiterung und den Datenzugriff zuzulassen, oder klicken Sie auf Verweigern, um die Ausführung der Erweiterung zu verhindern.

### Sicherstellen, dass JavaScript in Tableau Desktop aktiviert ist

Dashboarderweiterungen interagieren mit den Daten über die Tableau-Erweiterungs-API-Bibliothek, eine JavaScript-Bibliothek.Wenn Sie Erweiterungen verwenden möchten, stellen Sie sicher, dass JavaScript in den Sicherheitseinstellungen des Dashboards aktiviert ist:

Wählen Sie Hilfe > Einstellungen und Leistung > Sicherheit der Dashboard-Webansicht festlegen > JavaScript aktivieren.

## Sicherstellen, dass Erweiterungen in Tableau Cloud oder Tableau Server ausgeführt werden können

Sie können Erweiterungen zu den von Ihnen in Tableau Desktop veröffentlichten Arbeitsmappen oder direkt im Webdokument-Erstellungsmodus von Tableau Cloud und Tableau Server hinzufügen.Ein Tableau-Administrator muss die Ausführung von Erweiterungen auf einer Site zulassen und netzwerkfähige Erweiterungen einer Zulassungsliste hinzufügen.Administratoren sollten nur Erweiterungen zulassen, die Sie getestet und als vertrauenswürdig eingestuft haben.

Wenn Sie eine Dashboarderweiterung in Tableau Cloud oder Tableau Server verwenden möchten, weisen Sie Ihren Administrator zum [Verwalten von Dashboarderweiterungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm) oder [Verwalten von Dashboarderweiterungen in Tableau Server](https://help.tableau.com/current/server/de-de/dashboard_extensions_server.htm) an.

### Sicherstellen, dass die Erweiterung über Berechtigungen für den Zugriff auf die Arbeitsmappe oder Ansicht verfügt

Wenn Sie eine Arbeitsmappe veröffentlichen, die eine Erweiterung enthält, müssen Sie sicherstellen, dass die Erweiterung über Zugriff auf die in der Ansicht sichtbaren Daten verfügt.Die sichtbaren Daten werden auch als Zusammenfassungsdaten bezeichnet.Um diesen Zugriff in Tableau Server oder Tableau Cloud zu gewähren, stellen Sie sicher, dass die Arbeitsmappe oder Ansicht über die Berechtigung zum Herunterladen von Zusammenfassungsdatenverfügt.Die Erweiterung lädt Ihre Daten nicht herunter.Die Erweiterung erfordert lediglich eine Berechtigung, damit sie mit den Daten in der Ansicht interagieren kann.

Abhängig davon, ob Sie beim Veröffentlichen der Arbeitsmappe ausgewählt haben, dass Blätter als Registerkarten angezeigt werden sollen, legen Sie die Berechtigung zum Herunterladen von Zusammenfassungsdaten entweder auf der Arbeitsmappen- oder der Ansichtsebene fest.Wenn die Blätter nicht als Registerkarten angezeigt werden sollen, legen Sie die Berechtigung auf der Ansichtsebene fest.

Wenn Sie die Arbeitsmappe oder Ansicht in Tableau Public veröffentlichen, benötigt die Erweiterung auch Zugriff auf die sichtbaren Daten.Um die Berechtigung zu erteilen, öffnen Sie die Einstellungen und wählen Sie Zugriff erlaubenaus.

### Unterstützte Webbrowser für Sandbox-Erweiterungen

Sandbox-Erweiterungen können in allen von [Tableau Server](https://www.tableau.com/de-de/products/techspecs#server) und [Tableau Cloud](https://www.tableau.com/de-de/products/techspecs#online) unterstützten Browsern ausgeführt werden. Die einzige Ausnahme ist Internet Explorer 11.

### Unterstützte Versionen von Tableau Server für Sandbox-Erweiterungen

Sie können Sandbox-Erweiterungen in Tableau Server 2019.4 und höher verwenden.

## Unterstützung für von Drittanbietern und Tableau-Partnern erstellte Dashboard-Erweiterungen

Tableau bietet für Erweiterungen von Tableau-Partnern und Drittanbietern keinen direkten Support an.Wenn Sie jedoch Hilfe benötigen, gibt es einige Stellen, an denen Sie nach weiteren Informationen suchen können.

- Einige Partnerseiten auf Tableau Exchange weisen einen direkten **Support**\-Link auf, über den Sie Hilfe erhalten können.
- Kontaktieren Sie die Entwickler der Erweiterung über den Link **Entwickler-Website** in Tableau Exchange.

Bei Fragen zur Erweiterungs-API empfehlen wir Entwicklern, den [DataDev-Slack-Kanal](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) zu verwenden oder für die Erweiterungs-API [ein Problem auf GitHub einzureichen](https://github.com/tableau/extensions-api/issues).