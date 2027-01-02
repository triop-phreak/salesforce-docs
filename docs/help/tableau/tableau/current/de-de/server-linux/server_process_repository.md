---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ad6148d95905fabc68db1e05ea342b86a875feeb759a7dbeb182689dc108390
title: Tableau Server-Repository
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36ebea8a71a1d1cf40e8ae693994c3e00a48db9172996a765680c95b5b606d7f
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Repository

Das Tableau Server-Repository ist eine Datenbank, die Serverdaten speichert. Zu diesen Daten zählen Informationen über Tableau Server-Benutzer, -Gruppen, -Gruppenzuweisungen, -Berechtigungen, -Projekte, -Datenquellen, -Arbeitsmappen, -Extraktmetadaten und -Aktualisierungsinformationen.

Das Repository wird auch als _PostgreSQL_\-Repository oder -Datenbank bezeichnet.

**Wichtig:** Ändern Sie das Repository nicht direkt. Dies kann dazu führen, dass Tableau Server nicht mehr funktioniert. Nach Kundenänderungen am Repository kann Ihre Installation von Tableau nicht mehr unterstützt werden.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repository</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Repository-Status auf der Seite "Status" sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch das Repository generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Bevorzugtes aktives Repository

Beim Konfigurieren von Tableau Server haben Sie die Möglichkeit, einen Knoten als bevorzugtes aktives Repository anzugeben. Wenn Tableau Server für Repository-Failover konfiguriert ist, entspricht der bevorzugte aktive Repository-Knoten dem für das aktive Repository verwendeten Knoten. Dies ist ein optionaler Schritt. Wenn Sie keinen bevorzugten aktiven Repository-Knoten angeben, wählt Tableau Server den aktiven Repository-Knoten beim Startvorgang aus.

Verwenden Sie zum Konfigurieren des bevorzugten aktiven Repositorys den Befehl `tsm configuration set`, um die Option `pgsql.preferred_host` zu konfigurieren:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Hinweis:** Der `host_name` ist abhängig von der Groß-/Kleinschreibung und muss mit dem Knotennamen übereinstimmen, der in der Ausgabe von `tsm status -v` angezeigt wird.

Konfigurieren Sie einen bevorzugten aktiven Repositoryknoten, wenn Tableau Server einen bestimmten Knoten beim Startvorgang auswählen soll. Sie möchten dies möglicherweise vornehmen, wenn Sie über einen bestimmten Server verfügen, den Sie für Ihr aktives Repository (beispielsweise ein Computer mit mehr Datenträgerspeicher oder Arbeitsspeicher) verwenden möchten oder wenn Sie benutzerdefinierte Verwaltungsansichten verwenden. Benutzerdefinierte Verwaltungsansichten verfügen über integrierte Verbindungsinformationen, die auf das Repository verweisen, für das Sie die Ansichten erstellt haben. Weitere Informationen zur Herstellung einer Verbindung zum Tableau Server-Repository finden Sie im Abschnitt [Erfassen von Daten mit dem Tableau Server-Repository](https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm).

## Der Befehl failoverrepository

Wenn ein Failover vorliegt und Ihr passives Repository aktiv wurde, wird das aktive Repository beibehalten, bis entweder Tableau Server neu gestartet wird oder Sie den Befehl `tsm topology failover-repository` verwenden, um zurückzuwechseln. Geben Sie an, welches Repository aktiv sein soll, oder geben Sie an, dass das bevorzugte aktive Repository (sofern konfiguriert) wieder aktiv sein sollte. Weitere Informationen finden Sie im Abschnitt [tsm topology failover-repository](https://help.tableau.com/current/server-linux/de-de/cli_topology_tsm.htm#TSMFailoverRepository).

## Andere Artikel in diesem Abschnitt