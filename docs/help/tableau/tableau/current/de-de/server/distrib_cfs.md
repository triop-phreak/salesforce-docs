---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc2709f4339f424ab15cad79cfe1e51f41cc1bbe4814ea52f1dae3e97e88910c
title: Konfigurieren des Clientdateidiensts
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/distrib_cfs.md
canonical_url: https://help.tableau.com/current/server/de-de/distrib_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbce29273dc240e016c197b2a9b3d55c919f0d9c38801dffb87e77d4b0b2ab65
description: Configure the Client File Service on additional nodes to manage shared files in a cluster.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren des Clientdateidiensts

Der Clientdateidienst (CFS) dient der Verwaltung der meisten freigegebenen Dateien in einem Cluster mit mehreren Knoten. Beispielsweise werden authentifizierungsbezogene Zertifikate, Schlüssel und Dateien (OpenID, gegenseitiges SSL, SAML und Kerberos) sowie Anpassungsdateien von CFS verwaltet.

Eine einzelne Instanz von CFS wird bei der ersten Installation von Tableau Services Manager (TSM) und Tableau Server auf dem Ausgangsknoten konfiguriert. Sie können und sollten zusätzliche Instanzen auf anderen Knoten konfigurieren.

Wenn in einem Cluster ein Knoten ausfällt, auf dem Ihre einzige Instanz von CFS ausgeführt wird, gehen alle von CFS verwalteten Dateien verloren. Sie müssen CFS mit diesen Dateien neu auffüllen, indem Sie Zertifikate und benutzerdefinierte Images erneut importieren und entsprechende Konfigurationsänderungen vornehmen.Eine Liste der vom CFS verwalteten Dateien finden Sie unter [Tableau Server-Clientdateidienst](https://help.tableau.com/current/server/de-de/server_process_cfs.htm).

Beachten Sie diese Einschränkungen und Empfehlungen:

- Für jede Tableau Server-Installation muss mindestens eine CFS-Instanz vorhanden sein. Sie können nicht alle CFS-Instanzen entfernen.
- Es wird empfohlen, auf einem einzelnen Knoten nicht mehrere Instanzen zu konfigurieren. Zusätzliche Instanzen würden keinen Vorteil bringen und nur Ressourcen verschwenden.
- Es wird empfohlen, auf jedem Knoten, auf dem Sie den Koordinationsdienst bereitstellen, eine CFS-Instanz zu konfigurieren. Dies bietet Redundanz und trägt dazu bei, Tableau Server vor unerwarteten Fehlern zu schützen, falls ein Knoten ausfällt.

In diesem Artikel wird das Hinzufügen oder Entfernen einer CFS-Instanz beschrieben. Die CFS-Konfiguration über die Webschnittstelle ist nicht möglich. Zum Hinzufügen oder Entfernen von CFS müssen Sie die Befehlszeile verwenden. Die Vorgehensweise ist identisch mit der zum Hinzufügen eines Prozesses zu einem Knoten.

## Konfigurieren von CFS auf zusätzlichen Knoten

1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
2. Ermitteln Sie die Knoten-ID des Knotens, dem Sie CFS hinzufügen möchten:
    
    `tsm topology list-nodes -v`
3. Fügen Sie CFS einem Knoten hinzu, indem Sie den Knoten, den Prozess und eine einzelne Instanz angeben.
    
    Beispielsweise wird mit dem folgenden Befehl eine CFS-Instanz Knoten 2 hinzugefügt:
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    Wenn Sie versuchen, eine CFS-Instanz einem Knoten hinzuzufügen, für den CFS bereits konfiguriert ist, werden Sie durch eine Fehlermeldung darüber informiert, dass sich bereits eine Instanz auf dem Knoten befindet.
    
    Um CFS zusätzlichen Knoten hinzuzufügen, wiederholen Sie diesen Schritt für jeden Knoten.
4. Wenden Sie die Änderungen an:
    
    `tsm pending-changes apply`