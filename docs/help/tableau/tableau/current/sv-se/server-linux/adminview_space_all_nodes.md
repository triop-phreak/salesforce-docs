---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64ae572f3a979251f750d88bad7d0fc3f0077fbd8bb23eadd21b34cfb200a6b3
title: Serverdiskutrymme
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e25610890c4f9be6fc7231385223d14fe529c3a8d2aad221f836e305014aff54
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Hoppa till huvudinnehåll](#main-content)

# Serverdiskutrymme

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) .

Använd vyn Serverdiskutrymme för att se hur mycket diskutrymme som används på datorn eller datorerna som kör Tableau Server, där diskutrymmet endast avser den partition där Tableau Server är installerat. Du kan också använda den här vyn för att identifiera plötsliga ändringar av användningen av diskutrymmet.

I den här vyn rapporteras användningen av diskutrymme i GB som decimaltal. Om operativsystemet på dina Tableau Server-datorer rapporterar värdet binärt i GB kan mängderna variera.

För en distribuerad installation visar vyn information om varje dator i klustret.

![Ett stapeldiagram som visar den senaste diskutrymmesanvändningen och ett linjediagram som visar ledigt diskutrymme för fem distinkta servrar i gigabyte under den senaste månaden.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_space_all_nodes.png)

Vyn Serverdiskutrymme innehåller två diagram:

- **Vad är den senaste diskutrymmesanvändningen?** – I diagrammet visas diskutrymmesanvändningen under de senaste 30 dagarna i gigabyte och i procent. Diskutrymme avser endast den partition där Tableau Server är installerat.
- **Vad är trenden för ledigt diskutrymme den senaste månaden?** – I diagrammet visas ändringar av diskutrymmesanvändningen under den senaste månaden. Lägg muspekaren på en rad för att visa en exakta mängden ledigt diskutrymme vid en tidpunkt.

När Tableau Server har ont om diskutrymme kan du ta bort filer för att frigöra utrymme.

**Tips:** Du kan få en avisering från Tableau Server när ledigt diskutrymme faller under det tröskelvärde som du anger. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server-linux/sv-se/email.htm).