---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4934f135a119a3193e319708bc7d97a54220c771ad34e17a93c92a55d0b44b3
title: Auswählen des Typs und der Größe einer AWS-Instanz
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0c3dfe15df50d24d062f442b1b8bcd7055dd34ac234bb6dc5d8732ab81cfdda
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Auswählen des Typs und der Größe einer AWS-Instanz

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Die Auswahl der richtigen Instanz für Ihre Arbeitslast ist ein wichtiger Faktor für eine erfolgreiche Tableau Server-Bereitstellung. Sie können aus einer großen Bandbreite an Amazon EC2-Instanztypen auswählen. Eine vollständige Liste aller verfügbaren Instanztypen und -größen finden Sie unter [Amazon EC2-Instanztypen](https://aws.amazon.com/ec2/instance-types/) auf der AWS-Website.

Die 64-Bit-Version von Tableau Server erfordert als Mindestanforderung eine CPU mit 4 Cores (entspricht 8 AWS vCPUs) und 64 GB RAM. Es wird jedoch dringend empfohlen, für eine einzelne Amazon EC2-Produktionsinstanz insgesamt 8 CPU-Cores (16 AWS vCPUs) und 128 GB RAM zu verwenden.

Eine AWS vCPU ist ein einzelnes Hyperthread mit einem Intel Xeon Core mit zwei Threads für M5-, M4-, C5-, C4-, R4- und R4-Instanzen. Eine Faustregel besagt, dass eine AWS vCPU in etwa der Hälfte eines physikalischen Cores entspricht. Wenn Sie daher eine Amazon EC2-Instanzgröße auswählen, sollten Sie die Anzahl an Cores verdoppeln, die Sie gekauft haben oder mit denen Sie die Bereitstellung durchführen wollen. Beispiel: Sie haben eine 8-Core-Lizenz für Tableau Server erworben (oder müssen so viele aktive Benutzer unterstützen, sodass 8 Cores erforderlich sind). Sie wählen einen Amazon EC2-Instanztyp mit 16 vCPUs. Für weitere Informationen darüber, wie viele vCPUs einem physischen Kern entsprechen, siehe [Physical Cores by Amazon EC2 and RDS DB Instance Type](https://aws.amazon.com/ec2/physicalcores/) auf der AWS-Website.

Das Windows-Betriebssystem erkennt diese 16 vCPUs als 8 Cores, sodass es keine negativen Lizenzierungsauswirkungen gibt.

## Typische Instanztypen und -größen für Entwicklungs-, Test- und Produktionsumgebungen

- C5.4xlarge (nur für Entwicklungsumgebungen geeignet)
- m5.4xlarge (nur für Entwicklungs- oder Testumgebungen geeignet)
- r5.4xlarge (geeignet für Entwicklungs-, Test- oder Produktionsumgebungen)

**Hinweis:** Das Installieren von Tableau Server auf Amazon EC2 T2-Instanzen wird nicht unterstützt.

Einen Leistungsvergleich verschiedener Amazon EC2-Instanztypen, die mit Tableau Server getestet wurden, finden Sie unter [Tableau mit der Geschwindigkeit von EC2](https://www.tableau.com/de-de/learn/whitepapers/tableau-speed-of-aws-ec2).

### Empfohlene Spezifikationen für eine einzelne Produktionsinstanz

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponente/Ressource</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Betriebssystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 – 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019&nbsp;(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Hinweis:</strong>&nbsp;Windows Server 2022 wird <em>nicht </em>in Versionen vor 2023.3.1 unterstützt. Seit April 2023 blockieren Installationsprogramme für alle Versionen vor 2023.3.1 von Tableau Server unter Windows die Installation unter Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Arbeitsspeicher</p></td><td colspan="10"><p>Mindestens 128 GB RAM (4 GB RAM pro vCPU)</p></td></tr><tr><td><p>Speicher</p></td><td colspan="10"><p>Zwei Volumes:</p><p>Volume 30–50 GiB für das Betriebssystem</p><p>Volume 100 GiB oder größer für Tableau Server</p></td></tr><tr><td><p>Speichertyp</p></td><td colspan="10"><p>EBS empfohlen (SSD (gp2) oder Provisioned IOPS)</p></td></tr><tr><td><p>Festplattenlatenz</p></td><td colspan="10"><p>Weniger als oder gleich 20&nbsp;ms, gemessen vom Windows-Leistungsindikator <b>Durchschn. Datenträger übertragen/s Leistungszähler in Windows.</b></p></td></tr></tbody></table>