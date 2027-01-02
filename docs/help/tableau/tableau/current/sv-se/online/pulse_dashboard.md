---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dd416093f99b0c5d2a28fe3b244b4446411f9c62b4d9c833fdf7bb6890b99fd
title: Arbeta med Tableau Pulse-mätvärden och instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa1c6e9d4b0966b22f05e9ff28d23c000a6b10d999b74db986a9a9a12e8a4743
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Arbeta med Tableau Pulse-mätvärden och instrumentpaneler

Hämta Tableau Pulse-mätvärden till instrumentpaneler med Pulse-instrumentpanelsobjektet och skapa rekommenderade mätvärden baserat på data som används på en instrumentpanel.

## Lägga till mätvärden på en instrumentpanel

Om du vill visa mätvärden tillsammans med annat innehåll i en instrumentpanel lägger du till objektet Pulse Metric. De mätvärden som är tillgängliga att lägga till i en instrumentpanel är de som ansluter till samma publicerade datakällor som används av arbetsboken. Mer information om instrumentpanelsobjekt finns i [Lägga till instrumentpanelsobjekt och ange alternativ](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. På en instrumentpanel drar du, från avsnittet Objekt, objektet Pulse Metric till instrumentpanelen.
2. Välj en mätvärdesdefinition för att se listan över mätvärden baserade på den definitionen. Om det inte visas några mätvärdesdefinitioner skapar du en i Tableau Pulse.
3. Välj ett mätvärde.
4. För mätvärdesvisningen väljer du om du vill visa hela kortet eller ett kompakt kort.
5. Aktivera Använd Tableau Pulse-stil om du vill utforma mätvärdet som korten på Tableau Pulse-startsidan. Tableau Pulse-stil lägger till rundade hörn och en markerad kant. Utan det här stilalternativet liknar mätvärdena på en instrumentpanel andra kantlösa instrumentpanelsobjekt.
6. Om du vill att mätvärdet ska filtreras när användare väljer instrumentpanelsfilter aktiverar du Svara på filterval. Information om vilka filter som gäller för Pulse-mätvärden finns i [Så här påverkar instrumentpanelsfilter Pulse-mätvärden](#filters).
7. Aktivera Länka till Tableau Pulse för att länka mätvärdeskortet till Tableau Pulse-sidan Utforska insikter. Den här länken öppnas på en ny flik.
8. Välj Lägg till i instrumentpanel.

När du har lagt till ett Pulse Metric-objekt kan du ändra mätvärdet eller justera inställningarna genom att välja Konfigurera från objektets snabbmeny.

![Snabbmeny för instrumentpanelsobjekt](/tableau/current/sv-se/online/sv-se/Img/pulse_dashboard_object_configure.png)

### Så här påverkar instrumentpanelsfilter Pulse-mätvärden

För att ett Pulse-mätvärde ska reagera på ett instrumentpanelsfilter måste filtret uppfylla vissa villkor.

- Filtret måste komma från den datakälla som mätvärdesdefinitionen ansluter till.
- Filtret måste vara ett justerbart mätvärdesfilter för mätvärdesdefinitionen.
- Filtret måste vara en dimension. Tids- och mätvärdesfilter från en instrumentpanel filtrerar inte Pulse-mätvärden.
- Filtret används via ett exponerat filter (läs [Visa interaktiva filter i vyn](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#ShowFilter)) eller genom att du väljer Behåll endast eller Uteslut på en markering eller rubrik (läs [Välja att behålla eller utesluta datapunkter i vyn](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#SelectData)). Filteråtgärder som skickar information mellan blad (läs [Filteråtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_filter.htm)) filtrerar inte Pulse-mätvärden.

Om det finns flera filter för samma dimension på en instrumentpanel reagerar Pulse-mätvärdena på kombinationen av filter utifrån dessa regler.

- Om båda filtren antingen innehåller värden eller utesluter värden gäller den kombinerade uppsättningen med valda värden för mätvärdet. Om filter 1 innehåller värdena A och B och filter 2 innehåller värdena B och C, så gäller filtren för A, B och C för mätvärdet.
- Om filter 1 innehåller en uppsättning med värden och filter 2 utesluter samma uppsättning med värden, så tar filtren ut varandra och inga filter används på mätvärdet.
- Om filter 1 innehåller värden och filter 2 utesluter värden, och värdena inte är desamma, så gäller de värden som inte tar ut varandra för mätvärdet. Så om filter 1 inkluderar A, B och C och filter 2 utesluter A och B, så är C det enda värde som inkluderas.
- Om alla värden för filter 1 har valts, antingen för inkludering eller uteslutning, behandlas detta på samma sätt som inget filter. Då är det bara filter 2, där ett urval har gjorts, som gäller för mätvärdet.

## Visa rekommenderade mätvärden för en instrumentpanel

För att få ett försprång när du skapar en mätvärdesdefinition kan du skapa en från listan över rekommenderade mätvärden som visas för instrumentpaneler.

1. Medan du tittar på instrumentpanelen som du vill skapa en mätvärdesdefinition från trycker du på knappen Dataguide i verktygsfältet.
2. På instrumentpanelen väljer du visualiseringen med de data du vill använda.
    
    Dataguide visar rekommenderade mätvärden för denna visualisering. Beroende på hur väl data i visualiseringen passar kraven för ett mätvärde kan det hända att du inte ser rekommenderade mätvärden. Om dataguiden inte kan rekommendera ett komplett mätvärde kan det hända att den visar rekommenderade mätvärden eller dimensioner eller den primära datakälla som du ansluter till.  
      
    ![I fönstret Dataguide visas rekommenderade mätvärden](/tableau/current/sv-se/online/sv-se/Img/pulse_data_guide_bootstrapping.png)
3. Välj en rekommendation för att konfigurera den i Tableau Pulse.
4. Rekommendationen är förifylld i definitionsredigeraren för Tableau Pulse. Mer information om att slutföra inställningen av definitionen finns i [Konfigurera kärndefinitionen](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create).