---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b592b953e5520ca0094596b476ecd3d9290867fda52bc2d084670ede35d8bd1
title: Rekonfigurieren des Dateispeichers
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_external_filestore_storage_reconfigure.md
canonical_url: https://help.tableau.com/current/server/de-de/server_external_filestore_storage_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 545c28e7db8af8f2e5f7b902b30fc0d4d33e492fe8b329411513d9fe6220806f
description: Reconfigure Tableau Server to use external or local File Store.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Rekonfigurieren des Dateispeichers

Ihr Tableau Server kann mit einem lokal ausgeführten Dateispeicher oder einem externen Dateispeicher konfiguriert werden. In diesem Thema werden die Schritte beschrieben, die erforderlich sind, um Ihren bestehenden Tableau Server neu zu konfigurieren:

- [Rekonfigurieren Ihres Tableau Servers für die Verwendung eines externen Dateispeichers](#reconfigure-external). Dadurch wird Ihr Dateispeicher auf eine Netzwerkfreigabe verschoben.
- [Rekonfigurieren Ihres Tableau Servers, um den Dateispeicher lokal auszuführen](#reconfigure-local). Dadurch wird Ihr Dateispeicher vom externen Speicher auf Ihren Tableau Server verschoben.
- [Konfigurieren Ihres Tableau Servers für die Verwendung eines anderen Speichers](#configure-new-storage). Das kann beispielsweise der Fall sein, wenn Ihre aktuelle Netzwerkfreigabe das Ende ihrer Lebensdauer erreicht hat und Sie eine neue Netzwerkfreigabe mit neuer Hardware verwenden müssen.

## Rekonfigurieren von Tableau Server mit externem Dateispeicher

### Voraussetzungen

- Tableau Server sollte Version 2020.1 oder höher sein.
- Sie müssen über eine Netzwerkfreigabe verfügen, die als externer Speicher verwendet wird.
    
    Verwenden Sie SMB-Freigaben für Windows-Installationen.
    
    Überlegungen zu Speicher und Netzwerk: Siehe [Leistungsüberlegungen für den externen Dateispeicher](https://help.tableau.com/current/server/de-de/server_external_filestore_performance.htm).
    
    Schätzung der Speichergröße: Sie müssen die Speichermenge berücksichtigen, die zum Veröffentlichen und Aktualisieren von Extrakten erforderlich ist. Außerdem müssen Sie die Größe der Repository-Sicherungsdatei berücksichtigen, es sei denn, Sie wählen ausdrücklich die Option, der separaten Repository-Sicherung, wie im Thema [Option 2: Separates Sichern des Repositorys](https://help.tableau.com/current/server/de-de/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) beschrieben.
    
    - Extrakte:
        - Berücksichtigen Sie die Anzahl Extrakte, die in Tableau Server veröffentlicht wird, sowie die Größe der einzelnen Extrakte. Testen Sie die Anforderungen, indem Sie verschiedene Extrakte in Tableau Server veröffentlichen und dann den verwendeten Festplattenspeicher prüfen. Mithilfe dieses Festplattenspeicherwerts können Sie ermitteln, wie viele Extrakte im Lauf der Zeit in Tableau Server veröffentlicht werden und inwieweit die Größe der einzelnen vorhandenen Extrakte zunimmt.
        - Berücksichtigen Sie den vom temp-Verzeichnis benötigten Speicherplatz bei einer Extraktaktualisierung. Für das temp-Verzeichnis, wo ein Extrakt während einer Aktualisierung gespeichert wird, kann die dreifache Größe der finalen Extraktdatei erforderlich sein.
    - Repository-Sicherung:
        - Um eine Schätzung der Repository-Daten zu erhalten, überprüfen Sie die Größe des Verzeichnisses `<data directory>/pgsql/data/base`.
        - Um die genaue Größe der Repository-Daten zu erhalten, öffnen Sie die Sicherungsdatei, und verwenden Sie die Größe der `workgroup.pg_dump` Datei.
- Auf dem Tableau Server sollte eine gültige und aktivierte Advanced Management\-Lizenz vorhanden sein.

### Schritt 1: Upgrade von Tableau Server

Aktualisieren Sie Tableau Server auf 2020.1 oder höher: [Durchführen eines Upgrades von Tableau Server (Windows)](https://help.tableau.com/current/server/de-de/sug_plan.htm). Wenn Ihr Tableau Server bereits in Version 2020.1 oder höher vorliegt, können Sie diesen Schritt überspringen.

### Schritt 2: Aktivieren der Advanced Management\-Lizenz

1. [Anzeigen von Serverlizenzen](https://help.tableau.com/current/server/de-de/view_licenses.htm), um sicherzustellen, dass auf Ihrem Tableau Server eine Advanced Management\-Lizenz aktiviert ist.
2. Wenn Sie keine Advanced Management auf Ihrem Tableau Server haben, verwenden Sie den folgenden tsm-Befehl, um die Lizenz zu aktivieren. Geben Sie den Advanced Management\-Schlüssel als Product Key an:
    
    `tsm licenses activate -k <product key>`

### Schritt 3: Konfigurieren des Dateispeichers für die Verwendung eines externen Speichers

Konfigurieren Sie Tableau Server nach Abschluss des Upgrades und Überprüfung der Lizenzen mit dem externen Dateispeicher. Dadurch werden die vorhandenen Daten aus Ihrem lokalen Dateispeicher in den externen Speicher Ihrer Wahl verschoben.

1. Konfigurieren Sie eine Netzwerkfreigabe. Auf dem Dateiserver:
    - Erstellen und Freigeben eines Verzeichnisses zum Hosten der Dateien
    - Ordnen Sie auf allen Tableau Server-Knoten die Netzwerkfreigabe zu oder verwenden Sie einen UNC-Pfad.
2. Erstellen Sie ein Tableau-Verzeichnis in Ihrer Netzwerkfreigabe und gewähren Sie vollen Zugriff auf das **Netzwerkdienst**\-Konto. Es wird empfohlen, das Verzeichnis **tableau** aufzurufen.
    
    **Hinweis:**  
    \- Das Netzwerkdienstkonto kann für den Zugriff auf Ressourcen auf Remotecomputern innerhalb desselben Active Directory-Wertebereichs verwendet werden, es wird jedoch empfohlen, dass Sie ein Wertebereichskonto für das **Ausführen als-**Dienstkonto für die Verwendung in diesem Szenario konfigurieren. Weitere Informationen finden Sie unter ["Ausführen als"-Dienstkonto](https://help.tableau.com/current/server/de-de/runas.htm).  
    \- Dienste, die als Netzwerkdienstkonto ausgeführt werden, greifen auf Netzwerkressourcen zu, indem sie die Anmeldeinformationen des Computerkontos im Format _<Wertebereichs\_Name>\\<Computer\_Name>$_ verwenden.  
    Wenn Sie Active Directory zum Verwalten von Berechtigungen und für den Benutzerzugriff verwenden, finden Sie hier eine empfohlene Möglichkeit zum Verwalten der Berechtigungen für Ihre Netzwerkfreigabe:  
    \- Erstellen Sie eine Active Directory-Sicherheitsgruppe.  
    \- Fügen Sie dieser Gruppe die Computerkonten für den Tableau-Cluster zusammen mit dem **Run-As-Benutzer** hinzu.  
    \- Erteilen Sie den Zugriff auf die Sicherheitsgruppe auf der Netzwerkfreigabe. Wenn Sie auf diese Weise einen Computer zum Cluster hinzufügen oder aus dem Cluster entfernen müssen, können Sie die Änderung einfach an der Sicherheitsgruppe vornehmen.
3. Aktivieren Sie die Netzwerkfreigabefunktion mithilfe der folgenden tsm-Befehle:
    
    tsm topology external-services storage enable --network-share \\\\hostname\\<network share>\\tableau\\
    
    Das Setup-Programm erstellt automatisch die folgende Verzeichnisstruktur und verschiebt die Daten aus dem lokalen Dateispeicher in den externen Speicher. Die lokalen Dateispeicher werden während dieses Vorgangs automatisch außer Betrieb genommen.
    
    **Extrakte und Arbeitsmappenrevisionen:**
    
    _tableau\_data tabsvc/dataengine/extracts_
    
    _tableau\_data/tabsvc/dataengine/revisions_
    
    **PostgreSQL-Datensicherungen:**
    
    _tableau\_data/tabsvc/repository\_backup_
    
    **Hinweis:** Dieses Verzeichnis wird beim ersten Erstellen einer Sicherung erstellt.

## Rekonfigurieren von Tableau Server für die Verwendung des lokalen Dateispeichers

1. Stoppen Sie Tableau Server mithilfe des folgendem Befehls:
    
    `tsm stop`
2. Führen Sie den folgenden Befehl aus, um die Dateispeicherdaten aus dem externen Speicher nach Tableau Server zu verschieben:
    
    `tsm topology external-services storage disable –fsn <node1, node2>`
3. Starten Sie Tableau Server mithilfe des folgendem Befehls:
    
    `tsm start`

Geben Sie für einen Tableau Server-Cluster die Knoten an, auf denen der Dateispeicher installiert werden soll. Die Daten werden zum ersten Knoten kopiert, der im Befehl angegeben ist, und dann auf die anderen Knoten repliziert.

**Hinweis:** Stellen Sie beim Verschieben des Dateispeichers von extern auf lokal sicher, dass der Daten-Engine-Prozess nicht von selbst auf einem separaten Knoten und zusammen mit einem der Kerndienste installiert wird, zu denen Dateispeicher, Anwendungsserver (VizPortal), VizQL-Server, Datenserver und Hintergrundprozesskomponenten gehören.  
  
Wenn Sie die Tableau Server-Daten-Engine installieren, erfolgt die Installation in der Regel automatisch, und zwar auf den Knoten, die über einen oder mehrere der Kerndienste verfügen. Konfigurieren Sie den Tableau Server jedoch für die Verwendung des externen Speichers, besteht die Möglichkeit, die Daten-Engine manuell auf einem Knoten zu installieren, ohne sie gemeinsam mit den Kernprozessen zu verankern.  
  
Ist derzeit ein Daten-Engine-Prozess auf einem separaten Knoten installiert, können Sie entweder den Dateispeicher auf diesem Knoten installieren oder die Daten-Engine von diesem Knoten entfernen, bevor Sie den Befehl "disable" ausführen. Installieren Sie den Dateispeicher auf einem Knoten, auf dem die Daten-Engine derzeit nicht installiert ist, wird sie automatisch hinzugefügt.  
  
Wenn Sie einen Knoten haben, auf dem nur die Daten-Engine installiert ist und dann Sie den Befehl "disable" ausführen, führt dies zu einem Fehler.

## Konfigurieren Ihres Tableau Servers für die Verwendung eines anderen Speichers

1. Konfigurieren der neuen Netzwerkfreigabe. Auf dem Dateiserver:
    
    1. Erstellen und Freigeben eines Verzeichnisses zum Hosten von Dateien.
    2. Ordnen Sie auf allen Tableau Server-Knoten die Netzwerkfreigabe zu oder verwenden Sie einen UNC-Pfad.
2. Erstellen Sie ein Tableau-Verzeichnis in Ihrer Netzwerkfreigabe und gewähren Sie vollen Zugriff auf das **Netzwerkdienst**\-Konto. Es wird empfohlen, das Verzeichnis **tableau** aufzurufen.
3. Stoppen Sie Tableau Server mithilfe des folgendem Befehls:
    
    `tsm stop`
4. Führen Sie den folgenden Befehl aus, um Tableau Server für die Verwendung der neuen Netzwerkfreigabe zu konfigurieren:
    
    tsm topology external-services storage switch-share --network-share \\\\<newshare>\\tableau
5. Starten Sie Tableau Server mithilfe des folgendem Befehls:
    
    `tsm start`

## Wer kann dies tun?

Tableau Server-Administratoren können Dateispeicherorte verschieben. Darüber hinaus benötigen Sie Zugriff auf den externen Speicher, der für den externen Dateispeicher verwendet wird.