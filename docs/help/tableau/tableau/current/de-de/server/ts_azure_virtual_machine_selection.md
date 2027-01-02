---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23d9f6a1e15bbfbcb9f07c3975ba699aa1193cac7c8ce94088e22967f70522b0
title: Auswählen des Typs und der Größe eines virtuellen Computers für Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcd82cc0181d7771263508ef53f4a9ea32b1fc4448cda83429165c57ca0cdfc1
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Auswählen des Typs und der Größe eines virtuellen Computers für Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Microsoft Azure bietet zahlreiche Typen und Größen für VM-Images. Die Auswahl des richtigen VM-Images für Ihre Arbeitslast ist ein wichtiger Faktor für eine erfolgreiche Tableau Server-Bereitstellung. Sie können aus einer großen Bandbreite an VM-Images für Microsoft Azure auswählen. Eine vollständige Liste aller verfügbaren VM-Image-Typen und -Größen finden Sie unter [Serien virtueller Computer](https://azure.microsoft.com/de-de/pricing/details/virtual-machines/series/) auf der Microsoft Azure-Website.

Es ist wichtig, dass Sie ein Image auswählen, mit dem Tableau Server ausgeführt werden kann. Das VM-Image muss die [Hardware-Richtlinien](http://www.tableau.com/de-de/products/techspecs#server) für Tableau Server erfüllen (mindestens 8 Kerne und 128 GB RAM). Es wird empfohlen, eine Instanz auszuwählen, die den Azure-[Premium-Speicher](https://docs.microsoft.com/de-de/azure/storage/common/storage-premium-storage) unterstützt.

Für die 64-Bit-Version von Tableau Server ist mindestens eine CPU mit 4 Kernen (entspricht 8 Azure vCPUs) und 64 GB RAM erforderlich. Es wird jedoch dringend empfohlen, für eine einzelne Microsoft Azure-Produktions-VM insgesamt 8 CPU-Kerne (16 Azure vCPUs) und 128 GB RAM zu verwenden.

## Typische VM-Typen und -Größen für Entwicklungs-, Test- und Produktionsumgebungen

- D-Serie – D13, D14, D16
- DS-Serie – DS13, DS14

**Hinweis:** Es wird empfohlen, VMs der DS-Serie mit Premium-Speicher zu verwenden. Diese eignen sich am besten für Datenbankanwendungen und andere Hochleistungsanwendungen. Normalerweise sind die D16s\_v3- oder DS13\_V2-Instanzen eine gute Wahl. Zu Testzwecken und für Machbarkeitsnachweise können auch virtuelle Computer mit nur vier Kernen akzeptabel sein (z. B. der DS13\_V2).

Verwenden Sie zwei oder drei Datenträger mit RAID 0-Konfiguration, um ausreichend Eingabe-/Ausgabeprozesse pro Sekunde (IOPS) auf einem einzelnen Volume zu erreichen und einen hohen Datenträgerdurchsatz zu erzielen. Zwei Datenträger in Form eines Stripesets für ein einzelnes Volume bieten genügend Leistung für einen zusätzlichen Knoten, auf dem kein Repository gehostet wird. Wenn Sie Tableau Server auf einem einzelnen Computer ausführen, verwenden Sie drei Laufwerke als Stripeset für ein einzelnes Volume (RAID 0), um eine verbesserte Datenträgerleistung zu erzielen, da auf diesem Computer mehr Datenträgervorgänge ausgeführt werden.

## Empfohlene Spezifikationen für eine einzelne Produktionsinstanz

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponente/Ressource</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16&nbsp;vCPU-Kerne</p></td></tr><tr><td><p>Betriebssystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 – 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server&nbsp;2019&nbsp;(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Hinweis:</strong>&nbsp;Windows Server 2022 wird <em>nicht </em>in Versionen vor 2023.3.1 unterstützt. Seit April 2023 blockieren Installationsprogramme für alle Versionen vor 2023.3.1 von Tableau Server unter Windows die Installation unter Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Arbeitsspeicher</p></td><td colspan="10"><p>Mindestens 128 GB RAM (4 GB RAM pro vCPU)</p></td></tr><tr><td><p>Speicher</p></td><td colspan="10"><p>Zwei Volumes:</p><p>Volume 30–50 GiB für das Betriebssystem</p><p>Volume 100 GiB oder größer für Tableau Server</p></td></tr><tr><td><p>Speichertyp</p></td><td colspan="10"><p>Premium-Speicher P20 (512&nbsp;GB)++</p><p>Weitere Informationen finden Sie unter <a href="https://docs.microsoft.com/de-de/azure/storage/common/storage-premium-storage" target="_blank">Premium-Speicher und verwaltete Datenträger mit hoher Leistung für virtuelle Computer</a> auf der Microsoft Azure-Website.</p></td></tr><tr><td><p>Festplattenlatenz</p></td><td colspan="10"><p>Weniger als oder gleich 20&nbsp;ms, gemessen vom Windows-Leistungsindikator <b>Durchschn. Datenträger übertragen/s Leistungszähler in Windows.</b></p></td></tr></tbody></table>