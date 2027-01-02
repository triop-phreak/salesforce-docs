---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf6fa0eb7017844f5205c0781e41f5f89ecd2bd5a462774d978c92e660b16ed6
title: Visualisera Benfords lag
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/benford.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/benford.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1635e9e05083fb01645d9554f147c99f5a1dd8bf18e63919b579d60eaaef0e51
description: Visualize Benford's Law in Tableau using calculated fields to detect anomalies in leading digits.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Visualisera Benfords lag

Benfords lag är en matematisk lag som säger att förstasiffrorna, eller siffrorna längst till vänster i många typer av datakällor är distribuerade på ett mycket specifikt sätt. Mer specifikt förekommer siffran 1 som förstasiffra i ungefär 30 % av fallen och när siffrorna blir större förekommer de mer sällan, siffran 9 förekommer till exempel i färre än 5 % av fallen. När bedragare förfalskar data är det möjligt att de inte känner till att de måste skapa data som följer Benfords lag och i vissa fall gör det att det blir möjligt att identifiera falska data eller åtminstone ifrågasätta dess äkthet.

Den här artikeln går igenom hur du tillämpar Benfords lag på försäljningsdata med hjälp av datakällan Urval - Superstore som medföljer Tableau Desktop.

Processen kräver att du gör följande:

1. Skapa beräknade fält att använda i din vy.
2. Konfigurera vyn.

I följande avsnitt delas de här procedurerna upp i mer detaljerade anvisningar.

## Skapa beräknade fält att använda i din vy

1. På menyn Analys väljer du Skapa beräknat fält för att öppna beräkningsredigeraren. Namnge beräkningen Leftmost Integer och skriv eller klistra in följande i formelområdet:
    
    `LEFT(STR([Sales]),1)`
2. Skapa ett andra beräknat fält och kalla det Benfords Law. Skriv eller klistra in följande i formelområdet:
    
    `LOG(INT([Leftmost Integer])+1)-LOG(INT([Leftmost Integer]))`

## Konfigurera vyn

1. Från Data\-panelen drar du Leftmost Integer till Kolumner och drar därefter Orders(Count) till Rader.
2. Klicka på CNT(Orders) på Rader och välj Snabb tabellberäkning > Procent av totalvärde.
    
    Din vy visar nu distributionen av förstasiffror och storleken på staplarna (fallande från vänster till höger) tyder på att data i det här fallet följer Benfords lag. Men vi kan göra mer för att rama in data genom att lägga till referensdistributioner.
3. Från Data\-fönstret drar du Benfords lag till Detalj på kortet Markeringar. Klicka på Benfords lag på kortet Markeringar och välj Mätvärde > Minimum.
4. Växla från Data\-fönstret till Analys\-fönstret och dra Distributionsbandet in i vyn. Släpp det på Cell.
    
    ![En instrumentpanel som visar det anpassade distributionsbandfältet draget till vyn med en pil som pekar på alternativet att lägga till ett celldistributionsband.](/tableau/current/sv-se/public/desktop/sv-se/Img/benford1.png)
    
    Obs! Distributionsband stöds på webbplattformar från och med Tableau 10.2.
5. I dialogrutan Redigera referenslinje, band, eller ruta gör du följande:
    
    1. Klicka på Värde-fältet för att visa en till uppsättning alternativ:
        
        ![Dialogrutan Redigera referenslinje, band eller ruta som visar inställningar för referenslinje- och bandberäkningar, med beräkningsvärdesalternativen för procent markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/benford2.png)
    2. I området Procentandelar skriver du in `80,100,120`.
        
        Det anger att du vill ha band som sträcker sig från 80 till 100 procent och från 100 till 120 procent. Därefter anger du vilket värde procentandelarna refererar till.
    3. I fältet Procent av väljer du MIN(Benfords lag).
        
        I Värde-fältet ska det nu stå `80%,100%,120% of Average Min. Benfords Law`.
    
    De kvarvarande stegen konfigurerar referensbandens utseende:
    
    1. Ange Etikett till Ingen.
    2. Ange Linje till den tunnaste tillgängliga linjen.
    3. Välj Fyll i under.
    4. Från Fyllning, väljer du Trafikljus.
    5. Klicka på OK för att avsluta dialogrutan Redigera referenslinje, band, eller ruta.
6. Klicka på verktygsfältknappen för att visa markeringsetiketter: ![Ikonen för att lägga till etiketter på kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/marklabels.png)

Den slutförda vyn bör se ut så här:

![Ett stapeldiagram som visar frekvensen för heltal längst till vänster.](/tableau/current/sv-se/public/desktop/sv-se/Img/benford3.png)

Även om Superstore är demonstrationsdata så är de realistiska i det avseendet att de överensstämmer med Benfords lag. De blå staplarna som indikerar faktiska procentandelar av förstasiffror är i linje med 100 %-värdet (det vill säga den linje som skiljer den gröna zonen från den gula zonen i distributionsbanden) som visar förväntade Benford-värden i vyn.