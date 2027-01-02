---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a65978429aee979914afdb1b9182113ccc41e5f3e516a460d2620418fbb8fa0
title: Auswählen des Typs und der Größe eines virtuellen Computers für die Google Compute Engine
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db71dde76bd971445cb11abd96dafe6262f5d947383a45f72de16b79a71d8234
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Auswählen des Typs und der Größe eines virtuellen Computers für die Google Compute Engine

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Die Google Cloud-Plattform bietet zahlreiche Typen und Größen virtueller Computer (VMs) für die Google Compute Engine (GCE). Die Auswahl des richtigen virtuellen Computers für Ihre Arbeitslast ist ein wichtiger Faktor für eine erfolgreiche Tableau Server-Bereitstellung. Sie können aus einer großen Bandbreite an virtuellen Computern auswählen. Eine vollständige Liste aller verfügbaren Typen und Größen virtueller Computer finden Sie unter [Computertypen](https://cloud.google.com/compute/docs/machine-types) auf der Google-Website.

Es ist wichtig, dass Sie einen virtuellen Computer auswählen, mit dem Tableau Server ausgeführt werden kann. Der virtuelle Computer muss die Hardware-Richtlinien für Tableau Server erfüllen (mindestens 8 Kerne und 128 GB RAM).

Die 64-Bit-Version von Tableau Server erfordert als Mindestanforderung eine CPU mit 4 Kernen (entspricht 8 Google Compute Engine vCPUs) und 64 GB RAM. Es wird jedoch dringend empfohlen, für einen einzelnen virtuellen Produktionscomputer für die Google Compute Engine insgesamt 8 CPU-Kerne (16 Google Compute Engine vCPUs) und 128 GB RAM zu verwenden.

Das Windows-Betriebssystem erkennt diese 16 vCPUs als 8 Cores, sodass es keine negativen Lizenzierungsauswirkungen gibt.

## Typische VM-Typen und -Größen für Entwicklungs-, Test- und Produktionsumgebungen

- n2-standard-16

## Empfohlene Spezifikationen für eine einzelne Produktionsinstanz

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponente/Ressource</th><th colspan="10">Google Cloud-Plattform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Betriebssystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 – 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019&nbsp;(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Hinweis:</strong>&nbsp;Windows Server 2022 wird <em>nicht </em>in Versionen vor 2023.3.1 unterstützt. Seit April 2023 blockieren Installationsprogramme für alle Versionen vor 2023.3.1 von Tableau Server unter Windows die Installation unter Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Arbeitsspeicher</p></td><td colspan="10"><p>Mindestens 128 GB RAM (4 GB RAM pro vCPU)</p></td></tr><tr><td><p>Speicher</p></td><td colspan="10"><p>Zwei Volumes:</p><p>Volume 30–50 GiB für das Betriebssystem</p><p>Volume 100 GiB oder größer für Tableau Server</p></td></tr><tr><td><p>Speichertyp</p></td><td colspan="10"><p>Permanenter SSD-Datenträger, 200&nbsp;GB++</p><p>Weitere Informationen zu permanenten SSD-Datenträgern finden Sie unter <a href="https://cloud.google.com/compute/docs/disks/">Speicheroptionen</a> auf der Website der Google Cloud-Plattform.</p></td></tr><tr><td><p>Festplattenlatenz</p></td><td colspan="10"><p>Weniger als oder gleich 20&nbsp;ms, gemessen vom Windows-Leistungsindikator <b>Durchschn. Datenträger übertragen/s</b> Leistungszähler in Windows.</p></td></tr></tbody></table>