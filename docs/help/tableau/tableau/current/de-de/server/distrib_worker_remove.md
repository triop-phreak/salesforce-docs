---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eecfaf53c4900366a884c3abeae3065f85e79bfd0a24c4490157f996cb69de5
title: Entfernen eines Knotens
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/distrib_worker_remove.md
canonical_url: https://help.tableau.com/current/server/de-de/distrib_worker_remove.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7840f26a45af87ef946d27e75f00877b345feaf21975d3e9d3480ea20cec9f80
description: Remove an unneeded node from a Tableau Server installation to free resources.
---
[Zum Hauptinhalt springen](#main-content)

# Entfernen eines Knotens

Falls Ihre Tableau Server-Installation einen Knoten beinhaltet, den Sie nicht länger benötigen, können Sie ihn zur Vereinfachung Ihrer Installation und Freigabe von Hardware-Ressourcen auf diesem Knoten entfernen.

**Hinweis**: Wenn Sie Tableau Resource Monitoring Tool Agent auf diesem Knoten installiert haben, müssen Sie ihn aus der Resource Monitoring Tool Master-Server-Umgebung entfernen. Weitere Informationen finden unter [Änderungen der Topologie von Tableau Server](https://help.tableau.com/current/server/de-de/rmt-tableau-server-topology-changes.htm).

## Voraussetzungen für das Entfernen eines Knotens

Es gibt Voraussetzungen, die Sie erfüllen müssen, bevor Sie einen Knoten aus Ihrem Tableau Server-Cluster entfernen können. Wenn Ihr Knoten einer von verschiedenen Einschränkungen unterliegt, müssen Sie diese klären, bevor Sie den Knoten entfernen können. Zu den Einschränkungen gehört die Bestätigung, dass der Knoten mit mindestens einem Prozess hinzugefügt wurde und dass der Knoten keinen Prozess beinhaltet, der nicht auch auf einem anderen Knoten installiert ist.

Wenn eine der folgenden Konfigurationseinschränkungen zutrifft, müssen Sie entsprechende Maßnahmen ergreifen, bevor Sie den Knoten entfernen können:

- Wenn der Knoten gerade erst über die Web-Benutzeroberfläche hinzugefügt wurde, müssen Sie zunächst ausstehende Änderungen übernehmen, bevor Sie ihn entfernen können. Wenn Sie den Knoten mithilfe der Befehlszeile hinzugefügt haben, müssen Sie ihn mit mindestens einem Prozess konfigurieren, bevor Sie ihn entfernen können.
- Wenn der Knoten die einzige Repository-Instanz enthält, müssen Sie das Repository zuerst auf einen anderen Knoten verschieben. Siehe [Verschieben des Repositoryprozesses](https://help.tableau.com/current/server/de-de/distrib_rep_move.htm).
- Wenn der Knoten die einzige Instanz des Datenspeichers ausführt, müssen Sie den Datenspeicher auf einen anderen Knoten verschieben. Siehe [Verschieben des Dateispeicherprozesses](https://help.tableau.com/current/server/de-de/distrib_de_move.htm).
- Wenn der Knoten eine Instanz des Koordinationsdienstes betreibt, müssen Sie ein neues Koordinationsdienst-Ensemble bereitstellen, das den Knoten nicht enthält. Siehe [Bereitstellen eines Koordinationsdienstensembles](https://help.tableau.com/current/server/de-de/distrib_ha_zk.htm).
- Wenn der Knoten des Nachrichtendienstes ausführt, müssen Sie den Nachrichtendienst auf einen anderen Knoten verschieben. Siehe [Verschieben des Messaging-Dienst-Prozesses](https://help.tableau.com/current/server/de-de/distrib_msg_svc_move.htm).

> [!IMPORTANT]
> 
> **Wichtig:** Verwenden Sie das Skript `tableau-server-obliterate``.cmd` nicht dazu, um einen Knoten zu entfernen. Entfernen Sie zuerst den Knoten mithilfe der TSM-Benutzeroberfläche oder mithilfe des Befehls "tsm topology remove-nodes". Dadurch bleibt der Rest des Clusters intakt. Wenn Sie den Knoten zu einem späteren Zeitpunkt wieder dem Cluster hinzufügen möchten, führen Sie das Skript `tableau-server-obliterate``.cmd` auf dem Knoten aus, um Tableau vollständig zu entfernen. Nachdem Sie Tableau vom Knoten entfernt haben, starten Sie den Computer neu und fügen dann den Knoten mittels der normalen Schritte zum Hinzufügen und Konfigurieren eines Knotens neu hinzu. Einzelheiten zum Ausführen des Skripts finden Sie unter [Entfernen von Tableau Server von Ihrem Computer](https://help.tableau.com/current/server/de-de/remove_tableau.htm).

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850
    
    Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).
2. Klicken Sie auf die Registerkarte Konfiguration, und klicken Sie unter dem zu entfernenden Knoten auf Knoten entfernen:
    
    ![Schaltfläche "Knoten entfernen".](/tableau/current/de-de/server/de-de/Img/tsm-remove-node-btn.png)
    
    Wenn das Entfernen des Knotens aufgrund einer Konfigurationsbeschränkung nicht zulässig ist (wenn sie beispielsweise einen Dateispeicher enthält, der zunächst deaktiviert werden muss), wird eine Meldung mit einem entsprechenden Hinweis angezeigt. Weitere Informationen erhalten Sie unter **Voraussetzungen** im Abschnitt oben.
    
    **Hinweis:** Wenn Sie den Knoten gerade hinzugefügt und ihn nicht konfiguriert haben, müssen Sie zunächst ausstehende Änderungen anwenden, bevor Sie den Knoten entfernen können.
3. Klicken Sie rechts oben auf Ausstehende Änderungen und dann auf Änderungen anwenden und neu starten.

Verwenden Sie den Befehl `[tsm topology remove-nodes](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMRemoveNodes)` zum Entfernen eines Knotens aus einem Cluster.

Zum Entfernen eines Knotens aus einem Cluster muss dieser zu einem beliebigen Zeitpunkt in der Vergangenheit mit einem Prozess konfiguriert worden sein. Wenn Sie einen Knoten über die Befehlszeile hinzugefügt haben und ihn entfernen möchten, jedoch keine Prozesse konfiguriert haben, müssen Sie auf dem Knoten einen Prozess hinzufügen, den Befehl `[tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply)` ausführen und den Knoten anschließend entfernen. Sie können beispielsweise eine Instanz eines Cluster-Controllers zum Knoten hinzufügen: `tsm topology set-process -n <nodeID> -pr clustercontroller -c 1`.

Wenn Sie einen Knoten entfernen, den Sie mithilfe der Webschnittstelle hinzugefügt haben, wird automatisch der Cluster-Controller-Prozess hinzugefügt. Sie müssen ihn also nicht hinzufügen, bevor Sie den Knoten entfernen.

1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
2. Ermitteln Sie die Knoten-ID des Knotens, den Sie ändern möchten:
    
    `tsm topology list-nodes -v`
3. Zum Entfernen eines Knotens verwenden Sie den Befehl "remove-nodes".
    
    Beispielsweise entfernen Sie mit dem folgenden Befehl den Knoten `node2` aus einem vorhandenen Cluster:
    
    `tsm topology remove-nodes --node-names "node2"`
    
    Wenn das Entfernen des Knotens aufgrund einer Konfigurationsbeschränkung nicht zulässig ist (wenn sie beispielsweise einen Dateispeicher enthält, der zunächst deaktiviert werden muss), wird eine Meldung mit einem entsprechenden Hinweis angezeigt. Weitere Informationen erhalten Sie unter **Voraussetzungen** im Abschnitt oben.
4. Übernehmen Sie die Änderungen:
    
    `tsm pending-changes apply`