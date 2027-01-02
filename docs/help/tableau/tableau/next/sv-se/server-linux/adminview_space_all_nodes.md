---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a76fdf183b99a0094e3fb7a34b5e9f9025b8bacc5b7053229d32b06d915d482
title: Serverdiskutrymme
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ed5919a471fa0194914039c59409f8321a2f3e197bf36558599101f5883ef95
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Hoppa till huvudinnehåll](#main-content)

# Serverdiskutrymme

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/v0.0/server-linux/sv-se/adminview.htm) .

Använd vyn Serverdiskutrymme för att se hur mycket diskutrymme som används på datorn eller datorerna som kör Tableau Server, där diskutrymmet endast avser den partition där Tableau Server är installerat. Du kan också använda den här vyn för att identifiera plötsliga ändringar av användningen av diskutrymmet.

I den här vyn rapporteras användningen av diskutrymme i GB som decimaltal. Om operativsystemet på dina Tableau Server-datorer rapporterar värdet binärt i GB kan mängderna variera.

För en distribuerad installation visar vyn information om varje dator i klustret.

![Ett stapeldiagram som visar den senaste diskutrymmesanvändningen och ett linjediagram som visar ledigt diskutrymme för fem distinkta servrar i gigabyte under den senaste månaden.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_space_all_nodes.png)

Vyn Serverdiskutrymme innehåller två diagram:

- **Vad är den senaste diskutrymmesanvändningen?** – I diagrammet visas diskutrymmesanvändningen under de senaste 30 dagarna i gigabyte och i procent. Diskutrymme avser endast den partition där Tableau Server är installerat.
- **Vad är trenden för ledigt diskutrymme den senaste månaden?** – I diagrammet visas ändringar av diskutrymmesanvändningen under den senaste månaden. Lägg muspekaren på en rad för att visa en exakta mängden ledigt diskutrymme vid en tidpunkt.

När Tableau Server har ont om diskutrymme kan du ta bort filer för att frigöra utrymme.

**Tips:** Du kan få en avisering från Tableau Server när ledigt diskutrymme faller under det tröskelvärde som du anger. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/v0.0/server-linux/sv-se/email.htm).