---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b98d0e6d794329631c1cca90cdaa65738edb6071fc9f741534c1a8f6d38edd58
title: Serverdiskutrymme
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1b4c0b1101bf6b7b9803462931ed7c8f04019ef5e9e6d16de21aee99f2fb2b6
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Hoppa till huvudinnehåll](#main-content)

# Serverdiskutrymme

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/v0.0/server/sv-se/adminview.htm) .

Använd vyn Serverdiskutrymme för att se hur mycket diskutrymme som används på datorn eller datorerna som kör Tableau Server, där diskutrymmet endast avser den partition där Tableau Server är installerat. Du kan också använda den här vyn för att identifiera plötsliga ändringar av användningen av diskutrymmet.

I den här vyn rapporteras användningen av diskutrymme i GB som decimaltal. Om operativsystemet på dina Tableau Server-datorer rapporterar värdet binärt i GB kan mängderna variera.

För en distribuerad installation visar vyn information om varje dator i klustret.

![Ett stapeldiagram som visar den senaste diskutrymmesanvändningen och ett linjediagram som visar ledigt diskutrymme för fem distinkta servrar i gigabyte under den senaste månaden.](/tableau/next/sv-se/server/sv-se/Img/adminview_space_all_nodes.png)

Vyn Serverdiskutrymme innehåller två diagram:

- **Vad är den senaste diskutrymmesanvändningen?** – I diagrammet visas diskutrymmesanvändningen under de senaste 30 dagarna i gigabyte och i procent. Diskutrymme avser endast den partition där Tableau Server är installerat.
- **Vad är trenden för ledigt diskutrymme den senaste månaden?** – I diagrammet visas ändringar av diskutrymmesanvändningen under den senaste månaden. Lägg muspekaren på en rad för att visa en exakta mängden ledigt diskutrymme vid en tidpunkt.

När Tableau Server har ont om diskutrymme kan du ta bort filer för att frigöra utrymme.

For more information, see [Felsöka användningen av diskutrymme på Tableau Server-noder](https://help.tableau.com/v0.0/server/sv-se/trouble_disk_space.htm)

**Tips:** Du kan få en avisering från Tableau Server när ledigt diskutrymme faller under det tröskelvärde som du anger. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/v0.0/server/sv-se/email.htm).