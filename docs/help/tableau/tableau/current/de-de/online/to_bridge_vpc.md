---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f986e52cff9b9a50f05dcc3ca79e4b1ad6b78e6c28787a064686aa57eea4946
title: Herstellen einer Verbindung zu Private Cloud-Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aeb636dfab4ebf79d309d87966ddf368d7f6a0aa4112b593bea90aa9bf377c1
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Herstellen einer Verbindung zu Private Cloud-Daten

Auf dieser Themenseite wird erläutert, wie ein Datenquellenbesitzer eine Datenquelle veröffentlichen kann, die eine Verbindung mit Cloud-Daten herstellt, z. B. Amazon Redshift und Snowflake, auf die nur über ein privates Netzwerk zugegriffen werden kann.

Datenquellen, die eine Verbindung mit privaten Cloud-Daten herstellen, nutzen zur Datenaktualisierung Tableau Bridge. In den meisten Fällen erkennt Tableau Cloud automatisch, dass Bridge als Teil des Veröffentlichungsprozesses erforderlich ist. In einigen Fällen ist es jedoch erforderlich, dass Sie die Verbindung manuell konfigurieren, um sicherzustellen, dass Bridge verwendet wird.

Für die Verwendung von Bridge sind keine zusätzlichen Schritte erforderlich, um [virtuelle Verbindungen](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm) zu veröffentlichen, die eine Verbindung zu Cloud-Daten herstellen.

Bei den in diesem Thema beschriebenen Aufgaben wird davon ausgegangen, dass Bridge bereits eingerichtet wurde und von Ihrem Site-Administrator verwaltet wird.

Bridge unterstützt es, Daten für Datenquellen, die in Arbeitsmappen eingebettet sind, auf dem neuesten Stand zu halten. Siehe [Verwenden eingebetteter Datenquellen](https://help.tableau.com/current/online/de-de/to_bridge_eds.htm).

## Einschränkungen

Für einige Private Cloud-basierte Datenquellen unterstützt Bridge keine Direktverbindungen. Dazu gehören Google Drive, Box, OneDrive, Dropbox und Azure Data Lake Storage Gen2. Verwenden Sie Extraktverbindungen, um die Daten aktuell zu halten. Verwenden Sie einen Bridge-Client der Version 20224.23.0209.1653 oder höher, wenn Sie eine Verbindung zu diesen Private-Cloud-basierten Datenquellen herstellen. Veröffentlichen Sie Ihre Datenquellen nach dem Upgrade des Clients erneut.

## Zeitpläne für private cloudbasierte Datenquellen einrichten

Verwenden Sie das folgende Verfahren, um sicherzustellen, dass die Bridge-Zeitpläne verwendet werden, um Extrakte Ihrer privaten Cloud-basierten Datenquellen auf dem neuesten Stand zu halten.

1. Führen Sie die Schritte 1 bis 7 im Abschnitt [Datenquelle veröffentlichen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm) in der Tableau-Benutzerhilfe aus.
2. Wenn Sie noch nicht an Tableau Cloud angemeldet sind, melden Sie sich an und navigieren Sie zu Ihrer Datenquelle.
3. Klicken Sie auf der Datenquellenseite auf die Registerkarte Verbindungen, und aktivieren Sie das Kontrollkästchen neben der Verbindung.
4. Wählen Sie im Dropdown-Menü Aktionen neben der Verbindung die Option Verbindung bearbeiten aus.
5. Wählen Sie im Dialogfeld neben Netzwerktyp das Optionsfeld Privates Netzwerk aus, und klicken Sie auf Speichern.
    
    ![Das Dialogfeld „Verbindung bearbeiten“ mit hervorgehobenen Netzwerktypoptionen, einschließlich der beiden Optionen „Tableau Online“ und „Privatnetzwerk“.](/tableau/current/de-de/online/de-de/Img/bridge_site_editconnection_private.png)
    
    **Über das Wechseln von Netzwerktypen**
    
    Wenn Sie den Netzwerktyp ändern, wird der Netzwerktyp, der von vorhandenen Zeitplänen für die Datenquelle verwendet wird, nicht geändert.
    
    Wenn Sie den Netzwerktyp für eine Datenquelle ändern, der ein vorhandener Zeitplan zugeordnet ist, müssen Sie einen neuen Zeitplan erstellen. Das bedeutet auch, dass Sie, wenn Sie vor der Änderung des Netzwerktyps einen Aktualisierungszeitplan erstellt haben, diesen löschen müssen, bevor Sie die Option Jetzt ausführen verwenden. Weitere Informationen zum Löschen eines Aktualisierungszeitplans finden Sie unter [Löschen eines Aktualisierungszeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#schedule_delete).
    
    Sie können mit dem nächsten Schritt fortfahren, sodass ein vorheriger Bridge-Aktualisierungszeitplan automatisch gelöscht wird, wenn Sie einen neuen Bridge-abhängigen Aktualisierungszeitplan erstellen.
6. Führen Sie je nach Zeitplan, den Sie konfigurieren müssen, einen der folgenden Schritte aus:
    
    - Führen Sie für einen Bridge-Aktualisierungszeitplan die hier beschriebenen Schritte aus: [Hinzufügen oder Aktualisieren eines vorhandenen Zeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#new_change_after_publish).
    - Führen Sie für einen Bridge-Legacy-Zeitplan die hier beschriebenen Schritte aus: [Hinzufügen eines neuen oder Aktualisieren eines vorhandenen Bridge-Legacy-Zeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm#Add).
    
    **Hinweis:** Wenn Sie zuvor einen Tableau Cloud-Aktualisierungszeitplan eingerichtet haben, wird dieser automatisch gelöscht, wenn Sie den Bridge-abhängigen Zeitplan speichern.
7. Klicken Sie auf die Schaltfläche Eine Aktualisierung planen.

## Veröffentlichen privater cloudbasierte Datenquellen, die Direktverbindungen nutzen

Verwenden Sie das folgende Verfahren, um sicherzustellen, dass Bridge-Live-Abfragen verwendet werden, um private Cloud-basierte Datenquellen auf dem neuesten Stand zu halten.

Bridge unterstützt das Aktualisieren von Live-Verbindungen mit Pools für einige Private-Cloud-basierte Datenquellen nicht. Weitere Informationen finden Sie unter [Einschränkungen](#limitations).[Einschränkungen](#limitations)

1. Erstellen Sie in Tableau Desktop Ihre Datenquelle.
2. Wählen Sie Server > Datenquelle veröffentlichen aus, um den Veröffentlichungsprozess zu starten. Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, werden Sie dazu aufgefordert.
3. Konfigurieren Sie im Dialogfeld „Datenquelle in Tableau Cloud veröffentlichen“ die verschiedenen Optionen für Ihre Datenquelle, und führen Sie unbedingt die folgenden Schritte aus:
    
    - Klicken Sie unter „Authentifizierung“ auf Bearbeiten, und wählen Sie Eingebettetes Kennwort aus.
    - Abhängig von den Daten, mit denen die Datenquelle verbunden ist, oder davon, wie Sie die Datenquelle konfiguriert haben, kann das Dialogfeld standardmäßig eine Direktverbindung veröffentlichen oder Ihnen die Möglichkeit geben, eine Direktverbindung oder einen Extrakt zu veröffentlichen. Wenn Ihnen Optionen angezeigt werden, wählen Sie Direktverbindung aufrechterhalten aus.
4. Klicken Sie auf die Schaltfläche Veröffentlichen. Dadurch wird ein Dialogfeld geöffnet.
5. Klicken Sie in dem Dialogfeld auf die Schaltfläche Mit Bridge veröffentlichen. Daraufhin wird ein Browserfenster für Tableau Cloudgeöffnet.
    
    ![Eine Tableau Cloud-Fehlermeldung kann die Empfehlung enthalten, Tableau Cloud zur Liste der autorisierten Datenanbieter hinzuzufügen.](/tableau/current/de-de/online/de-de/Img/bridge_publish_vpc_live.png)
6. Klicken Sie im Dialogfeld „Veröffentlichung abgeschlossen“ auf die Schaltfläche Fertig.
7. Klicken Sie auf der Datenquellenseite auf die Registerkarte Verbindungen, und aktivieren Sie das Kontrollkästchen neben der Verbindung.
8. Sofern nicht automatisch angezeigt, wählen Sie im Dialogfeld neben Netzwerktyp das Optionsfeld Privates Netzwerk aus, und klicken Sie auf Speichern.
    
    ![Das Dialogfeld „Verbindung bearbeiten“ mit hervorgehobenen Netzwerktypoptionen, einschließlich der beiden Optionen „Tableau Online“ und „Privatnetzwerk“.](/tableau/current/de-de/online/de-de/Img/bridge_site_editconnection_private.png)

## Veröffentlichen von OAuth-fähigen privaten cloudbasierten Datenquellen

Tableau Bridge unterstützt OAuth beim Herstellen einer Verbindung zu privaten Daten, die OAuth verwenden, und zu öffentlichen Daten, die OAuth verwenden, wenn diese mit privaten Daten verknüpft sind. Für die meisten Datenquellen werden Direktverbindungen und extrahierte Daten unterstützt. Eine Liste der von OAuth unterstützten Bridge-Connectoren finden Sie unter [Authentifizierung](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm#Authenti).

**Hinweis**: Bei Azure-Datenquellen muss die Datenquelle über Tableau Cloud statt über Tableau Desktop veröffentlicht werden, wenn OAuth als Authentifizierungstyp verwendet wird.

Sowohl gespeicherte Anmeldeinformationen als auch verwaltete Schlüsselbundconnectors werden von OAuth unterstützt. Die Art der Funktionalität hängt von dem von Ihnen verwendeten Connector ab.

1. Stellen Sie in Tableau Desktop eine Verbindung zu Ihren Daten her, die sich in einer privaten Cloud-Datenbank befinden.
2. Je nach Connector werden Sie möglicherweise aufgefordert, den Authentifizierungstyp auszuwählen. Wenn Ihnen Optionen angeboten werden, wählen Sie Mit Oauth anmelden.
3. Die Seite Datenquelle wird geöffnet, damit Sie die Daten für die Analyse aufbereiten und mit dem Erstellen Ihrer Ansicht beginnen können.
4. Wählen Sie, ob Sie eine Direktverbindung oder einen Extrakt veröffentlichen möchten. Einige Datenquellen, wie z. B. Salesforce, unterstützen keine Direktverbindungen.
5. Klicken Sie für Extrakte auf die Registerkarte Blatt, um den Extrakt zu erstellen und zu speichern.
6. Wählen Sie Server > Datenquelle veröffentlichen aus, um den Veröffentlichungsprozess zu starten. Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, werden Sie dazu aufgefordert.
7. Klicken Sie unter Authentifizierung auf die Auswahl des Authentifizierungstyps. Die angezeigten Optionen sind abhängig von der Datenquelle. In den meisten Fällen werden gespeicherte Anmeldeinformationen empfohlen. Weitere Informationen finden Sie unter [Aktualisieren von Daten mithilfe gespeicherter Anmeldeinformationen](https://help.tableau.com/current/online/de-de/to_fresh_data_saved_credentials.htm).

- Wenn Sie die Datenquelle für gespeicherte Anmeldeinformationen in den Kontoeinstellungen festgelegt haben, wählen Sie Einbetten <_Name der Datenquelle_\> aus.
- Wählen Sie für extrahierte Daten, ob Sie den Aktualisierungszugriff erlauben wollen. Wenn Sie den Aktualisierungszugriff für Extrakte zulassen, werden Sie aufgefordert, einen Zeitplan einzurichten. Um eine Aktualisierung zu planen, müssen Sie eingebettete Anmeldeinformationen verwenden.

9. Wenn Bridge erforderlich ist, wird Ihre Verbindung während des Veröffentlichungsvorgangs als privat erkannt. Um den Status Ihrer Netzwerkverbindung zu ändern, klicken Sie auf das Menü Aktionen und wählen Sie Verbindung bearbeiten.