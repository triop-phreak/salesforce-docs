---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 180bbfdd001b03c24be10c2bff79c804ec762316b984be008132424cc56bf62e
title: Veröffentlichen einer Datenquelle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f29a0bc3df405fb1564e405d76e2512601008de4c00377cb01dfdb0377c0f4f
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Veröffentlichen einer Datenquelle

Wenn Sie bereit sind, eine Datenquelle für andere Benutzer verfügbar zu machen, können Sie sie in Tableau Server oder Tableau Cloud veröffentlichen. Wenn sich die Datenquelle in einer Arbeitsmappe befindet, die Sie in Tableau Server oder Tableau Cloud veröffentlicht haben, können Sie sie verfügbar machen, indem Sie sie speichern (vorausgesetzt, es handelt sich um eine eingebettete Excel- oder Textdatei). Weitere Informationen finden Sie unter [Veröffentlichen einer Datenquelle im Web](https://help.tableau.com/current/pro/desktop/de-de/publish_datasource_on_web.htm).

**Hinweis:** Falls Sie nicht bereits die Ausführungen zu den bewährten Methoden zur Erstellung von Datenquellen und zur Erstellung von Extrakten gelesen haben, finden Sie weitere Informationen hierzu unter [Bewährte Methoden für veröffentlichte Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm).

## Allgemeine Veröffentlichungsschritte

In den folgenden Schritten finden Sie eine Übersicht zum Workflow der Veröffentlichung, dem Sie unabhängig vom Datentyp oder dem Server folgen, unter dem Sie veröffentlichen. Unter diesen Schritten finden Sie ergänzende Informationen zu Authentifizierungstypen und der [Verwendung von Tableau Bridge](#bridge).

1. Wählen Sie Server > Datenquelle veröffentlichen aus.
    
    Wenn Ihre Arbeitsmappe mit mehreren Datenquellen verbunden ist, wählen Sie die gewünschte aus dem Untermenü "Datenquelle veröffentlichen" aus.
    
    ![](/tableau/current/de-de/pro/desktop/de-de/Img/publish_datasource_publish.png)
2. Wenn Sie sich noch nicht bei Tableau Server oder Tableau Cloud angemeldet haben, holen Sie dies nun nach.
    
    Die Art der Anmeldung hängt davon ab, wie Ihr Administrator die Umgebung eingerichtet hat. Weitere Informationen finden Sie unter [Anmelden bei Tableau Server oder Tableau Cloud über Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).
3. Führen Sie im Dialogfeld Datenquelle veröffentlichen Folgendes aus:
    
    - Wählen Sie für Projekt das Projekt aus, unter dem Sie veröffentlichen möchten, und geben Sie den Namen der Datenquelle ein.
    - Fügen Sie für Beschreibung und Tags eine Beschreibung und Tags hinzu, die Ihnen und anderen Benutzern das Auffinden erleichtern.
        
        Mehrere Tags müssen jeweils mit einem Komma oder mit einer Leerstelle voneinander getrennt werden. Wenn ein Tag ein Leerzeichen enthält, setzen Sie es in Anführungszeichen (z. B. "Angebote Vertrieb").
    - Wenn Sie einen Extrakt veröffentlichen, haben Sie für Aktualisierungszeitplan die Option, einen Aktualisierungszeitplan auszuwählen, um sicherzustellen, dass Ihre Extraktdaten auf dem neuesten Stand bleiben. Wenn Sie hier keinen Zeitplan auswählen, können Sie nach der Veröffentlichung einen Zeitplan aus Tableau Server auswählen.
        
        **Hinweis:** Diese Option ist nicht verfügbar, wenn Sie das Veröffentlichen auf der Seite "Datenquellen" oder in Tableau Cloud vornehmen.
    - Akzeptieren Sie für Berechtigungen die standardmäßigen Projekteinstellungen.
        
        Ein Site-Administrator verwaltet im Allgemeinen Berechtigungen auf dem Server. Wenn Sie der Ansicht sind, dass Ihre Datenquelle eine Ausnahme darstellt, sollten Sie sich an Ihren Administrator wenden, um die beste Vorgehensweise zu bestimmen, und das Thema über das [Einstellen von Berechtigungen beim Veröffentlichen von Datenquellen oder Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_permissions_add.htm#permissions) lesen.
    - Wenn Sie für die Authentifizierung Anmeldeinformationen für den Zugriff auf Ihre Daten angeben müssen, können Sie festlegen, wie diese Authentifizierung gehandhabt werden soll, wenn die Daten auf dem Server veröffentlicht werden.
        
        ![](/tableau/current/de-de/pro/desktop/de-de/Img/publish_datasource_select_auth.png)
        
        Die für den Zugriff auf die Datenquelle verfügbaren Optionen hängen vom Typ der veröffentlichten Daten ab und davon, ob Sie die Veröffentlichung in Tableau Server oder in Tableau Cloud durchführen.
        
        Unten im Dialogfeld werden Informationen darüber angezeigt, ob Sie weitere Aktionen durchführen müssen (z. B. Tableau Online zur autorisierten Liste Ihres Datenanbieters hinzufügen).
        
        Informationen über die Authentifizierungstypen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm#auth-types).
4. Wählen Sie Externe Dateien einbeziehen aus, wenn Sie dateibasierte Daten veröffentlichen, die sich auf einem Windows zugeordneten Datenträger befinden, oder Bilder verwenden, die nicht auf dem Server verfügbar sind.
    
    Beim Einbeziehen von externen Dateien werden Kopien der Dateien als Teil Ihrer Datenquelle auf dem Server abgelegt. Kopien der Dateien werden ebenfalls auf dem Server abgelegt und sind als Teil der Datenquelle enthalten, wenn Sie Extrakte von Datenquellen mit mehreren Verbindungen veröffentlichen, die eine Verbindung zu dateibasierten Daten wie Excel aufweisen. Weitere Informationen über die Auswirkungen der Veröffentlichung von Extrakten der Datenquellen mit mehreren Verbindungen finden Sie im Thema über das [Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm#include).
    
    Falls Sie die externen Dateien nicht auf dem Server veröffentlichen möchten, müssen Sie die Verbindungsinformationen ändern, damit die Datenquelle auf einen vollständigen UNC-Pfad verweist. Anstatt eine Verbindung mit D:\\datasource.xls herzustellen, würde die Verbindung mit \\\\filesrv\\datasource.xls hergestellt werden.
5. Standardmäßig aktualisiert Tableau die Arbeitsmappenverbindung während des Veröffentlichungsvorgangs so, dass die neu veröffentlichte Datenquelle verwendet wird. Die lokale Datenquelle wird außerdem geschlossen.
    
    Wenn Sie die lokale Datenquelle jedoch weiterhin verwenden möchten, deaktivieren Sie das Kontrollkästchen für Arbeitsmappe zur Verwendung der veröffentlichten Datenquelle aktualisieren.
    
    ![](/tableau/current/de-de/pro/desktop/de-de/Img/publish_datasource_replace.png)
    
    **Hinweis:** Falls Sie nach der Veröffentlichung einer Datenquelle auf Rückgängig klicken, kehrt Tableau zur Verwendung der lokalen Datenquelle zurück, die Datenquelle bleibt aber veröffentlicht. Tableau ersetzt außerdem eine lokale Datenquelle nicht, wenn Sie eine (multidimensionale) Cube unter einem Tableau Server veröffentlichen. (Tableau Cloud unterstützt nicht die Veröffentlichung von Cube-Datenquellen.)
6. Klicken Sie auf Veröffentlichen.
    
    Nachdem die Veröffentlichung abgeschlossen wurde, öffnet Ihr Webbrowser "Frag die Daten" (Ask Data) für die Datenquelle, sodass Sie Fragen stellen können, um automatisch Visualisierungen zu erstellen. Weitere Informationen finden Sie unter [Automatisches Erstellen von Ansichten mit "Frag die Daten"](https://help.tableau.com/current/pro/desktop/de-de/ask_data.htm).
7. (Optional) Richten Sie einen Aktualisierungszeitplan auf dem Server ein. Weitere Informationen erhalten Sie unter folgenden Themen:
    
    - [Planen von Aktualisierungen unter Tableau Server](https://help.tableau.com/current/server/de-de/schedule_add.htm)
    - [Planen von Aktualisierungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/schedule_add.htm)
    - Planen von Aktualisierungen über Tableau Bridge – siehe Abschnitt unten.

## Veröffentlichen lokaler Daten (nur Tableau Cloud)

Um Datenquellen aktuell zu halten, die nach der Veröffentlichung in Tableau Cloud eine Verbindung zu lokalen Daten herstellen, ist Tableau Bridge erforderlich. Tableau Cloud verlässt sich auf Bridge, um die Verbindung zwischen sich und den Daten zu ermöglichen und damit die Daten von innerhalb eines privaten Netzwerks aus zugreifbar sind.

Im Rahmen des Veröffentlichungsprozesses erkennt Tableau Cloud automatisch, ob Bridge benötigt wird. Wenn Bridge benötigt wird, kann sich der Veröffentlichungsablauf von dem oben beschriebenen Veröffentlichungsprozess unterscheiden.

Lesen Sie je nach Art der Datenquelle, die Sie veröffentlichen, eines der folgenden Themen:

- Wenn Sie eine Datenquelle veröffentlichen, die eine Extraktverbindung verwendet, finden Sie weitere Informationen unter [Einrichten eines Bridge-Aktualisierungszeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm) in der Tableau Cloud-Hilfe. Wenn Sie eine Datenquelle veröffentlichen, die eine Verbindung zu einer privaten Clouddatenbank herstellt, finden Sie weitere Informationen unter [Einrichten von Zeitplänen für private cloudbasierte Datenquellen](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#vpc).
- Wenn Sie eine Datenquelle veröffentlichen, die eine Direktverbindung verwendet, finden Sie weitere Informationen unter [Veröffentlichen einer Bridge-Datenquelle mit einer Direktverbindung](https://help.tableau.com/current/online/de-de/to_bridge_livequery.htm) in der Tableau Cloud-Hilfe. Wenn Sie eine Datenquelle veröffentlichen, die eine Verbindung zu einer privaten Cloud-Datenbank herstellt, finden Sie weitere Informationen unter [Veröffentlichen privater cloudbasierter Datenquellen,](https://help.tableau.com/current/online/de-de/to_bridge_livequery.htm#vpc) um sicherzustellen, dass Bridge verwendet wird, um die Datenaktualisierungsaufgaben zu vereinfachen.

## Veröffentlichung mit einem Webdaten-Connector

Zur Veröffentlichung der Datenquelle eines Webdaten-Connectors müssen Sie den Webdaten-Connector am Server _importieren_, bevor Sie einen Aktualisierungszeitplan einrichten können. Dies ist nur unter Tableau Server möglich.

Sie können einige Webdaten-Connector-Datenquellen in Tableau Cloud aktualisieren, indem Sie Tableau Bridge verwenden.

Informationen dazu finden Sie unter [Webdaten-Connectoren in Tableau Server](https://help.tableau.com/current/server/de-de/help.htm#datasource_wdc.htm#refreshing_extracts) in der Tableau Server-Hilfe oder unter [Konnektivität mit Tableau Bridge](https://help.tableau.com/current/online/de-de/help.htm#to_sync_local_data.htm) in der Tableau Cloud-Hilfe.

## Ausgeblendete Felder in Arbeitsmappen

Arbeitsmappen, die mit einer veröffentlichten Datenquelle verbunden sind, respektieren den Status der ausgeblendeten Felder in der veröffentlichten Datenquelle.

- Wenn Sie eine neue Arbeitsmappe erstellen, die auf eine veröffentlichte Datenquelle mit ausgeblendeten Feldern zugreift, bleiben diese Felder in der Arbeitsmappe ausgeblendet, können also nicht in Berechnungen, Sets, Gruppen und anderen Objekterstellungsverfahren herangezogen werden.
- Wenn Sie mit einer vorhandenen Arbeitsmappe arbeiten, die auf eine veröffentlichte Datenquelle mit ausgeblendeten Feldern zugreift, werden diese Felder in der Arbeitsmappe rot dargestellt. Dies bedeutet, dass die Felder (und damit die Ansichten und Berechnungen, die diese Felder nutzen) ungültig sind.

Sie können dieses Problem anhand einer der folgenden Methoden angehen:

- Blenden Sie die relevanten Felder in der Datenquelle ein, und veröffentlichen Sie die Datenquelle dann erneut.
- Aktualisieren Sie die relevanten Arbeitsmappen, so dass die ausgeblendeten Felder ausgeschlossen werden.

Weitere Informationen finden Sie unter [Aus- oder Einblenden von Feldern](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm#HideUnhide).

## Siehe auch

- [Halten Sie Ihre Daten aktuell](https://help.tableau.com/current/online/de-de/help.htm#to_keep_data_fresh.htm) (Tableau Cloud)
- [Datenquellen](https://help.tableau.com/current/server/de-de/help.htm#datasource.htm) (Tableau Server)