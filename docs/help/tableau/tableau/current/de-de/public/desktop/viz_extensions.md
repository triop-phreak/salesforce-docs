---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6be08be0c4edfc09fd344a528883b21d47400a4bd47c6c077c2432ef0c98c68
title: Fügen Sie Ihrem Arbeitsblatt Visualisierungserweiterungen hinzu
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58b5b08c1c0cb5b5fd575f5a731c7bb2bcb6a86105e52a46a6cca74b9a697c8c
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Fügen Sie Ihrem Arbeitsblatt Visualisierungserweiterungen hinzu

Visualisierungserweiterungen sind Webanwendungen, die die nativen visuellen Funktionen von Tableau erweitern können.Visualisierungserweiterungen geben Benutzern die Möglichkeit, mit benutzerdefinierten Visualisierungstypen auf ihren Arbeitsblättern zu interagieren.

Tableau-Erweiterungen ergänzen die Funktionalität von Arbeitsblättern mit Hilfe von Webanwendungen, die von Tableau, Tableau-Partnern und Drittentwicklern in unserer Community erstellt wurden.Wenn Sie Entwickler sind und Ihre eigenen Erweiterungen erstellen möchten, lesen Sie die [Tableau-Erweiterungs-API-Dokumentation](https://tableau.github.io/extensions-api/) auf GitHub.

Eine Visualisierungserweiterung ist insofern mit einer [Dashboard-Erweiterung](https://help.tableau.com/current/pro/desktop/de-de/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) vergleichbar, dass es sich um eine Webanwendung handelt, die auf [Tableau Exchange](https://exchange.tableau.com/de-de/) gehostet wird.Der Unterschied zu einer Dashboard-Erweiterung besteht darin, dass Sie sie beim Erstellen der Visualisierung zu einem Arbeitsblatt hinzufügen, anstatt sie einem Dashboard als Objekt hinzuzufügen.

## Hinzufügen einer Visualisierungserweiterung zu einem Arbeitsblatt

Es gibt zwei Möglichkeiten, Ihrem Arbeitsblatt über die Markierungskarte eine Visualisierungserweiterung hinzuzufügen.Wenn Sie es bereits über Tableau Exchange heruntergeladen haben, können Sie sie als lokale Datei hinzufügen.Oder Sie können sie beim Erstellen Ihrer Visualisierung von Tableau Exchange herunterladen.

### Hinzufügen einer Visualisierungserweiterung als lokale Datei

Wenn Sie bereits eine Visualisierungserweiterung von Tableau Exchange ausgewählt und heruntergeladen haben, wird sie als .trex-Datei auf Ihrem Computer gespeichert.

1. Öffnen Sie ein Tableau-Arbeitsblatt und stellen Sie eine Verbindung zu Ihrer Datenquelle her.
2. Erweitern Sie in einem Arbeitsblatt auf der Karte „Markierungen“ das Dropdown-Menü „Markierungstyp“.
3. Wählen Sie unter „Visualisierungs-Erweiterungen“ die Option Erweiterung hinzufügen aus.  
      
    ![Dropdown-Menü der Markierungskarte mit der Option „Visualisierungserweiterungen“.](/tableau/current/de-de/public/desktop/de-de/Img/viz_ext_marks_AddExt.png)
4. Wählen Sie im angezeigten Dialogfeld „Erweiterung hinzufügen“ die Option Zugriff auf lokale Visualisierungserweiterungen.  
      
    ![Fügen Sie ein Erweiterungsdialogfeld mit der Option „Zugriff auf lokale Visualisierungserweiterungen“ hinzu.](/tableau/current/de-de/public/desktop/de-de/Img/viz_ext_addlocal.png)
5. Navigieren Sie zu der gespeicherten .trex-Datei und öffnen Sie sie.
6. Gewähren Sie der Visualisierungserweiterung auf Aufforderung Zugriff (oder keinen Zugriff) auf die Daten in der Arbeitsmappe.

Die Visualisierungserweiterung wird in der Ansicht geladen und der Markierungstyp ändert sich in den Namen der Visualisierungserweiterung.

### Hinzufügen einer Visualisierungserweiterung beim Erstellen Ihrer Visualisierung

Wenn Sie noch keine Visualisierungserweiterung ausgewählt und heruntergeladen haben, können Sie dies während der Erstellung einer Visualisierung tun.

1. Öffnen Sie ein Tableau-Arbeitsblatt und stellen Sie eine Verbindung zu Ihrer Datenquelle her.
2. Erweitern Sie in einem Arbeitsblatt auf der Karte „Markierungen“ das Dropdown-Menü „Markierungstyp“.
3. Wählen Sie unter „Visualisierungs-Erweiterungen“ die Option Erweiterung hinzufügen aus.  
      
    ![Dropdown-Menü der Markierungskarte mit der Option „Visualisierungserweiterungen“.](/tableau/current/de-de/public/desktop/de-de/Img/viz_ext_marks_AddExt.png)
4. Wählen Sie im angezeigten Dialogfeld „Erweiterung hinzufügen“ die Visualisierungserweiterung aus, die Sie in Ihr Arbeitsblatt laden möchten.In diesem Beispiel laden wir ein von Tableau erstelltes Sankey-Diagramm.  
      
    ![Fügen Sie ein Dialogfeld „Erweiterung“ hinzu, um nach einer Erweiterung aus Tableau Exchange zu suchen und diese hinzuzufügen.](/tableau/current/de-de/public/desktop/de-de/Img/viz_ext_addext.png)
5. Gewähren Sie der Visualisierungserweiterung auf Aufforderung Zugriff (oder keinen Zugriff) auf die Daten in der Arbeitsmappe.Weitere Informationen finden Sie unter „Datensicherheit, netzwerkfähige und Sandboxed-Erweiterungen“.
6. Wählen Sie Öffnen aus.  
      
    ![Tableau Exchange-Beschreibungsseite für das Sankey-Diagramm, entwickelt von Tableau.\]](Img/viz_ext_exchange.png)

Die Visualisierungserweiterung wird in der Ansicht geladen und der Markierungstyp ändert sich in den Namen der Visualisierungserweiterung.  
  
![Dropdown-Menü der Markierungskarte mit der vergrößerten Sankey-Erweiterung im Abschnitt „Visualisierungserweiterungen“.](/tableau/current/de-de/public/desktop/de-de/Img/viz_ext_add_sankey.png)

## Verwenden Sie die Karte „Markierungen“, um Ihre Markierungen zu kodieren

Ziehen Sie Felder auf die Kodierungsfelder auf der Markierungskarte, um die Visualisierung zu erstellen. Die Markierungskodierungsfelder und Formatierungsoptionen werden vom Entwickler festgelegt.Informationen zur Visualisierungserweiterung, die Sie laden, finden Sie in der Erweiterungsbeschreibung auf Tableau Exchange.

Um die Sankey-Erweiterung zu nutzen, folgen Sie diesen Kodierungsanweisungen:

Die Sankey-Erweiterung ist so aufgebaut, dass sie erweiterungsspezifische Kodierung für **Ebenen** und **Links** verwendet.Diese können mit den integrierten Markierungskodierungsfeldern „Tooltip“ und „Details“ verwendet werden, um den Sankey auf dem Arbeitsblatt zu erstellen.

- **Ebene** - Sankey-Ebenen stellen die kategorischen Dimensionen dar, die durch den Sankey verknüpft sind.In dieser Erweiterung können Sie bis zu 5 diskrete Dimensionen als Ebenen einschließen.
- **Verknüpfung** - Sankey-Links verbinden die Kategorien über Sankey hinweg.Diese Kodierung bestimmt die Breite jedes Links anhand eines numerischen Maßes.

## Verwalten von Arbeitsmappenerweiterungen

Ab Tableau 2026.2 können Sie alle Erweiterungen, die in Ihrer Arbeitsmappe verwendet werden, von einer einzigen Stelle aus anzeigen, löschen oder ersetzen.

So verwalten Sie Ihre Erweiterungen:

1. Wählen Sie in der Symbolleiste Analyse und dann Arbeitsmappenerweiterungen verwalten aus.  
      
    ![Ein Dropdown-Menü „Analyse“ mit verschiedenen Einstellungen und einer hervorgehobenen Option „Arbeitsmappenerweiterungen verwalten“.](/tableau/current/de-de/public/desktop/de-de/Img/vizext_manageextensions.png)
2. Wählen Sie im Dialogfeld Arbeitsmappenerweiterungen verwalten die Erweiterung aus, die Sie verwenden möchten.  
      
    ![Ein Dialogfenster „Arbeitsmappenerweiterungen verwalten“, in dem Details zu der ausgewählten Erweiterung „Sankey“ angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/vizext_manageextension_dialog.png)
3. Wählen Sie eine der folgenden Aktionen aus:
    
    **Die Erweiterung löschen**: Wählen Sie Löschen aus, um die Erweiterung aus Ihrer Arbeitsmappe zu entfernen.Im Dialogfeld „Arbeitsmappenerweiterungen“ können Sie sehen, wo die Erweiterung derzeit verwendet wird.Wenn Sie eine Erweiterung löschen, wird sie auch aus allen Arbeitsblättern, Dashboards und Storys entfernt.Visualisierungen, die die Erweiterung verwenden, schalten auf der Markierungskarte zu dem Markierungstyp „Automatisch“ um.
    
    **Die Erweiterung ersetzen:** Wählen Sie Ersetzen aus, um zu einer anderen Erweiterung zu wechseln.Wählen Sie die Erweiterung aus, zu der Sie wechseln möchten, und klicken Sie dann auf Bestätigen.Beim Ersetzen einer Erweiterung wird jede Instanz der Erweiterung in der gesamten Arbeitsmappe ersetzt.Tableau versucht, Ihre Einstellungen so weit wie möglich beizubehalten, aber die Einstellungen können je nach Erweiterung oder Version unterschiedlich sein.
4. Wenn Sie mit den Änderungen fertig sind, klicken Sie auf OK.

Hinweis: Wenn Ihre Arbeitsmappe keine Erweiterungen enthält, wird im Dialogfeld die Meldung „Keine Erweiterungen in dieser Arbeitsmappe“ angezeigt.

## Sicherstellen, dass Erweiterungen in Tableau Cloud zulässig sind

Wenn Sie keine Visualisierungserweiterung hinzufügen können, überprüfen Sie, ob Erweiterungen auf Ihrer Site zugelassen sind.Ein Tableau-Administrator muss die Ausführung von Erweiterungen auf einer Site zulassen und netzwerkfähige Erweiterungen einer Zulassungsliste hinzufügen.Administratoren sollten nur Erweiterungen zulassen, die Sie getestet und als vertrauenswürdig eingestuft haben.

Weitere Informationen zum Hinzufügen netzwerkfähiger Erweiterungen zu einer Zulassungsliste finden Sie unter [Tableau-Hilfe: Ändern der Standardeinstellungen für eine Website.](https://help.tableau.com/current/server/de-de/dashboard_extensions_server.htm#change-the-default-settings-for-a-site)

### Datensicherheit, vertrauenswürdige Tableau-Erweiterungen und netzwerkfähige Erweiterungen

Erweiterungen sind Webanwendungen, die es in zwei Standards gibt:

- _Vertrauenswürdige Tableau-Erweiterungen_ wurden speziell durch von Tableau verwaltete Hosts geprüft und bereitgestellt.Dazu gehören Erweiterungen, die von Tableau entwickelt und verwaltet werden, Erweiterungen, die von Tableau Exchange-Partnern erstellt und mit dem Erweiterungsprüfungs- und Hostdienst von Tableau bereitgestellt werden, sowie Erweiterungen innerhalb unseres alten Sandbox-Erweiterungshosts.
- _Netzwerkfähige Erweiterungen_ werden von einem Drittanbieterhost gehostet.Diese Erweiterungen ermöglichen es Entwicklern, die Bereitstellung ihrer Erweiterungen ohne die Vermittlung von Tableau zu verwalten.Dazu gehören Erweiterungen, die von Partnern direkt verwaltet werden, um einen besseren Produktionssupport zu bieten, sowie Erweiterungen, die in Ihrem lokalen Netzwerk gehostet und bereitgestellt werden, und Erweiterungen, die die Kommunikation mit Diensten von Drittanbietern außerhalb von Tableau erfordern.

Bevor Sie eine netzwerkfähige Erweiterung erlauben, stellen Sie sicher, dass der Entwickler und die hostende Website vertrauenswürdig sind.Informationen zu der URL, unter der die Erweiterung gehostet wird, und dazu, welche Art von Datenzugriff der Entwickler anfordert, finden Sie im Dialogfeld Arbeitsmappenerweiterungen verwalten.  
  
![Ein Dialogfenster „Arbeitsmappenerweiterungen verwalten“, in dem der Abschnitt „Details“ zu einer hervorgehobenen Erweiterung angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/vizext_manageextension_dialog_magnified.png)

Erweiterungen verwenden standardmäßig das HTTPS-Protokoll, das die Nutzung eines verschlüsselten Kanals für das Senden und Empfangen von Daten gewährleistet und einen gewissen Datenschutz und Sicherheit bietet.Weitere Informationen zur Datensicherheit bei Verwendung von Erweiterungen finden Sie unter [Sicherheit von Erweiterungen – Best Practices für die Bereitstellung](https://help.tableau.com/current/server/de-de/security_extensions.htm).

### Zulassen oder Verweigern einer netzwerkfähigen Erweiterung

Standardmäßig müssen netzwerkfähige Erweiterungen eine Ausführungsberechtigung anfordern.Dieses Berechtigungsdialogfeld enthält Informationen über den Drittanbieterserver, auf dem es gehostet wird, sowie über die Datenzugriffsebene, die für die Erweiterung erforderlich ist.Wir empfehlen Ihnen, diese Informationen zu lesen, bevor Sie die Ausführung einer Erweiterung zulassen.

Erweiterungen greifen in der Regel auf sichtbare Daten in einer Ansicht zu.Eine Erweiterung kann einen tieferen Datenzugriff in der Arbeitsmappe anfordern, wenn sie „Vollständigen Datenzugriff“ anfordert.Dies kann den Zugriff auf die vollständigen zugrunde liegenden Daten, Tabellen- und Feldnamen aus Datenquellen und Informationen über Datenquellenverbindungen umfassen.Bevor Sie die Ausführung der Erweiterung in der Arbeitsmappe zulassen, sollten Sie die im Dialogfeld für die Erweiterungsberechtigungen angegebenen Informationen überprüfen und entscheiden, ob Sie das Ausführen der Erweiterung und den Zugriff auf diese Daten zulassen oder verweigern möchten.

### Zurücksetzen das Datenzugriffs für Ihre netzwerkfähige Erweiterung

Wenn Sie im Dialogfeld „Berechtigung für die Erweiterung“ Verweigern statt Zulassen auswählen, wird die Erweiterung nicht in Ihr Arbeitsblatt geladen.Wenn Sie der Erweiterung vertrauen und den Zugriff zulassen möchten, können Sie die Berechtigungen zurücksetzen, indem Sie dieselbe Visualisierungserweiterung erneut in die Arbeitsmappe einfügen, wodurch das Dialogfeld mit der Berechtigungsaufforderung neu geladen wird.

### Sicherstellen, dass die Erweiterung über Berechtigungen für den Zugriff auf die Arbeitsmappe oder Ansicht verfügt

Wenn Sie eine Arbeitsmappe veröffentlichen, die eine Erweiterung enthält, müssen Sie sicherstellen, dass die Erweiterung über Zugriff auf die in der Ansicht sichtbaren Daten verfügt.Die sichtbaren Daten werden auch als Zusammenfassungsdaten bezeichnet.Um diesen Zugriff in Tableau Server oder Tableau Cloud zu gewähren, stellen Sie sicher, dass die Arbeitsmappe oder Ansicht über die Berechtigung zum Herunterladen von Zusammenfassungsdatenverfügt.Die Erweiterung lädt Ihre Daten nicht herunter.Die Erweiterung erfordert lediglich eine Berechtigung, damit sie mit den Daten in der Ansicht interagieren kann.

Abhängig davon, ob Sie beim Veröffentlichen der Arbeitsmappe ausgewählt haben, dass Blätter als Registerkarten angezeigt werden sollen, legen Sie die Berechtigung zum Herunterladen von Zusammenfassungsdaten entweder auf der Arbeitsmappen- oder der Ansichtsebene fest.Wenn die Blätter nicht als Registerkarten angezeigt werden sollen, legen Sie die Berechtigung auf der Ansichtsebene fest.

Wenn Sie die Arbeitsmappe oder Ansicht in Tableau Public veröffentlichen, benötigt die Erweiterung auch Zugriff auf die sichtbaren Daten.Um die Berechtigung zu erteilen, öffnen Sie die Einstellungen und wählen Sie Zugriff erlaubenaus.

## Sicherstellen, dass JavaScript in Tableau Desktop aktiviert ist

Visualisierungserweiterungen interagieren mit den Daten über die Tableau-Erweiterungs-API-Bibliothek, eine JavaScript-Bibliothek.Wenn Sie Erweiterungen verwenden möchten, stellen Sie sicher, dass JavaScript in den Sicherheitseinstellungen aktiviert ist:

Wählen Sie Hilfe > Einstellungen und Leistung > Sicherheit der Dashboard-Webansicht festlegen > JavaScript aktivieren.

## Unterstützung für Visualisierungserweiterungen von Drittanbietern und Tableau-Partnern

Von Drittanbietern und Tableau-Partnern erstellte Erweiterungen werden von Tableau nicht direkt unterstützt.Wenn Sie jedoch Hilfe benötigen, stellen einige Erweiterungsentwickler einen Link zur Entwicklerwebsite zur Verfügung, auf der Sie Support anfordern können.

So erhalten Sie Hilfe:

1. Suchen Sie nach dem Link der Entwickler-Website im Dialogfeld Arbeitsmappenerweiterung verwalten oder auf der Beschreibungsseite der Erweiterung in Tableau Exchange.
2. Suchen Sie die ID und die Version der Erweiterung im Dialogfeld Arbeitsmappenerweiterung verwalten.Die Angabe dieser Details für den Entwickler ist für die Fehlerbehebung unerlässlich, da sie bestätigen, ob eine veraltete Version verwendet wird, und dabei helfen, die Ursache des Problems zu lokalisieren.
3. Kontaktieren Sie den Entwickler der Erweiterung direkt über die Entwickler-Website.

Bei Fragen zur Erweiterungs-API empfehlen wir Entwicklern, den [DataDev-Slack-Kanal](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) zu verwenden oder für die Erweiterungs-API [ein Problem auf GitHub einzureichen](https://github.com/tableau/extensions-api/issues).