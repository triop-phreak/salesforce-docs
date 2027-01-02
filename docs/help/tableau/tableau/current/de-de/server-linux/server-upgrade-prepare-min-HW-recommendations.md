---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1020632eba3546f9ff3c85272d06ede41b8d228ef101202630ec759cc8e97c1b
title: Server-Upgrade – Hardware-Mindestempfehlungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5343962a0d7e98a96ef68940e2a74ad07cdee2b890aef00041dea1cff897a507
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Hardware-Mindestempfehlungen

In Produktionsumgebungen müssen die Computer, auf denen Tableau Server aktualisiert werden soll, die Mindestempfehlungen erfüllen oder übertreffen. Dies sind allgemeine Empfehlungen. Die tatsächlichen Systemanforderungen für Tableau Server können sich abhängig von vielen Faktoren unterscheiden, einschließlich der Anzahl an Benutzern und der Anzahl und Größe von Extrakten. Wenn das Installationsprogramm feststellt, dass Ihr Computer die folgenden Empfehlungen nicht erfüllt, erhalten Sie eine Warnmeldung, können jedoch den Installationsprozess fortsetzen. Die hier aufgeführten Mindestempfehlungen dienen als allgemeine Richtlinie. Die Empfehlungen für Ihre Umgebung können jedoch variieren. Weitere Informationen finden Sie im [Abschnitt Hardwareempfehlungen](https://help.tableau.com/current/server/de-de/server_baseline_config.htm#hardware-recommendations) des Themas [Empfohlene Basiskonfiguration](https://help.tableau.com/current/server/de-de/server_baseline_config.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installationstyp</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Prozessor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Freier Festplattenspeicher</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Einzelknoten</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-Bit (x86_64 Chipsets)</li><li>Muss SSE4.2- und POPCNT-Anweisungssätze unterstützen</li><li>ARM-basierte Prozessoren werden nicht unterstützt</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;Kerne (16&nbsp;vCPUs), 2,0&nbsp;GHz (oder besser)</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 und höher:</p><ul><li>128 GB</li></ul><p>Version 2021.4.0 bis Version 2022.1.x:</p><ul><li>64 GB</li></ul><p>Version 2021.3.x und früher:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Wenn Sie Tableau Prep Conductor zu Ihrer Tableau Server-Installation hinzufügen, empfehlen wir Ihnen, einen zweiten Knoten hinzuzufügen und diesen der Ausführung von Tableau Server Prep Conductor zu widmen. Dieser Knoten sollte mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM aufweisen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Empfohlener Auslagerungsspeicher: . Die Quadratwurzel des System-RAM oder 8 GB, je nachdem, welcher Wert größer ist.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Mehrknoten- und Unternehmensbereitstellungen</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Technische Hilfe erhalten Sie direkt bei Tableau.</p><p>Knoten müssen die minimalen Empfehlungen erfüllen oder übertreffen, außer:</p><ul><li><p>Dedizierte Hintergrundprozesskomponenten-Knoten, auf denen bis zu zwei Instanzen der Hintergrundprozesskomponente ausgeführt werden, wofür 4&nbsp;Kerne akzeptabel sein dürften.</p></li><li><p>Spezieller Knoten für Tableau Prep Conductor: Mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM.</p></li><li><p>Dedizierter Knoten für Independent Gateway: Mindestens 2&nbsp;Kerne (4&nbsp;vCPUs), 8&nbsp;GB&nbsp;RAM und 100&nbsp;GB freier Festplattenspeicher.</p></li></ul></td></tr></tbody></table>

**Wichtig:** Die Anforderungen an den Festplattenspeicher können erst bei der Initialisierung von TSM geprüft werden. Wenn Ihr Festplattenspeicher nicht ausreicht, erfahren Sie dies erst nach der Installation des Tableau Server-Pakets.

50 GB freier Festplattenplatz, wobei mindestens 15 GB dem Verzeichnis `/opt` und der Rest dem Verzeichnis `/var` zur Datenspeicherung zugewiesen sind.

- Der freie Datenträgerspeicher wird berechnet, nachdem das Tableau Server-Einrichtungsprogramm entpackt wurde. Für das Installationsprogramm wird etwa 1 GB Festplattenspeicher benötigt. Möglicherweise müssen Sie zusätzlichen Festplattenplatz zuweisen. Dies ist abhängig von verschiedenen Faktoren, wie z.B. ob Sie Extrakte verwenden werden.
    
    Die Kern-Tableau-Server-Bits müssen in einem Verzeichnis installiert werden, in dem mindestens 15 GB freier Festplattenspeicher vorhanden sind. Wenn Sie versuchen, Tableau Server auf einem Computer zu installieren, der über nicht genügend Speicherplatz verfügt, wird zwar das Tableau Server-Paket installiert, Sie können aber nicht mit dem Setup fortfahren. Standardmäßig ist der Installationsort das Verzeichnis `/opt`. Der Installationspfad für Tableau Server auf RHEL-Distributionen lässt sich ändern.
    
    Wenn Sie planen, Extrakte in hohem Maße zu verwenden, müssen Sie eventuell zusätzlichen Speicherplatz reservieren. Sie können bei der Installation ein anderes Verzeichnis für den Daten-(Extraktions-)Speicher angeben.
- **Anforderungen an den an das Netzwerk angeschlossenen Speicherplatz für den externen Dateispeicher:** Wenn Sie [Tableau Server mit dem externen Dateispeicher](https://help.tableau.com/current/server-linux/de-de/server_external_filestore_storage.htm) konfigurieren möchten, müssen Sie die Menge an Speicherplatz abschätzen, die für den an den Netzwerk angeschlossenen Speicher reserviert werden soll.
    
    Schätzung der Speichergröße: Sie müssen die Speichermenge berücksichtigen, die zum Veröffentlichen und Aktualisieren von Extrakten erforderlich ist. Außerdem müssen Sie die Größe der Repository-Sicherungsdatei berücksichtigen, es sei denn, Sie wählen ausdrücklich die Option, der separaten Repository-Sicherung, wie im Thema [Option 2: Separates Sichern des Repositorys](https://help.tableau.com/current/server-linux/de-de/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) beschrieben.
    
    - Extrakte:
        - Berücksichtigen Sie die Anzahl Extrakte, die in Tableau Server veröffentlicht wird, sowie die Größe der einzelnen Extrakte. Testen Sie die Anforderungen, indem Sie verschiedene Extrakte in Tableau Server veröffentlichen und dann den verwendeten Festplattenspeicher prüfen. Mithilfe dieses Festplattenspeicherwerts können Sie ermitteln, wie viele Extrakte im Lauf der Zeit in Tableau Server veröffentlicht werden und inwieweit die Größe der einzelnen vorhandenen Extrakte zunimmt.
        - Berücksichtigen Sie den vom temp-Verzeichnis benötigten Speicherplatz bei einer Extraktaktualisierung. Für das temp-Verzeichnis, wo ein Extrakt während einer Aktualisierung gespeichert wird, kann die dreifache Größe der finalen Extraktdatei erforderlich sein.
    - Repository-Sicherung:
        - Um eine Schätzung der Repository-Daten zu erhalten, überprüfen Sie die Größe des Verzeichnisses `<data directory>/pgsql/data/base`.
        - Um die genaue Größe der Repository-Daten zu erhalten, öffnen Sie die Sicherungsdatei, und verwenden Sie die Größe der `workgroup.pg_dump` Datei.
- Die Anzahl der Kerne basiert auf "physischen" Kernen. Physische Kerne können die tatsächliche Serverhardware oder Kerne auf einem virtuellen Computer (Virtual Machine, VM) repräsentieren. Hyper-Threading wird beim Zählen der Kerne ignoriert.
- Der angezeigte RAM ist der Mindestwert für eine Installation mit einem Knoten. Die Installation kann je nach Aktivität, Anzahl der Benutzer und Hintergrundaufträgen möglicherweise mit mehr RAM besser funktionieren.

Die gesamte Liste der Empfehlungen und die Mindestanforderungen finden Sie unter [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_hardware_min.htm). Hardware-Details, die Tableau intern für die Skalierungsprüfung verwendet, finden Sie unter [Hardwareempfehlungen für Produktionsinstallationen](https://help.tableau.com/current/server-linux/de-de/server_baseline_config.htm#Hardware).

Hardware-Empfehlungen für Tableau Server in der Cloud finden Sie unter den folgenden Themen:

- [Auswählen des Typs und der Größe einer AWS-Instanz](https://help.tableau.com/current/server-linux/de-de/ts_aws_virtual_machine_selection.htm)
- [Auswählen des Typs und der Größe eines virtuellen Computers für die Google Compute Engine](https://help.tableau.com/current/server-linux/de-de/ts_gcp_virtual_machine_selection.htm)
- [Auswählen des Typs und der Größe eines virtuellen Computers für Microsoft Azure](https://help.tableau.com/current/server-linux/de-de/ts_azure_virtual_machine_selection.htm)

Fahren Sie mit [Server-Upgrade – Überprüfen der Änderungen](https://help.tableau.com/current/server-linux/de-de/server-upgrade-prepare-whats-changed.htm) fort.