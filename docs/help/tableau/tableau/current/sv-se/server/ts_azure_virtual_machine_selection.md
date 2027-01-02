---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c12b53455f435e4c352267bb21237718c3bf6494e73eeb9b3da8eeb677b826d
title: Välja typ och storlek för en virtuell dator av typen Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef1202b393e4e83983c36e9c74ebca37bea47e1cf188d4e05ac9a0d0270d559e
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Välja typ och storlek för en virtuell dator av typen Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Microsoft Azure erbjuder många typer av VM-avbildningar i olika storlekar. Att välja rätt VM-avbildning för din arbetsprocess är en viktig faktor om du vill uppnå en framgångsrik Tableau Server-driftsättning. Du kan välja från ett brett utbud av Microsoft Azure VM-avbildningar. En fullständig lista över alla tillgängliga typer och storlekar av VM-avbildningar finns i [Serier för virtuella datorer](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/series/) på Microsoft Azures hemsida.

Det är viktigt att välja en avbildning som kan köra Tableau Server. Avbildningen av den virtuella datorn måste uppfylla [maskinvaruriktlinjerna](http://www.tableau.com/sv-se/products/techspecs#server) för Tableau Server (minst 8 kärnor och 128 GB RAM). Vi rekommenderar att du väljer en instans som stödjer Azure [Premium Storage](https://docs.microsoft.com/sv-se/azure/storage/common/storage-premium-storage).

En 64-bitars Tableau Server kräver minst en CPU med 4 kärnor (motsvarande 8 Azure vCPU:er) och 64 GB RAM. Dock rekommenderas totalt 8 processorkärnor (16 Azure vCPU:er) och 128 GB RAM för en enda virtuell Microsoft Azure-dator för produktion.

## Vanliga typer och storlekar på virtuella datorer för utvecklings-, test- och produktionsmiljöer

- D-serien – D13, D14, D16
- DS-serien – DS13, DS14

**Obs!** Vi rekommenderar att du använder virtuella datorer i DS-serien med Premium Storage, vilket är bäst för databaser och andra program som kräver hög prestanda. Oftast är instanserna D16s\_v3 eller DS13\_V2 bra val. För testning och Proof of Concept-syften kan en virtuell dator med bara fyra kärnor vara acceptabel (såsom DS13\_V2).

Använd två eller tre diskar i RAID 0-konfiguration så att du får tillräckligt med in-/utdataoperationer per sekund (IOPS) på en enskild volym för att få hög diskgenomströmning. Två stripe-diskar som en volym ger tillräckligt bra prestanda för en extra nod som inte är värd för en lagringsplats. Om du kör Tableau Server på en enskild dator, så använd tre stripe-diskar som en enskild volym (RAID 0). Då får du förbättrad diskprestanda eftersom fler diskoperationer kan göras på den datorn.

## Rekommenderade specifikationer för en enskild produktionsinstans

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponent/resurs</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 vCPU kärnor</p></td></tr><tr><td><p>Operativsystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1–2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Obs!</strong>&nbsp;Windows Server 2022 stöds <em>inte </em>i versioner före 2023.3.1. Från och med april&nbsp;2023 blockerar installationsprogram för alla versioner av Tableau Server på Windows före version 2023.3.1 installation på Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Minne</p></td><td colspan="10"><p>Mer än 128&nbsp;GB RAM (4&nbsp;GB RAM per vCPU)</p></td></tr><tr><td><p>Lagring</p></td><td colspan="10"><p>Två volymer:</p><p>30–50 GiB volym för operativsystemet</p><p>100 GiB eller större volym för Tableau Server</p></td></tr><tr><td><p>Lagringstyp</p></td><td colspan="10"><p>Premium Storage P20 (512GB)++</p><p>Mer information finns i <a href="https://docs.microsoft.com/sv-se/azure/storage/common/storage-premium-storage" target="_blank">Högpresterande Premium Storage och hanterade diskar för virtuella datorer</a> på Microsoft Azures hemsida.</p></td></tr><tr><td><p>Disksvarstid</p></td><td colspan="10"><p>Mindre än eller lika med 20&nbsp;ms såsom det mäts av <b>Genomsnittet </b>Prestandamätaren <b>Disköverföring/s</b> i Windows.</p></td></tr></tbody></table>