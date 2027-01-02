---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f31afdee675bf9f2768f38a701eb8874c66f29e181506a3e7ac911b10b611b0
title: Serveruppgradering – minsta maskinvarurekommendationer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b2582ef0691671c8acd11ed0df5cd771ab10c08a1a729ff4c31d5e944bfe423
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – minsta maskinvarurekommendationer

För produktionsanvändning ska datorn där du uppgraderar Tableau Server uppfylla eller överskrida de minsta maskinvarurekommendationerna. Dessa rekommendationer är allmänna. Faktiska systemkrav för Tableau Server-installationer varierar beroende på flera faktorer, inklusive antal användare samt antal och storlek på extrakt. Om installationsprogrammet fastställer att din dator inte uppfyller följande rekommendationer så får du en varning men kan ändå fortsätta med installationsprocessen. De rekommenderade minimikrav som listas här är avsedda som en allmän rekommendation. Rekommendationerna för din miljö kan dock skilja sig. Mer information finns i [avsnittet maskinvarurekommendationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm#hardware-recommendations) i ämnet [Rekommenderade baslinjekonfigurationer](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installationstyp</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Ledigt diskutrymme</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Enskild nod</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-bitar (x86_64 chipset)</li><li>Måste stödja instruktionsuppsättningarna SSE4.2 och POPCNT</li><li>ARM-baserade processorer stöds inte</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 kärnor (16 vCPU:er), 2,0 GHz eller mer</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 och senare:</p><ul><li>128&nbsp;GB</li></ul><p>Version 2021.4.0 till version 2022.1.x:</p><ul><li>64 GB</li></ul><p>Version 2021.3.x och tidigare:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Om du lägger till Tableau Prep Conductor i installationen av Tableau Server rekommenderar vi att du lägger till en andra nod som bara kör Tableau Server Prep Conductor. Denna nod ska ha minst 4 kärnor (8 vCPU:er) och 16 GB RAM-minne.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Rekommenderat växlingsminne:  Kvadratroten ur systemets RAM-minne eller 8&nbsp;GB, beroende på vilket som är störst.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Driftsättning för flera noder och företagsinstallationer</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Kontakta Tableau för teknisk vägledning.</p><p>Noder måste uppfylla eller överskrida minimikraven för maskinvara, förutom:</p><ul><li><p>Dedikerade noder för bakgrundsprocesser som kör upp till två instanser av bakgrundsprocessorn, där 4&nbsp;kärnor kan accepteras.</p></li><li><p>Dedikerad nod för Tableau Prep Conductor: minst 4 kärnor (8 vCPU:er) och 16 GB RAM.</p></li><li><p>Dedikerad nod för oberoende gateway: minst 2 kärnor (4 vCPU:er), 8 GB RAM och 100&nbsp;GB ledigt diskutrymme.</p></li></ul></td></tr></tbody></table>

**Viktigt:** Kravet på diskutrymme kan inte kontrolleras förrän du initierar TSM. Om du inte har tillräckligt med utrymme får du inte veta detta förrän du har installerat Tableau Server-paketet.

50 GB tillgängligt diskutrymme, med minst 15 GB allokerat till katalogen `/opt` och resten allokerat till katalogen `/var` för datalagring.

- Ledigt diskutrymme beräknas när installationsprogrammet för Tableau Server har tagits bort. Installationsprogrammet använder cirka 1 GB utrymme. Du kan behöva tilldela ytterligare diskutrymme beroende på olika faktorer, till exempel om du ska använda extrakt.
    
    De huvudsakliga Tableau Server-delarna måste installeras i en katalog med minst 15 GB ledigt diskutrymme. Tableau Server-paketet installeras om du försöker installera Tableau Server på en dator som inte har tillräckligt med utrymme, men du kan inte fortsätta med installationen. Som standard är installationsplatsen katalogen `/opt`. Du kan ändra installationsplatsen för Tableau Server på RHEL-distributioner.
    
    Om du planerar att använda extrakt i stor utsträckning kan du behöva tilldela ytterligare diskutrymme. Du kan ange en annan katalog för lagring av data (extrakt) under installationen.
- **Utrymmeskrav för nätverksanslutna enheter för extern fillagring:** Om du planerar att konfigurera [Tableau Server med extern fillagring](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage.htm) måste du beräkna hur mycket lagringsutrymme som ska avsättas på den nätverksanslutna enheten.
    
    Beräkna lagringsutrymme: Du måste ta hänsyn till mängden lagringsutrymme som krävs för att publicera och uppdatera extrakt. Dessutom måste du ta hänsyn till storleken på lagringsplatsens säkerhetskopia, om du inte uttryckligen väljer att köra säkerhetskopieringen separat enligt beskrivningen i avsnittet [Alternativ 2: Säkerhetskopiera lagringsplatsen separat](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extrakt:
        - Tänk på antalet extrakt som kommer att publiceras till Tableau Server och storleken på varje extrakt. Testa behovet genom att publicera flera extrakt till Tableau Server och sedan kontrollera hur mycket diskutrymme som används. Du kan använda denna mängd diskutrymme för att enklare räkna ut hur många extrakt som kommer att publiceras till Tableau Server med tiden samt hur varje befintligt extrakt kommer att öka i storlek.
        - Tänk på utrymmet som krävs av temp-mappen när extrakten uppdateras. Temp-mappen, där ett extrakt lagras under uppdatering, kan kräva upp till tre gånger mer utrymme än extraktets slutliga storlek.
    - Lagringsplatsens säkerhetskopia:
        - För att få en uppskattning av datastorleken på lagringsplatsen kan du kontrollera storleken på katalogen `<data directory>/pgsql/data/base`.
        - Om du vill veta den exakta storleken på lagringsplatsens data öppnar du säkerhetskopian och använder storleken på filen `workgroup.pg_dump`.
- Antalet kärnor baseras på ”fysiska” kärnor. Fysiska kärnor kan representera verklig servermaskinvara eller kärnor på en virtuell dator (VM). Hyper-threading ignoreras vid räkning av kärnor.
- RAM-minnet som visas är det minsta som rekommenderas för en installation med en nod. Installationen kan fungera bättre med mer RAM-minne, beroende på till exempel aktivitet, antal användare och bakgrundsjobb.

En fullständig lista med rekommendationer och minimikrav finns i avsnittet [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm). Information om de maskinvaruspecifikationer som Tableau använder internt för att testa skalbarhet finns i [Maskinvarurekommendationer för produktionsinstallationer](https://help.tableau.com/current/server-linux/sv-se/server_baseline_config.htm#Hardware).

Maskinvarurekommendationer för Tableau Server i molnet finns i följande:

- [Välja typ och storlek för en AWS-instans](https://help.tableau.com/current/server-linux/sv-se/ts_aws_virtual_machine_selection.htm)
- [Välja typ och storlek av Google Compute Engine Virtual Machine](https://help.tableau.com/current/server-linux/sv-se/ts_gcp_virtual_machine_selection.htm)
- [Välja typ och storlek för en virtuell dator av typen Microsoft Azure](https://help.tableau.com/current/server-linux/sv-se/ts_azure_virtual_machine_selection.htm)

Gå vidare till [Serveruppgradering – granska vad som har ändrats](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-whats-changed.htm).