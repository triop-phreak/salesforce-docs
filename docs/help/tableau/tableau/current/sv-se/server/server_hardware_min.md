---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9411cd9b9dc048a809e173cb6ab690f8b8caea48d2e438448219c905fd79a9d
title: Minsta maskinvarukrav och rekommendationer för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93296fa335c8a2afda8ba16e7523d0ced413d6d9a853fcfcb25e349879405f45
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Minsta maskinvarukrav och rekommendationer för Tableau Server

Följande minsta maskinvarukrav och rekommendationer gäller för alla datorer som kör Tableau Server, inklusive fysisk maskinvara och virtuella datorer (VM):

- **Minimikrav för installation** återspeglar den minsta maskinvara som din dator måste ha för att kunna installera Tableau Server. Vi rekommenderar inte att du försöker köra Tableau Server på servrar med dessa värden, även om du bara testar. Beroende på vilka funktioner du har licensierat och använder kan du uppleva dålig prestanda och en orealistisk upplevelse. I vissa fall går det inte att starta Tableau Server utan minst 20 GB minne.
    
    För prototyp- och Proof of Concept-testning (PoC) rekommenderar vi att du använder Tableau Cloud. Det ger dig möjlighet att uppleva Tableau Server på maskinvara med lämplig storlek.
- **Minimirekommendationer för produktion** går utöver minimikraven för installation och representerar den minsta maskinvarukonfiguration som du bör använda för installation på de flesta produktionsnoder. Om din dator uppfyller de lägsta installationskraven men inte uppfyller dessa rekommendationer får du en varning av installationsprogrammet, men du kan fortsätta installationen. För vissa noder som är dedikerade till specifika uppgifter och processer som bakgrundsprocessorn eller Prep kan du eventuellt använda servrar som inte uppfyller den här minimirekommendationen.
    
    De rekommenderade minimikrav som listas här är avsedda som en allmän rekommendation. Rekommendationerna för din miljö kan dock skilja sig. Mer information finns i [avsnittet maskinvarurekommendationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm#hardware-recommendations) i ämnet [Rekommenderade baslinjekonfigurationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm).

Tableau Server bör inte heller installeras på en fysisk dator eller på en VM-instans som även kör resursintensiva program som databaser eller programservrar, eller på en VM-instans som använder delade resurser.

**Obs!** Om du installerar Tableau Server på en dator som uppfyller minimikraven men inte har minst 8 kärnor och 16 GB systemminne minskas standardantalet av alla processer som installeras till en av varje process per design. Mer information om processer finns i [Gränser för serverprocesser](https://help.tableau.com/current/server/sv-se/distrib_process.htm)

Letar du efter Tableau Server för Linux? Se [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm "Öppnar avsnittet på en ny webbläsarflik").

## Minimikrav vid installation av maskinvara

Vi rekommenderar starkt att alla Proof of Concept-tester (PoC) eller prototyptester görs med Tableau Cloud. Det garanterar att du kör på system med tillräckliga resurser.

Datorn som du installerar eller uppgraderar Tableau Server på måste uppfylla de minsta maskinvarukraven för installation. Om installationsprogrammet fastställer att din dator inte uppfyller följande krav kommer du inte att kunna installera Tableau Server. Även om du uppfyller de här kraven garanterar det inte att du får en bra upplevelse av att testa Tableau Server

Mer information om hur installationsprogrammet bedömer maskinvara finns i [Fastställa datormaskinvara](#Determin).

**Minimikrav för maskinvara**

De här minimikraven gäller installation av Tableau Server. De är ingen garanti för att testning och användning fungerar felfritt. Minimirekommendationer när det gäller produktion finns i [Minsta rekommendationer för produktionsmaskinvara](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Processor</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Ledigt diskutrymme</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64-bitar ( x64 chipset)</li><li>Måste stödja instruktionsuppsättningarna SSE4.2 och POPCNT</li><li>ARM-baserade processorer stöds inte</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 kärnor (8 vCPU:er)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Version 2022.3 och senare:</p><ul><li>64 GB – ursprunglig nod</li><li>16 GB – ytterligare noder</li></ul><p>Version 2022.1 och tidigare:</p><ul><li>16 GB – alla noder</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- Ledigt diskutrymme beräknas när installationsprogrammet för Tableau Server har tagits bort. Installationsprogrammet använder cirka 1 GB utrymme. Du kan behöva tilldela ytterligare diskutrymme beroende på olika faktorer, till exempel om du ska använda extrakt.
- Antalet kärnor baseras på ”fysiska” kärnor. Fysiska kärnor kan representera verklig servermaskinvara eller kärnor på en virtuell dator (VM). Hyper-threading ignoreras vid räkning av kärnor.

## Minsta rekommendationer för produktionsmaskinvara

Om du ska använda programmet för produktion bör de datorer som du installerar eller uppgraderar Tableau Server på i de flesta fall uppfylla eller överträffa minimirekommendationerna för maskinvara. Dessa rekommendationer är allmänna. Faktiska systemkrav för Tableau Server-installationer kan variera beroende på flera faktorer, inklusive antalet användare, antalet extrakt och deras storlek samt de funktioner som du har licensierat. Om installationsprogrammet fastställer att datorn inte uppfyller följande rekommendationer får du en varning, men du kan fortsätta med installationsprocessen. Mer information finns i [Maskinvarurekommendationer för produktionsinstallationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm#Hardware).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installationstyp</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Ledigt diskutrymme</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Enskild nod</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-bitar (x86_64 chipset)</li><li>Måste stödja instruktionsuppsättningarna SSE4.2 och POPCNT</li><li>ARM-baserade processorer stöds inte</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 kärnor (16 vCPU:er), 2,0 GHz eller mer</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 och senare:</p><ul><li>128&nbsp;GB</li></ul><p>Version 2021.4.0 till version 2022.1.x:</p><ul><li>64 GB</li></ul><p>Version 2021.3.x och tidigare:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Om du lägger till Tableau Prep Conductor i installationen av Tableau Server rekommenderar vi att du lägger till en andra nod som bara kör Tableau Server Prep Conductor. Denna nod ska ha minst 4 kärnor (8 vCPU:er) och 16 GB RAM-minne.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Rekommenderat växlingsminne: Windows standardinställning för sidfiler. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Driftsättning för flera noder och företagsinstallationer</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Kontakta Tableau för teknisk vägledning.</p><p>Noder måste uppfylla eller överskrida minimikraven för maskinvara, förutom:</p><ul><li><p>Dedikerade noder för bakgrundsprocesser som kör upp till två instanser av bakgrundsprocessorn, där 4&nbsp;kärnor kan accepteras.</p></li><li><p>Dedikerad nod för Tableau Prep Conductor: minst 4 kärnor (8 vCPU:er) och 16 GB RAM.</p></li><li><p>Dedikerad nod för oberoende gateway: minst 2 kärnor (4 vCPU:er), 8 GB RAM och 100&nbsp;GB ledigt diskutrymme.</p></li></ul></td></tr></tbody></table>

**Viktigt:** Kravet på diskutrymme kan inte kontrolleras förrän du initierar TSM.

- Ledigt diskutrymme beräknas när installationsprogrammet för Tableau Server har tagits bort. Installationsprogrammet använder cirka 1 GB utrymme. Du kan behöva tilldela ytterligare diskutrymme beroende på olika faktorer, till exempel om du ska använda extrakt.
- **Utrymmeskrav för nätverksanslutna enheter för extern fillagring:** Om du planerar att konfigurera [Tableau Server med extern fillagring](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage.htm) måste du beräkna hur mycket lagringsutrymme som ska avsättas på den nätverksanslutna enheten.
    
    Beräkna lagringsutrymme: Du måste ta hänsyn till mängden lagringsutrymme som krävs för att publicera och uppdatera extrakt. Dessutom måste du ta hänsyn till storleken på lagringsplatsens säkerhetskopia, om du inte uttryckligen väljer att köra säkerhetskopieringen separat enligt beskrivningen i avsnittet [Alternativ 2: Säkerhetskopiera lagringsplatsen separat](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extrakt:
        - Tänk på antalet extrakt som kommer att publiceras till Tableau Server och storleken på varje extrakt. Testa behovet genom att publicera flera extrakt till Tableau Server och sedan kontrollera hur mycket diskutrymme som används. Du kan använda denna mängd diskutrymme för att enklare räkna ut hur många extrakt som kommer att publiceras till Tableau Server med tiden samt hur varje befintligt extrakt kommer att öka i storlek.
        - Tänk på utrymmet som krävs av temp-mappen när extrakten uppdateras. Temp-mappen, där ett extrakt lagras under uppdatering, kan kräva upp till tre gånger mer utrymme än extraktets slutliga storlek.
    - Lagringsplatsens säkerhetskopia:
        - För att få en uppskattning av datastorleken på lagringsplatsen kan du kontrollera storleken på katalogen `<data directory>/pgsql/data/base`.
        - Om du vill veta den exakta storleken på lagringsplatsens data öppnar du säkerhetskopian och använder storleken på filen `workgroup.pg_dump`.
- Antalet kärnor baseras på ”fysiska” kärnor. Fysiska kärnor kan representera verklig servermaskinvara eller kärnor på en virtuell dator (VM). Hyper-threading ignoreras vid räkning av kärnor.
- RAM-minnet som visas är det minsta som rekommenderas för en installation med en nod. Installationen kan fungera bättre med mer RAM-minne, beroende på till exempel aktivitet, antal användare och bakgrundsjobb.

En fullständig lista med rekommendationer och minimikrav finns i avsnittet [Minsta maskinvarukrav och rekommendationer för Tableau Server](#). Information om de maskinvaruspecifikationer som Tableau använder internt för att testa skalbarhet finns i [Maskinvarurekommendationer för produktionsinstallationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm#Hardware).

Maskinvarurekommendationer för Tableau Server i molnet finns i följande:

- [Välja typ och storlek för en AWS-instans](https://help.tableau.com/current/server/sv-se/ts_aws_virtual_machine_selection.htm)
- [Välja typ och storlek av Google Compute Engine Virtual Machine](https://help.tableau.com/current/server/sv-se/ts_gcp_virtual_machine_selection.htm)
- [Välja typ och storlek för en virtuell dator av typen Microsoft Azure](https://help.tableau.com/current/server/sv-se/ts_azure_virtual_machine_selection.htm)

## Fastställa datormaskinvara

För att fastställa hur många fysiska kärnor en dator har skickar installationsprogrammet för Tableau Server en fråga till operativsystemet. Om du vill visa maskinvaruinformation som installationsprogrammet identifierat på din dator öppnar du filen `app-install.log` i följande mapp på den dator där du installerar Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

Leta efter rader i filen `app-install.log` som liknar det följande. De här raderna ger information om de fysiska kärnor som installationsprogrammet upptäckte och som det använde för att fastställa antalet kärnor som används för licensiering samt mängden systemminne som upptäcktes.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### Fastställa antalet kärnor på datorn manuellt

**Obs!** Den här proceduren ersätter en äldre process för att fastställa antalet kärnor med hjälp av WMIC, som har gjorts inaktuell av Microsoft.

Du kan använda Powershell om du manuellt vill ta reda på hur många fysiska kärnor servern har. Detta är användbart om du inte vet om datorn uppfyller minimikraven för maskinvara för att installera Tableau Server.

1. Öppna Powershell.
2. Ange följande kommando, som listar såväl de logiska processorerna som fysiska kärnorna:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![Ett kommandotolkfönster som visar enhets-ID och antal kärnor för en dators CPU.](/tableau/current/sv-se/server/sv-se/Img/server_hardware_cores-powershell.jpg)
    
    I exemplet ovan har servern totalt 18 fysiska kärnor, vilket ger 36 logiska kärnor.