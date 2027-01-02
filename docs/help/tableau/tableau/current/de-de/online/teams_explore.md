---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4e3678f1fee89e61e4591945e3889d680a9e8da1881e547e43d08c9d13403b9
title: Zugriff auf Tableau-Inhalte in Microsoft 365
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/de-de/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14218026ae8ffaaa5228af0caeea167dd5f806eb6eae3261ce0b06399abc2d5c
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Zugriff auf Tableau-Inhalte in Microsoft 365

Die Tableau-App für Microsoft 365 ist in Teams, Word und PowerPoint verfügbar.Mit der App für Microsoft Teams können Sie mit Ansichten (Visualisierungen) und Metriken interagieren und diese in Nachrichten, Channels und Meetings freigeben.Mit den Add-Ins für Word und PowerPoint können Sie Ihren Dokumenten und Folien Momentaufnahmen von Ansichten und Metriken hinzufügen und diese Momentaufnahmen aktualisieren, um sie auf dem neuesten Stand zu halten.Mit dem Excel-Add-In können Sie Daten aus Tableau-Ansichten und veröffentlichten Datenquellen in ein Arbeitsblatt exportieren, dieses je nach Bedarf aktualisieren und die Excel-Daten wieder in Tableau Cloud veröffentlichen.

Damit die Tableau-App in Microsoft 365 verfügbar ist, muss Ihr Administrator sie bereitstellen und mit Ihrer Tableau-Site verbinden.Informationen über das Installieren der Tableau-App als Admin finden Sie unter [Einrichten der Tableau-App für Microsoft 365](https://help.tableau.com/current/online/de-de/teams_set_up.htm).

Hinweis: Wenn Sie die Sprache in Tableau oder Microsoft 365 auf eine andere von Tableau unterstützte Sprache als Englisch (USA) eingestellt haben, wird möglicherweise Text in Englisch angezeigt, der nicht lokalisiert ist.

## Verwenden der Teams-App

Wenn Ihr Administrator die App nicht vorab für Sie installiert, sondern für Ihre Organisation bereitgestellt hat, können Sie die App selbst installieren.Informationen dazu finden Sie unter [Hinzufügen einer App zu Microsoft Teams](https://support.microsoft.com/de-de/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) in der Microsoft Teams-Dokumentation.

Die Teams App verfügt über drei Registerkarten: „Tableau“, „Pulse“ und „Konfiguration“.Auf der Registerkarte „Tableau“ werden die Ansichten angezeigt, die Sie als Favoriten hinzugefügt haben.Die Registerkarte „Pulse“ zeigt die Metriken an, denen Sie folgen, sowie eine Zusammenfassung der Erkenntnisse zu diesen Metriken.Beachten Sie, dass die Registerkarte „Pulse“ nur für Tableau Cloud-Sites angezeigt wird.Auf der Registerkarte „Konfiguration“ können Sie die Site festlegen, die Microsoft Teams überprüfen soll, wenn Sie nach Inhalten suchen, sowie – wenn Sie ein Tableau-Administrator sind – Site-Konfigurationen hinzufügen und entfernen.

Wenn Sie keine favorisierten Ansichten oder verfolgten Metriken haben, werden keine Inhalte in der App angezeigt.Melden Sie sich direkt bei Ihrer Tableau-Site an, um Ansichten als Favoriten hinzuzufügen und Metriken zu verfolgen.Weitere Informationen finden Sie unter [Markieren von Favoriten](https://help.tableau.com/current/pro/desktop/de-de/favorites.htm) und [Metriken verfolgen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#follow-metrics).Auch wenn es möglich ist, Inhalte anderer Typen als Favoriten hinzuzufügen, werden außer Ansichten keine Ihrer favorisierten Inhalte in der Tableau-App angezeigt.Wenn Sie alle Ansichten in einer Arbeitsmappe anzeigen möchten, fügen Sie jede einzelne Ansicht Ihren Favoriten hinzu.

### Erkunden der Inhalte in Teams

Klicken Sie auf der Registerkarte „Tableau“ oder „Pulse“ auf die Karte für eine Ansicht oder Metrik, um die vollständige interaktive Version zu öffnen.Die interaktive Ansicht oder Metrik erlaubt es Ihnen, mehr Details zu den Daten anzuzeigen und die Daten basierend auf verschiedenen Dimensionen oder Zeitbereichen zu filtern.

#### Suchen nach Inhalten

Wenn Sie den Namen einer Ansicht oder Metrik kennen, können Sie danach in der Tableau-App suchen.Sie können auch die URL für eine Ansicht in die Suchleiste eingeben, um auf bestimmte Inhalte oder benutzerdefinierte Ansichten zuzugreifen.

1. Klicken Sie auf der Registerkarte „Tableau“ oder „Pulse“ auf das Suchsymbol.
    
    ![Einstiegspunkt für die Suche in der Tableau-App](/tableau/current/de-de/online/de-de/Img/teams_app_search.png)
2. Geben Sie den Namen der Ansicht oder Metrik ein.
3. Klicken Sie auf die Schaltfläche „Öffnen“ neben dem Namen der Ansicht oder Metrik, um zu der interaktiven Version zu gelangen.

#### Verfolgen einer Metrik

Jede Metrik stellt einen eindeutigen Satz von Filtern dar.Wenn Sie eine vorhandene Metrik filtern, erstellen Sie dadurch eine neue Metrik, sofern noch keine Metrik mit diesen Filtern vorhanden ist.Folgen Sie der neuen Metrik, damit sie auf Ihrer Registerkarte „Pulse“ und in Ihrer Erkenntniszusammenfassung angezeigt wird.

1. Wählen Sie das Symbol „Folgen“ (d.h. Sie abonnieren diese Metrik) für eine Metrik aus.
    
    ![Symbol „Folgen“ für eine Metrik](/tableau/current/de-de/online/de-de/Img/teams_app_follow.png)
    
    Sie können das Verfolgen der Metrik wieder aufheben, indem Sie erneut auf die Schaltfläche klicken.

#### Freigeben von Inhalten

1. Klicken Sie in einer Ansicht oder einer Metrik auf das Symbol zum Freigeben.
    
    ![Symbol zum Freigeben](/tableau/current/de-de/online/de-de/Img/teams_app_share.png)
2. Wählen Sie die Person, den Gruppenchat oder Channel aus, für die bzw. für den der Inhalt freigegeben werden soll.
3. Wählen Sie Freigeben aus.

#### Wechseln zwischen Sites

1. Wählen Sie auf der Registerkarte „Tableau“ oder „Pulse“ den Site-Namen aus dem Breadcrumb-Menü aus.Wenn mehr als eine Site mit der Tableau-App verbunden ist, wird eine Liste der Sites angezeigt.
    
    ![Optionen für das Wechseln der Site](/tableau/current/de-de/online/de-de/Img/teams_app_switch_site.png)
2. Wählen Sie die Site aus, zu der Sie wechseln möchten.

### Hinzufügen von Tableau-Inhalten zu Channels und Meetings

#### Anheften von Inhalten in einer Channel-Registerkarte

1. Wählen Sie in dem Channel, an den Sie Tableau-Inhalte anheften möchten, das Plussymbol + aus, um eine Registerkarte hinzuzufügen.
    
    ![Optionen für das Hinzufügen einer Channel-Registerkarte](/tableau/current/de-de/online/de-de/Img/teams_app_channel_tab.png)
2. Wählen Sie die Tableau-App in der Liste der Anwendungen aus.
3. Wählen Sie den Inhalt aus, den Sie anheften möchten.Wenn Sie eine benutzerdefinierte Ansicht anheften möchten, klicken Sie auf die Schaltfläche zum Suchen, und geben Sie die Ansichts-URL ein.Sie können pro Registerkarte eine Ansicht und bis zu fünf Metriken anheften.Wenn Sie mehr Tableau-Inhalte anheften möchten, müssen Sie eine zweite Registerkarte hinzufügen.
    
    ![Tableau-Ansichten und -Metriken zum Anheften](/tableau/current/de-de/online/de-de/Img/teams_app_pin_content.png)
4. Wählen Sie Speichern aus.
5. Optional: Sie können die Registerkarte auch umbenennen, indem Sie in der Registerkarte das Dropdown-Menü auswählen und dann auf Umbenennen klicken.
    
    ![Optiknen für das Umbenennen in der Registerkarte „Tableau“](/tableau/current/de-de/online/de-de/Img/teams_app_rename_tab.png)

#### Hinzufügen von Tableau-Inhalten zu einem Meeting

Sie müssen zuerst ein Meeting erstellen und dann Tableau-Inhalte hinzufügen.Während der Erstellung eines Meetings können Sie keine Drittanbieter-Apps hinzufügen.

1. Suchen Sie in der Kalender-App das Meeting, dem Sie Tableau-Inhalte hinzufügen möchten, und wählen Sie dann Bearbeiten aus.
2. Klicken Sie auf Weitere Optionen.
3. Wählen Sie in der Symbolleiste Apps aus.
4. Wählen Sie die Tableau-App in der Liste der Anwendungen aus.
5. Wählen Sie den Inhalt aus, den Sie anheften möchten.
6. Wählen Sie Speichern aus.
7. Speichern Sie die Änderungen an dem Meeting.
8. Nachdem Sie das Meeting gestartet haben, wählen Sie die Registerkarte „Tableau“ aus.Dadurch wird der Tableau-Inhalt in einem Seitenbereich geöffnet, der nur für Sie sichtbar ist.
9. Klicken Sie im Seitenbereich auf die Schaltfläche „Für Teilnehmer freigeben“.Dadurch wird der Inhalt für andere Teilnehmer des Meetings sichtbar.Beachten Sie, dass die Inhalte, die Sie freigeben, anderen so angezeigt werden, wie Sie sie sehen (also ähnlich wie bei einer Bildschirmfreigabe).Wenn die Daten über Sicherheit auf Zeilenebene verfügen, kann jeder Teilnehmer in dem Meeting Ihre Ansicht der Daten sehen.

### Freigeben von Tableau-Inhalten in Nachrichten

Wenn Sie die URL für eine Ansicht oder Metrik kennen, können Sie diese Inhalte schnell freigeben, indem Sie die URL in eine Nachricht einfügen.Die Tableau-Nachrichtenerweiterung verwandelt den Link in eine Karte, auf der der Titel und eine Miniaturansicht des Inhalts zu sehen sind und eine Schaltfläche die Möglichkeit bietet, die vollständige interaktive Ansicht oder Metrik zu öffnen.Wenn Sie die URL des Inhalts, den Sie senden möchten, nicht kennen, können Sie nach Inhalten suchen, die Sie freigeben möchten.

1. Klicken Sie in einer Nachricht auf das Plussysmbol + (Aktionen und Apps).
2. Wählen Sie die Tableau-App aus.
3. Suchen Sie in Ihrer Tableau-Site nach der Ansicht oder Metrik, die Sie freigeben möchten.
4. Wählen Sie die gewünschte Ansicht oder Metrik aus.Bis die Karte für diesen Inhalt generiert ist, dauert es einen Moment.
    
    ![Metrikkarte in einer Teams-Nachricht](/tableau/current/de-de/online/de-de/Img/teams_app_metric.png)
5. Senden Sie die Nachricht.

### Erhalt von Tableau Pulse-Zusammenfassungen und -Benachrichtigungen

Wenn Sie Metriken in Tableau Pulse folgen, erhalten Sie Zusammenfassungen sowie etwaige Benachrichtigungen zu diesen Metriken.Diese Zusammenfassungen und Benachrichtigungen werden in Chat-Nachrichten von der Tableau-App gesendet, und diese Nachrichten werden auch auf der Registerkarte „Aktivität“ in der Tableau-App angezeigt.

Ihre Tableau Pulse-Zusammenfassungen konfigurieren Sie auf Ihrer Tableau Cloud-Site, nicht in der Teams-App.Die Konfiguration von Ihrer Tableau-Site wird auf alle Channels übertragen, über die Sie Zusammenfassungen erhalten.

- Wie Metriken in einer Zusammenfassung sortiert werden, erfahren Sie unter [Anpassen Ihrer Homepage und der Zusammenfassungen](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#Grouping).
- Wie Sie anpassen, wie häufig eine Zusammenfassung gesendet werden soll, oder dass nur bevorzugte Metriken in einer Zusammenfassung angezeigt werden sollen, oder wie eine Zusammenfassung deaktiviert wird, lesen Sie [Verwalten Ihrer Tableau Pulse-Zusammenfassung](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm#manage-digest).
- Informationen über das Deaktivieren von Benachrichtigungen für bestimmte Metriken finden Sie unter [Ausschalten von Warnmeldungen für eine Metrik](https://help.tableau.com/current/online/de-de/pulse_alerts.htm#turn-off).

Die Zusammenfassung enthält bis zu 10 der Metriken, denen Sie folgen.Wenn Sie mehr als 10 Metriken folgen, wechseln Sie in der Tableau-App auf die Registerkarte „Pulse“, um alle Ihre Metriken anzuzeigen.

## Verwenden der Add-Ins für Word und PowerPoint

Das Tableau-Add-In wird in Microsoft Word und PowerPoint auf der Registerkarte „Start“ angezeigt.Informationen zum Zugreifen auf ein Add-In finden Sie unter [Beginnen mit der Verwendung Ihres Office-Add-Ins](https://support.microsoft.com/de-de/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) in der Microsoft-Dokumentation.Damit die Tableau-App für Sie verfügbar ist, muss Ihr Microsoft 365-Administrator sie zuerst bereitstellen und mit einer Tableau-Site verbinden.

### Hinzufügen einer Visualisierung oder Metrik zu Dokumenten und Folien

Mit dem Tableau-Add-in können Sie Ihren Dokumenten und Folien einen Bild-Snapshot einer Visualisierung oder Metrik hinzufügen.Hinweis: Tableau Pulse-Metriken sind ausschließlich für Tableau Cloud verfügbar.

Diese Bilder zeigen den Zeitpunkt an, zu dem sie hinzugefügt wurden, und den Benutzer, der sie hinzugefügt hat, und das Bild enthält Links zu den Inhalten in Tableau Cloud oder Tableau Server.Das Bild ist für alle Benutzer gleich. Wenn also Sicherheit auf Zeilenebene auf die Daten angewendet wird, zeigt das Bild die Ansicht der Daten an, die spezifisch für den Benutzer ist, der das Bild hinzugefügt hat.Wenn andere Benutzer den Bildlink in Tableau Cloud oder Tableau Server öffnen, sehen diese die interaktive Ansicht oder Metrik mit ihren angewendeten Anmeldeinformationen.

1. Wählen Sie auf der Registerkarte „Start“ das Tableau Add-In aus.
2. Wählen Sie Visualisierungsbild einfügen oder Pulse-Bild einfügen.
    
    ![Optionen zum Einfügen einer Visualisierung oder Metrik für das Microsoft 365-Add-In](/tableau/current/de-de/online/de-de/Img/microsoft_365_add_in.png)
3. Suchen Sie entweder nach dem Namen der Ansicht oder Metrik, die Sie hinzufügen möchten, oder wählen Sie eine Option aus Ihren bevorzugten Ansichten oder gefolgten Metriken aus.
4. Wählen Sie in der Vorschau der Ansicht oder Metrik Bild einfügen aus.

Wenn Sie über die Tableau-Site-URL des Inhalts verfügen, den Sie hinzufügen möchten, können Sie stattdessen Inhalt aus URL einfügen auswählen.

#### Verwenden einer benutzerdefinierten Ansicht zum Anzeigen gefilterter Daten

Wenn Sie eine gefilterte Ansicht der Daten hinzufügen möchten, fügen Sie eine benutzerdefinierte Ansicht ein.

1. Öffnen Sie die Ansicht in Tableau Server oder Tableau Cloud.
2. Filtern Sie die Ansicht, um die Daten anzuzeigen, die Sie in den Snapshot einbeziehen möchten, und erstellen Sie dann eine benutzerdefinierte Ansicht.Weitere Informationen finden Sie unter [Verwenden von benutzerdefinierten Ansichten](https://help.tableau.com/current/server/de-de/customview.htm).
3. Öffnen Sie das Tableau-Add-In in Word oder PowerPoint.
4. Wählen Sie Inhalt aus URL einfügen aus und fügen Sie dann die URL für die benutzerdefinierte Ansicht ein.

### Aktualisieren einer Visualisierung oder Metrik

Das Bild ist eine Momentaufnahme, die zum Zeitpunkt des Hinzufügens erstellt wurde.Wenn das Bild nicht mehr die neuesten Daten darstellt, aktualisieren Sie es.

1. Wählen Sie auf der Registerkarte „Start“ das Tableau Add-In aus.
2. Wählen Sie Daten aktualisieren aus.Das Tableau-Add-In identifiziert alle Tableau-Bilder in Ihrem Dokument oder auf Ihren Folien.
3. Wählen Sie den Inhalt aus, den Sie aktualisieren möchten, und dann Ausgewählte aktualisieren aus.

## Verwenden des Excel-Add-Ins

Mit dem Tableau-Add-in für Microsoft Excel können Sie Daten zwischen Tableau und Ihren Arbeitsmappen verschieben.Sie können Daten aus Tableau-Ansichten und veröffentlichten Datenquellen in ein Arbeitsblatt abrufen, je nach Bedarf aktualisieren und die Excel-Daten wieder in Tableau Cloud veröffentlichen.

Das Add-In wird in Microsoft Excel auf der Registerkarte „Start“ angezeigt und in einem Aufgabenbereich geöffnet – genau wie bei den Add-Ins für Word und PowerPoint.

Hinweis: Das Importieren von Daten in Excel und das Veröffentlichen von Excel-Daten werden in Tableau Cloud unterstützt.Das Veröffentlichen in Tableau Cloud aus Excel wird in Tableau Server nicht unterstützt.

Wählen Sie dazu als Erstes auf der Registerkarte „Start“ das Tableau Add-In aus, wählen Sie Ihre Tableau-Site aus, und wählen Sie dann, ob Sie Daten aus Tableau importieren oder Ihre Excel-Daten nach Tableau Cloud exportieren möchten.

### Importieren von Daten aus Tableau

1. Öffnen Sie Excel, und wählen Sie auf der Registerkarte „Start“ das Tableau Add-In aus, um den Aufgabenbereich zu öffnen.
2. Wählen Sie Ihre Tableau-Site aus.
3. Wählen Sie einen Datenquellentyp aus.

Es gibt zwei Importpfade:

**Importe aus veröffentlichten Datenquellen** bieten einen kompletten Abfrage-Generator mit Feldauswahl- und Aggregations-Steuerelementen.

**Importe aus Tableau-Ansichten und URLs** bringen die Daten unverändert und ohne zusätzliche Filterung ein.

#### Aus einem Arbeitsblatt oder einer Ansicht

1. Suchen Sie anhand des Namens, oder fügen Sie eine URL ein.
2. Zeigen Sie eine Vorschau der Daten an.
3. Wählen Sie aus, welche Zeilen importiert werden sollen.

Importe unterliegen den standardmäßigen Beschränkungen für Excel-Arbeitsblätter.Daten, die über dieses Beschränkungen hinausgehen, werden abgeschnitten.Weitere Informationen zu Beschränkungen für Excel-Arbeitsblätter finden Sie unter [Spezifikationen und Beschränkungen in Excel](https://support.microsoft.com/de-de/excel/excel-specifications-and-limits).

Zu den Zeilenoptionen gehören:

- Automatisch an Kapazität anpassen – Aufgefüllt wird bis zu den standardmäßigen Beschränkungen für Excel-Arbeitsblätter.
- Erste N Zeilen
- Letzte N Zeilen

**Hinweis**: Dashboards geben nur ihr erstes Blatt für einen Import frei.Um ein bestimmtes Arbeitsblatt zu importieren, navigieren Sie stattdessen direkt zu diesem Arbeitsblatt.

#### Von einer URL

1. Fügen Sie die URL ein, und klicken Sie auf Suchen.
2. Zeigen Sie eine Vorschau der Daten an, und wählen Sie dann Daten aus Tableau importieren aus.
3. Klicken Sie auf OK , um den Vorgang zu bestätigen.

#### Aus einer veröffentlichten Datenquelle

1. Vergewissern Sie sich, dass die Quelle mit dem Tag `Excel` gekennzeichnet ist.Nur mit Tags versehene Quellen werden angezeigt.
2. Wählen Sie die Quelle aus, und klicken Sie auf Neue Abfrage erstellen.
3. Wählen Sie Felder mithilfe der Feldauswahl (Alle auswählen oder Keine auswählen) aus.
4. Aktivieren Sie optional Daten disaggregieren für Details auf Zeilenebene.Dies kann einige Zeit dauern oder eine Zeitüberschreitung verursachen, und sobald eine Aggregation angewendet wurde, steht Disaggregation nicht mehr zur Verfügung.
5. Passen Sie die Feldtypen und die Aggregation je nach Bedarf an.
6. Wählen Sie Import konfigurieren aus.
7. Zeigen Sie eine Vorschau an, und wählen Sie dann Daten aus Tableau importieren aus.

Große Sätze mit Feldern können eine Kürzungswarnung auslösen.Wenn dies geschieht, erstellen Sie eine kleinere veröffentlichte Datenquelle, die nur die Felder enthält, die Sie benötigen.

#### Verwalten großer Importe

Da die standardmäßigen Excel-Beschränkungen breit umfassend gelten, filtern Sie Ihre Felder in Tableau, kürzen Sie Felder oder verwenden Sie eine Aggregation anstelle von Details auf Zeilenebene, um innerhalb der Beschränkungen zu bleiben.

Kennzahlen erhalten Standardaggregationen gemäß der von Ihnen getroffenen Auswahl in der Feldauswahl, es sei denn, Sie wählen zuerst die Disaggregation aus.

Große Datensätze werden in inkrementellen Segmenten anstatt über eine einzige große Anforderung aktualisiert, wodurch Zeitüberschreitungen vermieden werden. Der Fortschritt ist im Aufgabenbereich sichtbar.Wenn die Ausführung einer Abfrage länger als 30 Sekunden dauert, wird eine Benachrichtigung angezeigt, und der Vorgang wird im Hintergrund fortgesetzt.

### Aktualisieren von Daten

- Wählen Sie Daten aktualisieren im Add-in-Menü aus.
- Wählen Sie die zu aktualisierenden Elemente aus.
- Wählen Sie ein Ziel für aktualisierte Daten aus.Sie können In einem neuen Blatt aktualisieren oder Im aktuellen Blatt aktualisieren auswählen, wodurch Ihre Daten überschrieben werden.
- Wählen Sie Daten aktualisieren aus.

Das Ergebnis jeder Aktualisierung (Benutzer, Zeitstempel und Status) wird im Aufgabenbereich des Add-Ins angezeigt.

### Exportieren von Excel-Daten nach Tableau Cloud

Beim Exportieren von Excel-Daten nach Tableau Cloud wird auf die API „In Tableau erkunden“ zurückgegriffen, um eine Webdokumenterstellungssitzung mit Ihren Arbeitsblattdaten vorab zu laden.

1. Öffnen Sie das Add-In in Excel.
2. Wählen Sie Ihre Tableau Cloud-Site aus.
3. Wählen Sie Daten exportieren aus.
4. Wählen Sie die Blätter aus, die exportiert werden sollen, und wählen Sie dann In Tableau Cloud exportieren aus.
5. Um den Exportvorgang abzuschließen, überprüfen Sie die Daten in Tableau Cloud, indem Sie Daten in Tableau Cloud anzeigen auswählen.
6. Wählen Sie in Tableau Cloud Veröffentlichen aus, um Ihre neue Arbeitsmappe zu speichern.

**Hinweis**: Pivot-Tabellen, zusammengeführte Zellen und Bilder aus Excel sind nicht mit Tableau Cloud kompatibel.Inkompatible Inhalte werden ausgegraut und blockieren den Export, bis Sie sie entfernen.

#### Aspekte beim Freigeben

Beim Freigeben einer Arbeitsmappe, die eingebettete Tableau-Inhalte enthält, werden Tableau-Berechtigungen nicht übertragen.Jeder Benutzer, der Tableau-Bilder aktualisieren oder Daten erneut importieren möchte, muss über die erforderlichen Berechtigungen für die entsprechende Datenquelle oder Ansicht verfügen.Die zugrunde liegenden Tableau-Datenberechtigungen gelten immer, unabhängig davon, ob die Arbeitsmappe freigegeben wurde.