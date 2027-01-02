---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 642496374fa0ce9e77634c4a19933228693086737cd07a1e602b5e9fb5909776
title: Auswählen des Typs und der Größe einer Alibaba ECS-Instanz
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1ec24f5b5741ca0fbb3164c3c4ef42fbc49cfec4e3808e76e898d42b4a0a9b2
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Auswählen des Typs und der Größe einer Alibaba ECS-Instanz

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Die Alibaba Cloud bietet viele Arten von Instanzen in verschiedenen Größen. Die Auswahl der richtigen Instanz für Ihre Arbeitslast ist ein wichtiger Faktor für eine erfolgreiche Tableau Server-Bereitstellung. Sie können aus einer großen Auswahl an Instanzen wählen. Eine vollständige Liste aller verfügbaren Instanztypen und -größen finden Sie unter [Instanztypen-Familien](https://www.alibabacloud.com/help/doc-detail/25378.htm) auf der Alibaba-Website.

Es ist wichtig, eine Instanz zu wählen, die Tableau Server ausführen kann. Die Instanz muss den Tableau Server Hardware-Richtlinien (mind. 8 Core und 128 GB RAM) entsprechen.

Die 64-Bit-Version von Tableau Server erfordert als Mindestanforderung einen Prozessor mit 4 Kernen (das entspricht 8 vCPUs auf einer Alibaba Cloud Elastic Compute Service (ECS)-Instanz) und 64 GB RAM. Es wird jedoch dringend empfohlen, für eine einzelne ECS-Produktionsinstanz insgesamt 8 Prozessor-Kerne (16 vCPUs auf einer ECS-Instanz) und 128 GB RAM zu verwenden.

Das Windows-Betriebssystem erkennt diese 16 vCPUs als 8 Kerne, sodass es keine negativen Lizenzierungsauswirkungen gibt.

## Typische Instanztypen und -größen für Entwicklungs-, Test- und Produktionsumgebungen

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**Anmerkung:** Einige Instanztypen sind möglicherweise nicht in allen Regionen verfügbar.

## Empfohlene Spezifikationen für eine einzelne Produktionsinstanz

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponente/Ressource</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Betriebssystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 – 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019&nbsp;(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Hinweis:</strong>&nbsp;Windows Server 2022 wird <em>nicht </em>in Versionen vor 2023.3.1 unterstützt. Seit April 2023 blockieren Installationsprogramme für alle Versionen vor 2023.3.1 von Tableau Server unter Windows die Installation unter Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Arbeitsspeicher</p></td><td colspan="10"><p>Mindestens 128 GB RAM (4 GB RAM pro vCPU)</p></td></tr><tr><td><p>Speicher</p></td><td colspan="10"><p>Zwei Volumes:</p><p>Volume 30–50 GiB für das Betriebssystem</p><p>Volume 100 GiB oder größer für Tableau Server</p></td></tr><tr><td><p>Speichertyp</p></td><td colspan="10"><p>SSD Cloud Disk</p><p>Für weitere Informationen zu SSD Cloud Disks, siehe <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">Cloud Disks und geteilte Blockspeicherlösungen</a> auf der Alibaba-Website.</p></td></tr><tr><td><p>Festplattenlatenz</p></td><td colspan="10"><p>Weniger als oder gleich 20&nbsp;ms, gemessen vom Windows-Leistungsindikator<b> Durchschn.  Datenträger übertragen/s</b> Leistungszähler in Windows.</p><p>Für weitere Informationen über die Festplattenlatenz in der Alibaba Cloud und ihre Beziehung zu IOPS, siehe <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">Speicherparameter und Leistungstest</a> auf der Alibaba-Website.</p></td></tr></tbody></table>