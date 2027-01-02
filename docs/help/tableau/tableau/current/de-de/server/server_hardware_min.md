---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c749e20f692a16105434802bbb6cec112e85a4afba073704f1c8358deb6824de
title: Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/de-de/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 996a11ba9b3e8110e4c7e352ef6debb9849ba7d500b9771c8757052f84253aba
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server

Für alle Computer, auf denen Tableau Server ausgeführt wird (physische Hardware und VMs), gelten die folgenden Hardware-Mindestanforderungen und -Mindestempfehlungen:

- **Mindestanforderungen für die Installation** bezeichnen die mindestens erforderliche Hardware, die der Computer aufweisen muss, damit Tableau Server installiert werden kann. Es wird nicht empfohlen, Tableau Server auf Servern mit diesen Werten laufen zu lassen, auch nicht zu Testzwecken. Je nachdem, welche Funktionen Sie lizenziert haben und nutzen, kann es zu Leistungseinbußen und unrealistischen Ergebnissen kommen. In bestimmten Fällen kann Tableau Server ohne mindestens 20 GB Arbeitsspeicher nicht gestartet werden.
    
    Für Prototyping und Proof of Concept (PoC)-Tests empfehlen wir Ihnen Tableau Cloud. So haben Sie die Möglichkeit, Tableau Server auf einer entsprechend dimensionierten Hardware zu testen.
- **Mindestempfehlungen an die Produktion** gehen über die Mindestanforderungen für die Installation hinaus und stellen die Mindesthardwarekonfiguration dar, die Sie für die Installation auf den meisten Produktionsknoten verwenden sollten. Wenn Ihr Computer den Mindestanforderungen für die Installation entspricht, nicht aber diese Empfehlungen erfüllt, wird vom Installationsprogramm eine Warnmeldung angezeigt. Sie können jedoch trotzdem mit der Installation fortfahren. Für bestimmte Knoten, die bestimmten Aufgaben und Prozessen gewidmet sind, wie z. B. Hintergrundprozesskomponente oder Prep, können Sie möglicherweise Server verwenden, die diese Mindestempfehlung nicht erfüllen.
    
    Die hier aufgeführten Mindestempfehlungen dienen als allgemeine Richtlinie. Die Empfehlungen für Ihre Umgebung können jedoch variieren. Weitere Informationen finden Sie im [Abschnitt Hardwareempfehlungen](https://help.tableau.com/current/server/de-de/server_baseline_config.htm#hardware-recommendations) des Themas [Empfohlene Basiskonfiguration](https://help.tableau.com/current/server/de-de/server_baseline_config.htm).

Darüber hinaus darf Tableau Server nicht auf einem physischen Computer oder auf einer VM-Instanz installiert werden, wenn dort auch ressourcenintensive Anwendungen wie Datenbanken oder Anwendungsserver ausgeführt werden, oder auf einer VM-Instanz, die gemeinsame Ressourcen nutzt.

**Hinweis**:Wenn Sie Tableau Server auf einem Computer installieren, der die Hardware-Mindestanforderungen erfüllt, jedoch nicht mindestens 8 Cores und 16 GB Arbeitsspeicher aufweist, wird die Standardanzahl der Instanzen bei allen installierten Prozessen bewusst auf eine Instanz pro Prozess gesenkt. Weitere Informationen zu Prozessen finden Sie unter [Grenzwerte für Serverprozesse](https://help.tableau.com/current/server/de-de/distrib_process.htm).

Suchen Sie nach Tableau Server für Linux? Informationen finden Sie unter [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_hardware_min.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.")

## Hardware-Mindestanforderungen für die Installation

Wir empfehlen dringend, alle Proof of Concept (PoC)-Tests oder Prototyping mit Tableau Cloud durchzuführen. Damit ist gewährleistet, dass Sie auf Systemen mit ausreichenden Ressourcen arbeiten.

Der Computer, auf dem Sie Tableau Server installieren oder aktualisieren, muss die Hardware-Mindestanforderungen für die Installation erfüllen. Wenn das Installationsprogramm feststellt, dass Ihr Computer die folgenden Anforderungen nicht erfüllt, können Sie Tableau Server nicht installieren. Die Erfüllung dieser Anforderungen ist keine Garantie dafür, dass Sie Tableau Server erfolgreich testen können.

Weitere Informationen über die Ermittlung der Hardware durch das Setup-Programm finden Sie unter [Ermitteln der Computer-Hardware](#Determin).

**Hardware-Mindestanforderungen**

Diese Mindestanforderungen gelten für die Installation von Tableau Server. Ein erfolgreiches Testen oder Verwenden garantieren sie nicht. Mindestanforderungen für Produktionsumgebungen finden Sie unter [Hardware-Mindestempfehlungen für die Produktion](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Prozessor</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Freier Festplattenspeicher</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64-bit (x64 Chipsets)</li><li>Muss SSE4.2- und POPCNT-Anweisungssätze unterstützen</li><li>ARM-basierte Prozessoren werden nicht unterstützt</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4&nbsp;Kerne (8&nbsp;vCPUs)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Version 2022.3 und höher:</p><ul><li>64 GB – Anfangsknoten</li><li>16 GB – zusätzliche Knoten</li></ul><p>Version 2022.1 und früher:</p><ul><li>16 GB – alle Knoten</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- Der freie Datenträgerspeicher wird berechnet, nachdem das Tableau Server-Einrichtungsprogramm entpackt wurde. Für das Installationsprogramm wird etwa 1 GB Festplattenspeicher benötigt. Möglicherweise müssen Sie zusätzlichen Festplattenplatz zuweisen. Dies ist abhängig von verschiedenen Faktoren, wie z.B. ob Sie Extrakte verwenden werden.
- Die Anzahl der Kerne basiert auf "physischen" Kernen. Physische Kerne können die tatsächliche Serverhardware oder Kerne auf einem virtuellen Computer (Virtual Machine, VM) repräsentieren. Hyper-Threading wird beim Zählen der Kerne ignoriert.

## Hardware-Mindestempfehlungen für die Produktion

In Produktionsumgebungen müssen die Computer, auf denen Tableau Server installiert oder aktualisiert werden soll, in den meisten Fällen die Mindestempfehlungen für die Hardware erfüllen oder übertreffen. Dies sind allgemeine Empfehlungen. Die tatsächlichen Systemanforderungen für Tableau Server können sich abhängig von vielen Faktoren unterscheiden, einschließlich der Anzahl an Benutzern und der Anzahl und Größe von Extrakten sowie von den lizenzierten Funktionen. Wenn das Installationsprogramm feststellt, dass Ihr Computer die folgenden Empfehlungen nicht erfüllt, erhalten Sie eine Warnmeldung, können jedoch den Installationsprozess fortsetzen. Weitere Informationen finden Sie unter [Hardwareempfehlungen für Produktionsinstallationen](https://help.tableau.com/current/server/de-de/server_baseline_config.htm#Hardware).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installationstyp</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Prozessor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Freier Festplattenspeicher</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Einzelknoten</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-Bit (x86_64 Chipsets)</li><li>Muss SSE4.2- und POPCNT-Anweisungssätze unterstützen</li><li>ARM-basierte Prozessoren werden nicht unterstützt</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;Kerne (16&nbsp;vCPUs), 2,0&nbsp;GHz (oder besser)</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 und höher:</p><ul><li>128 GB</li></ul><p>Version 2021.4.0 bis Version 2022.1.x:</p><ul><li>64 GB</li></ul><p>Version 2021.3.x und früher:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Wenn Sie Tableau Prep Conductor zu Ihrer Tableau Server-Installation hinzufügen, empfehlen wir Ihnen, einen zweiten Knoten hinzuzufügen und diesen der Ausführung von Tableau Server Prep Conductor zu widmen. Dieser Knoten sollte mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM aufweisen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Empfohlener Auslagerungsspeicher: Standardmäßige Windows-Auslagerungsdatei-Einstellung. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Mehrknoten- und Unternehmensbereitstellungen</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Technische Hilfe erhalten Sie direkt bei Tableau.</p><p>Knoten müssen die minimalen Empfehlungen erfüllen oder übertreffen, außer:</p><ul><li><p>Dedizierte Hintergrundprozesskomponenten-Knoten, auf denen bis zu zwei Instanzen der Hintergrundprozesskomponente ausgeführt werden, wofür 4&nbsp;Kerne akzeptabel sein dürften.</p></li><li><p>Spezieller Knoten für Tableau Prep Conductor: Mindestens 4&nbsp;Kerne (8&nbsp;vCPUs) und 16&nbsp;GB RAM.</p></li><li><p>Dedizierter Knoten für Independent Gateway: Mindestens 2&nbsp;Kerne (4&nbsp;vCPUs), 8&nbsp;GB&nbsp;RAM und 100&nbsp;GB freier Festplattenspeicher.</p></li></ul></td></tr></tbody></table>

**Wichtig:** Die Anforderungen an den Festplattenspeicher können erst bei der Initialisierung von TSM geprüft werden.

- Der freie Datenträgerspeicher wird berechnet, nachdem das Tableau Server-Einrichtungsprogramm entpackt wurde. Für das Installationsprogramm wird etwa 1 GB Festplattenspeicher benötigt. Möglicherweise müssen Sie zusätzlichen Festplattenplatz zuweisen. Dies ist abhängig von verschiedenen Faktoren, wie z.B. ob Sie Extrakte verwenden werden.
- **Anforderungen an den an das Netzwerk angeschlossenen Speicherplatz für den externen Dateispeicher:** Wenn Sie [Tableau Server mit dem externen Dateispeicher](https://help.tableau.com/current/server/de-de/server_external_filestore_storage.htm) konfigurieren möchten, müssen Sie die Menge an Speicherplatz abschätzen, die für den an den Netzwerk angeschlossenen Speicher reserviert werden soll.
    
    Schätzung der Speichergröße: Sie müssen die Speichermenge berücksichtigen, die zum Veröffentlichen und Aktualisieren von Extrakten erforderlich ist. Außerdem müssen Sie die Größe der Repository-Sicherungsdatei berücksichtigen, es sei denn, Sie wählen ausdrücklich die Option, der separaten Repository-Sicherung, wie im Thema [Option 2: Separates Sichern des Repositorys](https://help.tableau.com/current/server/de-de/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) beschrieben.
    
    - Extrakte:
        - Berücksichtigen Sie die Anzahl Extrakte, die in Tableau Server veröffentlicht wird, sowie die Größe der einzelnen Extrakte. Testen Sie die Anforderungen, indem Sie verschiedene Extrakte in Tableau Server veröffentlichen und dann den verwendeten Festplattenspeicher prüfen. Mithilfe dieses Festplattenspeicherwerts können Sie ermitteln, wie viele Extrakte im Lauf der Zeit in Tableau Server veröffentlicht werden und inwieweit die Größe der einzelnen vorhandenen Extrakte zunimmt.
        - Berücksichtigen Sie den vom temp-Verzeichnis benötigten Speicherplatz bei einer Extraktaktualisierung. Für das temp-Verzeichnis, wo ein Extrakt während einer Aktualisierung gespeichert wird, kann die dreifache Größe der finalen Extraktdatei erforderlich sein.
    - Repository-Sicherung:
        - Um eine Schätzung der Repository-Daten zu erhalten, überprüfen Sie die Größe des Verzeichnisses `<data directory>/pgsql/data/base`.
        - Um die genaue Größe der Repository-Daten zu erhalten, öffnen Sie die Sicherungsdatei, und verwenden Sie die Größe der `workgroup.pg_dump` Datei.
- Die Anzahl der Kerne basiert auf "physischen" Kernen. Physische Kerne können die tatsächliche Serverhardware oder Kerne auf einem virtuellen Computer (Virtual Machine, VM) repräsentieren. Hyper-Threading wird beim Zählen der Kerne ignoriert.
- Der angezeigte RAM ist der Mindestwert für eine Installation mit einem Knoten. Die Installation kann je nach Aktivität, Anzahl der Benutzer und Hintergrundaufträgen möglicherweise mit mehr RAM besser funktionieren.

Die gesamte Liste der Empfehlungen und die Mindestanforderungen finden Sie unter [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](#). Hardware-Details, die Tableau intern für die Skalierungsprüfung verwendet, finden Sie unter [Hardwareempfehlungen für Produktionsinstallationen](https://help.tableau.com/current/server/de-de/server_baseline_config.htm#Hardware).

Hardware-Empfehlungen für Tableau Server in der Cloud finden Sie unter den folgenden Themen:

- [Auswählen des Typs und der Größe einer AWS-Instanz](https://help.tableau.com/current/server/de-de/ts_aws_virtual_machine_selection.htm)
- [Auswählen des Typs und der Größe eines virtuellen Computers für die Google Compute Engine](https://help.tableau.com/current/server/de-de/ts_gcp_virtual_machine_selection.htm)
- [Auswählen des Typs und der Größe eines virtuellen Computers für Microsoft Azure](https://help.tableau.com/current/server/de-de/ts_azure_virtual_machine_selection.htm)

## Ermitteln der Computer-Hardware

Um zu ermitteln, über wie viele physische Kerne ein Computer verfügt, führt Tableau Server eine Abfrage beim Betriebssystem durch. Um die Hardwareinformationen anzuzeigen, die das Einrichtungsprogramm auf Ihrem Computer ermittelt hat, öffnen Sie die Datei `app-install.log` im folgenden Ordner auf Ihrem Computer, in den Sie Tableau Server installieren:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

Suchen Sie in der Datei `app-install.log` nach Zeilen, die wie folgt aussehen: In diesen Zeilen werden Informationen über die physischen Kerne bereitgestellt, die das Einrichtungsprogramm ermittelt hat und die verwendet werden, um die Anzahl Kerne für die Lizenzierung und den erkannten Systemspeicher zu ermitteln.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### Manuelle Ermittlung der Kerne im Computer

**Hinweis:** Dieses Verfahren ersetzt einen älteren Prozess zur Bestimmung der Anzahl der Kerne mithilfe von WMIC, der von Microsoft eingestellt wurde.

Um manuell zu ermitteln, über wie viele physische Kerne Ihr Server verfügt, können Sie PowerShell verwenden. Dies ist hilfreich, wenn Sie nicht wissen, ob Ihr Computer die Hardware-Mindestanforderungen für das Installieren von Tableau Server erfüllt.

1. Öffnen Sie PowerShell.
2. Geben Sie den folgenden Befehl ein, der sowohl die logischen Prozessoren als auch die physischen Kerne auflistet:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![In einem Eingabeaufforderungsfenster werden die Geräte-ID und die Anzahl der Kerne für die CPU eines Computers angezeigt.](/tableau/current/de-de/server/de-de/Img/server_hardware_cores-powershell.jpg)
    
    Im Beispiel oben verfügt der Server insgesamt über 18 physische Kerne, d. h. 36 logische Kerne.