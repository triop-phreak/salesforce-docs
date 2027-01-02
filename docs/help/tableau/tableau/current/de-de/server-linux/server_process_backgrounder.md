---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 362eec3b0e27afa5db6a62a131ed55cdb98b7ad6be79e64e37c45b229b30a584
title: Tableau Server- Hintergrunder-Prozess
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_backgrounder.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_backgrounder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d573ee9c0b397037f309ea267a006a13ff8ef5b46e64c3d379f6ca3652f83f6
description: Understand the Tableau Server Backgrounder process that runs server jobs.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server- Hintergrunder-Prozess

Der Hintergrundkomponenten-Prozess führt Serveraufträge aus, einschließlich Extraktaktualisierungen, Abonnements, Schemaausführungen und datengesteuerten Warnungen. Aufträge werden sowohl von geplanten Aufgaben als auch beim manuellen Start mit 'Jetzt ausführen', REST-API oder tabcmd-Befehlen initiiert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Backgrounder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Backgrounder -Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Backgrounder -Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>backgrounder</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was passiert, wenn ein Hintergrunder-Prozess ausfällt? Aufträge für den fehlgeschlagenen Hintergrundprozesskomponenten-Prozess werden wiederholt, sobald der Hintergrundprozesskomponenten-Prozess nach einem Fehler wiederhergestellt wird. Die meisten Hintergrundjobs werden periodisch ausgeführt, und dieselbe Hintergrundaufgabe wird zum nächsten geplanten Zeitpunkt von einem funktionierenden Hintergrunder-Prozess abgerufen und normal ausgeführt.

Fehlgeschlagene Hintergrunder-Prozesse werden automatisch neu gestartet, solange der Computer ansonsten fehlerfrei ist, sodass die fehlgeschlagenen Aufträge erneut versucht werden.

Um den Hintergrunder-Prozess hoch verfügbar zu machen, sollten Sie eine oder mehrere Instanzen für die Ausführung auf mehreren Knoten im Cluster konfigurieren.

## Verwalten von Ressourcen der Hintergrundprozesskomponente

Hintergrundprozesskomponenten führen Serveraufgaben aus und können ressourcenintensiv sein (wie bereits in diesem Thema erwähnt). Es gibt mehrere Möglichkeiten zum Verwalten der Ressourcen, die die Hintergrundprozesskomponente zum Ausführen der Serveraufgaben benötigt:

- Erhöhen der Anzahl Instanzen auf einem bestimmten Knoten: Die Hintergrundprozesskomponente ist ein Single-Threaded-Prozess. Er kann jeweils nur einen einzelnen Auftrag starten. Das Hinzufügen weiterer Hintergrundprozesskomponenten-Instanzen zu einem Knoten kann die Anzahl Aufträge erhöhen, die parallel auf diesem Knoten ausgeführt werden können, aber denken Sie daran, dass jeder gestartete Auftrag selbst mehrere Threads verwenden kann. Sie können Hintergrundprozesskomponenten-Instanzen bis zur Hälfte der Anzahl der Kerne hinzufügen. Berücksichtigen Sie bei der Entscheidung, wo und wie viele Hintergrundprozesskomponenten ausgeführt werden sollen, dass jeder für einen Auftrag gestartete Hintergrundprozesskomponenten-Prozess mehrere Threads verwenden kann, sodass das Hinzufügen von Hintergrundprozesskomponenten-Instanzen die Effektivität der einzelnen Prozesses einschränken kann. Denken Sie auch daran, wie sich andere Serverprozesse auf die verfügbare Kapazität der einzelnen Computer auswirken.
- Isolieren von Prozessen der Hintergrundprozesskomponente: Wenn Sie Tableau Server auf einem Cluster mit mehreren Knoten ausführen, können Sie einen oder mehrere Knoten für die Ausführung der Hintergrundprozesskomponente vorsehen. Weitere Informationen finden Sie unter [Empfohlene Basiskonfigurationen](https://help.tableau.com/current/server-linux/de-de/server_baseline_config.htm).
- Knotenrollen: Sie können auch den Typ der Aufträge oder Arbeitslast trennen, die die Hintergrundprozesskomponente auf einem Knoten ausführt. Sie können beispielsweise nur einen Knoten zum Ausführen von Extraktaktualisierungen vorsehen. Weitere Informationen finden Sie unter [Workload-Management durch Knotenrollen](https://help.tableau.com/current/server-linux/de-de/server_node_roles.htm).
- Beschränken von Benutzern für die manuelle Ausführung von Aufträgen: Derzeit können Benutzer Extraktaktualisierungen, Schemas und Abonnements mithilfe der Webschnittstelle, der REST-API und mithilfe von tabcmd-Befehlen zu einer beliebigen Tageszeit ausführen. Dies kann Serverressourcen zu den Zeiten in Anspruch nehmen, in denen Ihr Server mit anderen Aktivitäten beschäftigt ist. Ab Tableau Server 2020.1 ermöglichen neue Einstellungen für "Jetzt ausführen" dem Serveradministrator die Auswahl, ob Benutzer Aufträge manuell ausführen dürfen oder nicht. Durch die Deaktivierung der Option "Jetzt ausführen" haben Sie eine bessere Kontrolle darüber, wie Hintergrundprozesskomponenten verwendet werden, und Sie können die Last besser vorhersagen. Dies gilt nicht für Aufträge, die für geplante Vorgänge generiert werden, und sie sind davon nicht betroffen. Weitere Informationen zum Konfigurieren dieser Einstellung finden Sie unter [Servereinstellungen (Allgemein und Anpassung)](https://help.tableau.com/current/server-linux/de-de/maintenance_set.htm).

## Zugehörige Inhalte

- [Verbesserung der Synchronisationsleistung von Gruppen](https://help.tableau.com/current/server-linux/de-de/groups_globalsync.htm#Improvin)