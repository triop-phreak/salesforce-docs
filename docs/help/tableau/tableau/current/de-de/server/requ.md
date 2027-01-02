---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b426fc9b8046f869db875f34b02bc65947fa76330760e53044fd152ffa3c9c2
title: Vor der Installation ...
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/requ.md
canonical_url: https://help.tableau.com/current/server/de-de/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56ec58251497ca7f92d4c44d5acaf2c38cf94177fc0c7d8ae2e68b5127b4ff28
description: Understand requirements and recommendations before installing Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Vor der Installation ...

**Hinweis:** Zusätzliche Informationen zu technischen Daten für Tableau Server finden Sie auf der Tableau-Website [hier](http://www.tableau.com/de-de/products/techspecs#server "Technische Daten zu Tableau Server").

Dieses Thema enthält Anforderungen und Empfehlungen, die Sie beachten sollten, bevor Sie Tableau Server in einer Produktionsumgebung installieren.

- Wenn Sie mit Tableau Server noch nicht vertraut sind und das Produkt in Ihrer Organisation bereitstellen möchten, sollten Sie Tableau Server zunächst als einen einzelnen Server in einer Testumgebung bereitstellen. Am einfachsten führen Sie eine Einzelserverinstallation durch, indem Sie den unter [Schnellstartinstallation](https://help.tableau.com/current/server/de-de/jumpstart.htm) aufgeführten Schritten folgen.
- Wenn Sie Tableau Server in einem verteilten Cluster bereitstellen, überprüfen Sie zusätzlich zu den in diesem Thema beschriebenen Anforderungen und Empfehlungen [Verteilte Anforderungen](https://help.tableau.com/current/server/de-de/distrib_requ.htm).

## Validierung Ihres Serverbereitstellungsplans

Bevor Sie die Installation einer neuen Tableau Server-Bereitstellung in Ihrem Unternehmen angehen, müssen Sie sorgfältig abwägen, welche Optionen Sie haben. Für die meisten Unternehmen wird Tableau Cloud als Analytiklösung zuverlässiger, leistungsfähiger und kostengünstiger als eine lokal betriebene Bereitstellung von Tableau Server sein. Informationen über die Brauchbarkeit von Tableau Cloud für Ihr Unternehmen finden Sie in dem Blogbeitrag [Should I move my analytics to the cloud?](https://www.tableau.com/de-de/blog/should-i-move-my-analytics-cloud) (Sollten wir unsere Analytik in die Cloud verlegen?).

Sie nutzen bereits Tableau Server und möchten zu Tableau Cloud migrieren? Dann lesen Sie das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm).

## Hardwareempfehlungen für Produktionsinstallationen

Die folgende Liste enthält die _minimalen_ Hardware-Empfehlungen für eine produktiv genutzte Installation von Tableau Server auf einem einzelnen Knoten:

**Wichtig:** Bei diesen Empfehlungen handelt es sich um Mindestanforderungen, die möglicherweise nicht den Anforderungen Ihrer Installation und Organisation entsprechen. Es gibt beispielsweise eine Reihe von Faktoren, die sich auf den Speicherplatzbedarf auswirken können, einschließlich der Frage, ob Sie Extrakte, Schemata und die Anzahl der Arbeitsmappen auf dem Tableau Server veröffentlichen werden oder nicht. Weitere Informationen dazu, was sich auf die Anforderungen an den freien Speicherplatz auswirken kann, finden Sie unter [Festplattenspeicheranforderungen](https://help.tableau.com/current/server/de-de/requ_diskspace.htm).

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

Die gesamte Liste der Empfehlungen und die Mindestanforderungen finden Sie unter [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](https://help.tableau.com/current/server/de-de/server_hardware_min.htm). Hardware-Details, die Tableau intern für die Skalierungsprüfung verwendet, finden Sie unter [Hardwareempfehlungen für Produktionsinstallationen](https://help.tableau.com/current/server/de-de/server_baseline_config.htm#Hardware).

Bei öffentlichen Cloud-Bereitstellungen auf Amazon Web Services und der Google Cloud-Plattform handelt es sich bei der "vCPU" tatsächlich um einen CPU-Hyper-Thread und nicht um vollständige CPU-Cores. Für Cloud-Instanzen benötigen Sie also doppelt so viele vCPU, wie in den Tableau Server-Anforderungen für CPU-Kerne angegeben ist (mindestens 8 vCPU für eine minimale Testinstallation, für eine Einzelknoten-Installation werden 16 vCPU empfohlen).

## Betriebssystemanforderungen

Die folgenden 64-Bit-Betriebssysteme von Microsoft Windows Server werden unterstützt:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 – 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019&nbsp;(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Hinweis:</strong>&nbsp;Windows Server 2022 wird <em>nicht </em>in Versionen vor 2023.3.1 unterstützt. Seit April 2023 blockieren Installationsprogramme für alle Versionen vor 2023.3.1 von Tableau Server unter Windows die Installation unter Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

Alle Knoten in einem Cluster mit mehreren Knoten müssen über denselben Betriebssystemtyp und dieselbe Hauptversion dieses Betriebssystems verfügen. Zum Beispiel, alle Windows Server 2022-Knoten.

Sie können eine Mehrknoteninstanz von Tableau Servers nicht auf einer Kombination aus Linux- und Windows-Knoten installieren.

## Installationsverzeichnis

Tableau Server wird standardmäßig auf dem Systemlaufwerk installiert. Das Systemlaufwerk ist das Laufwerk, auf dem Windows installiert ist. In den meisten Fällen lautet das Systemlaufwerk "C:\\". In diesem Standardfall wird Tableau Server in den folgenden Verzeichnissen installiert:

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Geben Sie auf einem Network File System (NFS)-Volume keinen symbolischen Link und keinen Datenverzeichnis-Speicherort an.

### Nicht standardmäßige Installationspfade

Statt die Installation auf dem Systemlaufwerk vorzunehmen, installieren einige Organisationen Anwendungen auf einem separaten Laufwerk. Während der Einrichtung (oder bei automatisierter Installation) können Sie einen anderen Installationspfad angeben. Wenn Sie bei der Einrichtung ein anderes Installationsverzeichnis oder einen anderen Ordnerpfad auswählen, wird das Datenverzeichnis von Tableau Server in demselben Pfad installiert. Der Standardpfad `` `C:\ProgramData\Tableau\Tableau Server` `` wird demnach nicht erstellt, wenn Sie eine Installation an einem nicht standardmäßigen Ort vornehmen.

Wenn die Installation an einem nicht standardmäßigen Speicherort erfolgt, müssen Sie Folgendes beachten:

- Sie müssen Berechtigungen vom Typ "'Als Dienst ausführen'-Konto" möglicherweise manuell konfigurieren. Wenn Sie das vordefinierte lokale Konto "NetworkServices" nicht als "Als Dienst ausführen"-Konto verwenden, müssen Sie Berechtigungen für das Konto festlegen, das Sie verwenden. Sie müssen diese Berechtigungen festlegen, nachdem Sie Tableau Server installiert haben. Siehe [Prüfen der Ordnerberechtigungen](https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm).
- Protokolldateien werden unter `<installation path or drive>\data\tabsvc\logs` gespeichert. Der Pfad `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` in der Standardinstallation wird in `<installation path or drive>\data\tabsvc\logs` umgewandelt.
- Sie können denselben Speicherort angeben, wenn Sie ein Upgrade auf neuere Tableau Server-Versionen durchführen. Informationen zu Upgrades finden Sie im Abschnitt [Tableau Server-Upgrade-Übersicht](https://help.tableau.com/current/server/de-de/upgrade.htm).
    
    **Hinweis**: Wenn Sie Tableau Server auf virtuellen Computern lokal oder in der Cloud ausführen, achten Sie auf die potenziellen Komplikationen bei der Lizenzierung. Dies gilt unabhängig davon, ob Sie Tableau Server als Einzelplatz oder in einem Cluster ausführen. Wenn Sie auf dem virtuellen Computer einfach ein Upgrade von Tableau Server durchführen, ist Ihrerseits keine zusätzliche Aktion bezüglich der Lizenzierung erforderlich. Wenn Sie den virtuellen Computer klonen möchten, um eine neue Produktions- oder Testumgebung für das Upgrade zu erstellen, müssen Sie vor dem Klonen jegliche Tableau Server-Lizenzen deaktivieren. Wenn Sie dies nicht tun, kann dies zu einer nicht vertrauenswürdigen Lizenz der neuen Umgebung mit virtuellem Computer führen, und jegliche Upgrade-Versuche schlagen fehl.
    
    Stellen Sie zum Klonen eines virtuellen Computers sicher, dass die Lizenzierung von Tableau Server aufgehoben wurde (alle Lizenzen sind deaktiviert). Aktivieren Sie nach dem Klonen des virtuellen Computers dort die Tableau-Lizenz und fahren Sie mit dem Upgrade fort.
- Bei der Installation einer Tableau Server-Instanz mit mehreren Knoten muss der Installationsspeicherort (Pfad) auf jedem Knoten gleich sein.

## Tableau Prep Conductor

Tableau Prep Conductor ist einer der Prozesse auf Tableau Server. Er führt ein Schema aus, überprüft die Anmeldeinformationen und sendet Warnungen, wenn ein Schema fehlschlägt. Tableau Prep Conductor nutzt die Planungs- und Nachverfolgungsfunktionen von Tableau Server, sodass Sie automatisch Schemata ausführen können, um die Schema-Ausgabe zu aktualisieren, anstatt sich bei Tableau Prep Builder anzumelden und manuell einzelne Schemata auszuführen, wenn sich Ihre Daten ändern.

Tableau Prep Conductor wird separat lizenziert und ist über die Datenmanagement\-Lizenz verfügbar. Weitere Informationen zur Lizenzierung von Tableau Prep Conductor finden Sie unter [Lizenzieren von Datenmanagement](https://help.tableau.com/current/server/de-de/dm_license.htm).

Es wird empfohlen, Tableau Prep Conductor auf einem speziellen Knoten zu aktivieren. Weitere Informationen finden Sie unter:

- Wenn Sie einen neuen Tableau Server installieren, siehe [Schritt 1 (Neuinstallation): Installieren von Tableau Server mit Tableau Prep Conductor](https://help.tableau.com/current/server/de-de/prep_conductor_new_install.htm).
- Wenn Sie Tableau Prep Conductor zu einer bestehenden Installation von Tableau Server hinzufügen, siehe [Schritt 1 (Vorhandene Installation): Aktivieren von Tableau Prep Conductor](https://help.tableau.com/current/server/de-de/prep_conductor_add_to_existing_install.htm).

## Zusätzliche Anforderungen

Stellen Sie sicher, dass Ihre Umgebung außerdem die folgenden zusätzlichen Anforderungen erfüllt:

**Hostname**

- Tableau Server muss in der Lage sein, den Hostnamen zu einer IP-Adresse aufzulösen, entweder über den Domain Name Server (DNS) oder mit einer lokalen Hostdatei auf dem Computer, auf dem Tableau Server läuft. Standardmäßig werden Hostdateien unter `\Windows\System32\Drivers\etc\hosts` gespeichert.
- Nachdem Sie Tableau Services Manager während des Setup-Vorgangs gestartet haben, darf der Hostname des Servers nicht mehr geändert werden. Dies kann beispielsweise geschehen, wenn Sie das Paket "cloud-init" zum Initialisieren einer virtuellen Maschine verwenden und Tableau Server auf dieser virtuellen Maschine installieren.
- Hostnamen, die Unterstriche (\_) beinhalten, werden von Tableau Server nicht unterstützt.

**DNS-Reaktionsfähigkeit**

Die für die Tableau Server-Knoten konfigurierten DNS-Server müssen A- und AAAA-Datensatzabfragen für Hostnamen, die während der Laufzeit aufgelöst werden, schnell und zuverlässig beantworten. Dazu gehört auch, bei nicht registrierten Hostnamen zeitnah negative Antworten (z. B. NXDOMAIN) zurückzugeben. Langsame DNS-Antworten oder Zeitüberschreitungen können zu Verbindungs- und Abfrageverzögerungen führen.

**Statische IP-Adresse**

Der Computer, auf dem Sie Tableau Server installieren, muss über eine statische IPv4- oder IPv6-Adresse verfügen.

Wenn sowohl IPv4 als auch IPv6 aktiviert sind oder mehrere Netzwerkkarten (NICs) verwendet werden, kann es zu unerwartetem Verhalten kommen. Für weitere Informationen, siehe:

- **Für Tableau Server-Bereitstellungen, die auf Windows Server 2019 ausgeführt werden:** Änderungen am IPv6-Konfigurationsverhalten von Windows Server 2019 können dazu führen, dass IPv6 Vorrang vor IPv4 hat. Wie Sie feststellen, ob IPv6 Vorrang hat, erfahren Sie in dem Artikel [Tableau Server-IPs wurden geändert und nicht alle TSM-Dienste werden korrekt angezeigt](https://help.salesforce.com/s/articleView?id=001474911&type=1) in der Tableau Knowledgebase. Aktualisieren Sie dann Ihre Computereinstellungen entsprechend.
- **Wenn mehrere NICs verwendet werden:** Für Bereitstellungen, in denen mehrere Netzwerkkarten verwendet werden, erhalten Sie Best Practices unter [Problembehebung für inkonsistenten Prozessstatus](https://help.tableau.com/current/server/de-de/trouble_inconsistent_process_status.htm).

**Datenbanktreiber**

Zur Verbindung mit spezifischen Datenquellen müssen auf dem Computer, auf dem Sie Tableau Server installieren, die richtigen Datenbanktreiber installiert sein. Weitere Informationen finden Sie unter [Datenbanktreiber](https://help.tableau.com/current/server/de-de/dbdriver.htm).

**Verfügbare Ports**

TSM und Tableau Server benötigen jeweils einen verfügbaren TCP-Port, damit Sie darauf zugreifen können. TSM verwendet standardmäßig Port 8850 und der Tableau Server Gateway-Dienst den Port 80. Sie sollten sich vor der Installation von Tableau Server unbedingt vergewissern, dass weder Port 8850 noch Port 80 auf Ihrem System verwendet wird. Wenn diese Ports nicht verfügbar sind, können TSM- und Gateway-Ports dynamisch anderen Portnummern zugewiesen werden. Zurzeit besteht keine Möglichkeit, auf der Benutzeroberfläche anzuzeigen, welchen Ports sie zugewiesen wurden.

Wenn Sie Tableau Server auf einem Computer installieren, auf dem auch IIS ausgeführt wird (dies wird nicht empfohlen), sollten Sie die Gateway-Portnummer von Tableau ändern, um Konflikte mit IIS zu verhindern. Sie können während der Einrichtung einen anderen Gateway-Port angeben.

Weitere Informationen finden Sie unter [Tableau Services Manager-Ports](https://help.tableau.com/current/server/de-de/ports.htm).

**Lokale Firewall-Konfiguration**

Wenn Sie auf dem Computer, auf dem Tableau Server installiert werden soll, eine Firewall ausführen, müssen Sie die folgenden Standardports für den Datenverkehr des Tableau Servers öffnen. Alle Port-Nummern, außer 443, können geändert werden.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Port-ID</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Wird verwendet von ...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TYP DER INSTALLATION</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Alle</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Verteilte/hohe Verfügbarkeit</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. Wenn Tableau Server für SSL konfiguriert ist, leitet der Anwendungsserver Anforderungen an diesen Port um. Ändern Sie diesen Port nicht.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL-Datenbank.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Port zur Überprüfung von PostgreSQL-Backup</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereich der Ports, die standardmäßig für die dynamische Kartenerstellung von Tableau-Prozessen reserviert sind</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bereich der Ports, die von Tableau Server für den Lizenzdienst verwendet werden. Dieser Bereich muss auf dem Knoten geöffnet sein, auf dem der Lizenzdienst ausgeführt wird, und muss von anderen Knoten aus zugänglich sein. Der Anfangsknoten führt standardmäßig den Lizenzdienst aus.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Weitere Informationen finden Sie unter [Tableau Services Manager-Ports](https://help.tableau.com/current/server/de-de/ports.htm).

Informationen zur Konfiguration der lokalen Windows-Firewall finden Sie in der Microsoft-Produktdokumentation.

**Lokaler Administrator**

Das für das Setup verwendete Konto muss auf dem Windows-Computer, auf dem Tableau Server installiert ist, Mitglied der lokalen Administratorgruppe sein.

Standardmäßig benötigen Sie für die Ausführung der Webschnittstelle und der Befehlszeilentools von Tableau Services Manager (TSM) auch ein Konto mit lokalen Administratorrechten. Nachdem Sie Tableau Server installiert haben, können Sie jedoch eine Windows-Gruppe für die TSM-Verwaltung angeben. Weitere Informationen finden Sie unter [Konfigurieren einer benutzerdefinierten TSM-Verwaltungsgruppe](https://help.tableau.com/current/server/de-de/security_tsm_admin_group.htm).

Konfigurieren Sie mithilfe von TSM die Tableau Server-Komponenten, die auf dem Zugriff auf Ebene des Betriebssystems basieren. Dies sind beispielsweise Prozesse, Authentifizierung, Protokolldateien, Lizenzierung und Warnungen. Informationen finden Sie unter [TSM-Authentifizierung](https://help.tableau.com/current/server/de-de/tsm_overview.htm#Authenti).

Die Tableau-spezifische Administration wie das Importieren von Benutzern, das Erstellen von Sites, die Webdokumenterstellung usw. wird durch Tableau Server-Administratoren durchgeführt. Sie können diese Administratorkonten verwenden, indem Sie Benutzern nach der Installation Rollen zuweisen. Das initiale Tableau Server-Administratorkonto wird im Rahmen der Installation erstellt. Weitere Informationen finden Sie unter [Hinzufügen eines Administratorkontos](https://help.tableau.com/current/server/de-de/startup.htm).

**"Als Dienst ausführen"-Konto**

Ein "Als Dienst ausführen"-Konto, unter dem der Tableau Server-Dienst ausgeführt wird, ist nützlich, wenn Sie die NT-Authentifizierung mit Datenquellen verwenden oder planen, einen SQL Server-Identitätswechsel durchzuführen. Weitere Informationen finden Sie unter ["Ausführen als"-Dienstkonto](https://help.tableau.com/current/server/de-de/runas.htm) und [SQL Server-Identitätswechsel](https://help.tableau.com/current/server/de-de/impers.htm).

In einigen Organisationen werden die Gruppenrichtlinie oder andere Systemverwaltungslösungen verwendet, um Berechtigungen und Konten auf Anwendungsservern zu standardisieren. Wenn Ihre Organisation eine solche Lösung ausführt, müssen Sie das System so konfigurieren, dass die Ordnerberechtigungen enthalten sind, die für das Konto "Als Dienst ausführen" erforderlich sind. Siehe [Prüfen der Ordnerberechtigungen](https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm).

**Antivirensoftware**

Antivirensoftware, die von Tableau Server verwendete Verzeichnisse überprüft, kann die Installation und die laufende Verwendung von Tableau Server beeinträchtigen. In einigen Fällen kann dies zum Abbruch der Installation oder Problemen beim Starten von Tableau Server führen, oder es kann sich negativ auf die Leistung auswirken. Wenn Sie Antivirensoftware auf dem Computer ausführen möchten, auf dem Tableau Server installiert ist, befolgen Sie die Empfehlungen in der [Knowledgebase](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=de-de).

_Weiter mit dem nächsten Schritt: [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server/de-de/install_config_top.htm)._