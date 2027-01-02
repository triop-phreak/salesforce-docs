---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 952c787c9aeda5037310720f3cf984ac4115f57b91456a3aa8b0cd044bff635f
title: Hyper HBI-Dienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bdf3c29cbf934eec9b1ec461eaa1990665c96f5ff28327f03fcd50792acda17
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Zum Hauptinhalt springen](#main-content)

# Hyper HBI-Dienst

Der Hyper HBI-Dienst unterstützt WAII-Abfragen in natürlicher Sprache.Er führt einen dedizierten Hyper-Prozess aus, der das vom WAII-Dienst erzeugte KI-generierte SQL ausführt und HBI (VizQL-Datendienst) über Arrow Flight-UDFs (User-Defined Functions) aufruft.Er läuft separat zum Hyper-Prozess, der Extraktabfragen verarbeitet.

Der Hyper HBI-Dienst ist verfügbar, wenn Sie über eine Server+-Lizenz verfügen und die WAII-Funktion aktiviert ist.Er ist nicht verfügbar, wenn der FIPS-Modus aktiviert ist, da der Waii-Dienst nicht FIPS-kompatibel ist.

**Wichtig:** Dieser Dienst erfordert eine spezifische Konfiguration von PostgreSQL (dem Repository). Andernfalls kann er nicht installiert oder aktiviert werden.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/current/server-linux/de-de/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Hyper HBI Service-Prozesses kann auf der Statusseite angezeigt und über die TSM-Befehlszeile mit dem Befehl <code>tsm status -v</code> abgerufen werden.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Tableau Statistical Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.Protokolldateien haben das Präfix „hyperhbi_0“.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen bei einem Ausfall des Hyper HBI-Dienstes

Wenn der Hyper HBI-Dienst ausfällt, wird er vom TSM-Dienstmanager nach 300 Sekunden automatisch neu gestartet.Während Hyper HBI ausgefallen ist, können WAII-Abfragen nicht ausgeführt werden.Standardmäßige Hyper- und Extraktabfragen sind nicht betroffen, da sie einen separaten Prozess verwenden.

## Topologie und Konfiguration

- Standardmäßig wird Hyper HBI auf dem Primärknoten installiert.
- Hyper HBI ist auf eine einzelne Instanz in einer Tableau Server\-Installation beschränkt und kann derzeit nicht für Hochverfügbarkeit ausgelegt werden.
- Wir empfehlen Ihnen, den WAII-Dienst und den VizQL-Datendienst auf demselben Knoten wie Hyper HBI auszuführen, passend zur standardmäßigen Einzelknoten-Topologie.
- Keine Topologiebeschränkung verhindert, dass ein Dienst einen Knoten gemeinsam mit Hyper HBI nutzt.
- Hyper HBI wird eins zu eins mit dem WAII-Dienst gekoppelt, und TSM lässt höchstens eine Instanz zu.Wenn die WAII-Funktion aktiviert ist (Standard) und der Server über eine Server+-Lizenz verfügt, erfordert TSM eine Instanz.Die Lizenz fügt es automatisch der Topologie hinzu.Wenn eine Instanz von Hyper HBI hinzugefügt wird, müssen Sie die Konfigurationsänderung anwenden, wodurch der Server neu gestartet und der Hyper HBI-Dienst gestartet wird.Nach der Lizenzierung können Sie Hyper HBI auf einen anderen Knoten verschieben, Sie können es jedoch nicht vollständig aus Ihrer Serverinstallation entfernen.

## Hochverfügbarkeit

Das standardmäßige Hyper HBI ist eine einzelne Instanz, die auf dem Primärknoten ausgeführt wird.Hyper HBI ist auf eine einzige Instanz beschränkt und kann daher derzeit nicht für Hochverfügbarkeit ausgelegt werden.

In Clustern mit mehreren Knoten empfehlen wir, Hyper HBI, den WAII-Dienst und HBI vom Primärknoten auf einen dedizierten Knoten zu verschieben, um die KI-Last zu isolieren.

Ausgeführt wird nur ein einziger Hyper HBI-Prozess, sodass bei dessen Ausfall die Ausführung von WAII-Abfragen gestoppt wird, bis der Hyper HBI-Prozess neu gestartet wird.Anfragen werden nicht an eine andere Instanz umgeleitet.Andere Serverfunktionen bleiben hiervon unberührt.

## Empfehlungen zu Leistung und Skalierung

Hyper HBI kann CPU- und RAM-intensiv sein.Wir empfehlen, Tableau Server zu überwachen und die Bereitstellung bei Bedarf anzupassen, indem Sie Hyper HBI auf einem separaten Knoten isolieren oder Serverressourcen hinzufügen.

Da Sie auf eine einzige Instanz von Hyper HBI beschränkt sind, können Sie keine zusätzlichen Instanzen hinzufügen, um über mehrere Knoten hinweg zu skalieren.