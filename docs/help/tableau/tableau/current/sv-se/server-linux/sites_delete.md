---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37488d3506e8992becc25e4a614300b5e2e2afafb5e2db55ff7b9346032ca3e9
title: Lägg till eller ta bort platser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8176a9bf379c5b627ccd817f73b024153b8a8361261fb3b9ee4af55685acc3ac
description: Add or delete sites on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till eller ta bort platser

Tableau Server används med en plats som har namnet Default. Serveradministratörer kan lägga till eller ta bort platser när behoven hos en organisation förändras.

## Lägga till en plats

1. Gör något av följande:
    
    - Välj **Inställningar** > **Lägg till en plats** och klickar sedan på **Lägg till en plats** om du lägger till en plats på servern för första gången.
        
        ![Alternativet Lägg till en plats, med instruktioner för att vara värd för flera platser i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_add_ss.png)
    - Om du har lagt till platser tidigare kan du klicka på **Hantera alla platser** på platsmenyn och sedan klicka på **Ny plats**.
        
        ![Ett Tableau Cloud-alternativ för att lägga till en ny plats.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_add_multi.png)
2. [Redigera platsens inställningar](https://help.tableau.com/current/server-linux/sv-se/sites_add.htm) för att anpassa den för din organisation.

## Ta bort platser

Serveradministratörer kan ta bort platser som har lagts till på Tableau Server. Att ta bort en plats tar även bort arbetsböcker och datakällor som publicerades på platsen, såväl som användare. Om en användare tillhör ytterligare platser tas de inte bort. Gå till servern Användarsida för att permanent ta bort en användare.

**Obs!** Det går inte att ta bort standardplatsen.

1. Klicka på **Hantera alla platser** på platsmenyn och klicka sedan på **Platser**.
2. Välj platsen du vill ta bort och klicka sedan på Ta bort på menyn Åtgärder.
3. Klicka på **Ta bort** i bekräftelsedialogrutan som öppnas.