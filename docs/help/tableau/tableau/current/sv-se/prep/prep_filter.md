---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7dce5a4c75ba16f7ad0fe6a0f98f3e8b1a989330e2b3ff9704e09cb9cb8c207
title: Filtrera data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45a5539770c2ae005154d176f36a83f6f2079a86ec9836ce9c80e90e8a485bd8
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Filtrera data

**Obs!** Från och med version 2020.4.1 kan du nu skapa och redigera flöden i Tableau Server och Tableau Cloud. Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Tableau Prep har flera alternativ som du kan använda för att filtrera data. Du kan till exempel använda Behåll endast eller Uteslut för att med bara ett klick filtera på ett specifikt värde i ett fält på ett profilkort, i ett datarutnät eller på ett resultatkort, eller välja bland en rad olika filteralternativ om du behöver mer avancerad filtrering. Du kan också behålla eller ta bort hela fält.

Du kan filtrera data i vilket steg du vill i flödet. Om du bara vill ändra ett specifikt värde kan du välja Redigera värde och redigera värdet direkt eller ersätta det med null. Mer information om hur du redigerar fältvärden finns i [Redigera fältvärden](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#editvalues).

![Högerklicksmeny för ett fältvärde med menyalternativet Uteslut markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_values.png)

## Behålla eller ta bort fält

När du arbetar med data i flödet kan det hända att du vill ta bort vissa fält. Markera ett eller flera fält i rutan Profil eller i datarutnätet i valfritt rensnings- eller åtgärdssteg. Högerklicka eller Ctrl-klicka (MacOS) och välj Ta bort om du vill ta bort de markerade fälten eller välj Behåll endast (Tableau Prep Builder version 2019.2.2 och senare och på webben) om du bara vill behålla de markerade fälten och ta bort de omarkerade fälten.

![En datatabell med alternativ för att sortera efter orderdatum, region och sändningsdatum.](/tableau/current/sv-se/prep/sv-se/Img/prep_keep_only_fields.png)

## Dölja fält

_Stöds i Tableau Prep Builder version 2021.1.4 och senare och i Tableau Server eller Tableau Cloud från och med version 2021.1._

Om du har fält i flödet som inte behöver rensas, men som du ändå vill ta med i flödet, så kan du dölja fälten i stället för att ta bort dem. Data för dessa fält kommer inte att läsas in förrän du väljer att visa fälten eller förrän du kör flödet för att generera utdata.

När du döljer fält läggs ett nytt profilkort med namnet Dolda fält automatiskt till i rutan Profil, så att du enkelt kan ta fram dolda fält i listan när du behöver dem.

Du kan använda dolda fält med de flesta funktioner, men med kopplingar, aggregeringar och pivottabeller måste fälten vara synliga för att kunna användas i någon av dessa stegtyper. Om du döljer fältet när det har använts med någon av dessa funktioner, visas fältet som dolt och åtgärden påverkas inte.

Alla dolda fält visas med en ögonikon (![En ikon som föreställer ett öga med en diagonal linje genom det.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_icon.png)).

![En datatabell med en markör som hovrar över ett dolt fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_output.png)

### Dölja och ta fram fält

Du kan bara dölja eller ta fram fält från ett inmatningssteg eller rensningssteg. I rensningssteget kan du dölja eller ta fram fält från rutan Profil, datumrutnätet och listvyn.

**Från inmatningssteget**

1. Anslut till dina data.
2. I inmatningssteget väljer du det fält som du vill dölja eller ta fram.
3. Dölj eller ta fram fältet genom att klicka på ögonikonen (![En ikon som föreställer ett öga med en diagonal linje genom det.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_icon.png)).
    
    Fält med flera val i inmatningssteget stöds från och med version 2023.1.
    
    ![En datatabell och en markör som hovrar över en ikon för att dölja ett fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_input.png)

**Från rutan Profil**

1. Välj de fält som du vill dölja.
2. Högerklicka eller Ctrl-klicka (MacOS) på menyn Fler alternativ (![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png)) eller på verktygsfältsmenyn och välj Dölja fält.
    
    ![En markerad datatabellkolumn och ”Dölj fält” valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields.png)
3. Ett nytt profilkort med dina dolda fält visas.
    
    ![Ett profilkort i ett Tableau Prep-flöde som visar dolda fält, vilket anges med en ögonikon med ett streck igenom.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_card.png)
4. Om du vill ta fram fält väljer du ett eller flera fält på profilkortet Dolda fält och klickar på ögonikonen (![En ikon som föreställer ett öga med en diagonal linje genom det.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_icon.png)), högerklickar eller Ctrl-klickar (MacOS) och väljer sedan Ta fram fält på menyn.

**Från listvyn**

1. Byt till listvyn genom att klicka på ikonen för listvyn (![Ikonen för listvy för att ändra rutan Profil från kort till en lista med fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_list_view_icon.png)) i verktygsfältet i ett inmatningssteg.
2. Välj ett eller flera fält som du vill dölja eller ta fram.
3. Dölj eller ta fram fälten genom att klicka på ögonikonen (![En ikon som föreställer ett öga med en diagonal linje genom det.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_icon.png)).
    
    ![En datatabell med en markör som hovrar över ikonen för att ta fram fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_fields_list.png)

## Tillgängliga filter för olika datatyper

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Datatyp</span></td><td><span class="uicontrol">Tillgängliga filter</span></td></tr><tr><td>Sträng</td><td>Beräkning, Jokermatchning, Null-värden, Markerade värden</td></tr><tr><td>Nummer</td><td>Beräkning, Värdeintervall, Null-värden, Markerade värden</td></tr><tr><td>Datum och Datum och tid</td><td>Beräkning, Datumintervall, Relativt datum, Null-värden, Markerade värden</td></tr></tbody></table>

## Var hittar jag filteralternativen?

Om du vill se vilka filteralternativ som är tillgängliga för dina fält klickar du på menyn Fler alternativ (![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png)) i datarutnätet eller i resultatrutan. För att se menyn i datarutnätet måste du först klicka på knappen Dölj profilruta (![En ikon med två mindre rektanglar ovanför en större rektangel.](/tableau/current/sv-se/prep/sv-se/Img/prep_hide_show_profileicon.png)) och sedan på Fler alternativ (![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png)).

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_filter_context2.png" alt="Undermenyn Filter på menyn Fler alternativ för ett datumfält."></td><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_filterdatagrid2.png" alt="Undermenyn Filter på menyn Fler alternativ för ett textfält."></td></tr></tbody></table>

## Beräkningsfilter

När du väljer Beräkning öppnas dialogrutan Lägg till filter. Mata in beräkningen, kontrollera att den är giltig och klicka på Spara. Från och med version 2021.4.1 kan beräkningsfilter även innehålla parametrar. Mer information finns i [Tillämpa användarparametrar på filterberäkningar](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm#filter_parameters).

**Obs!** I inmatningssteget är det här den enda typen av filter som är tillgängligt. Alla andra filtertyper är tillgängliga på profilkorten, i datarutnätet eller i resultatrutan.

![Beräkningsredigeraren som visar hur du lägger till ett filter med ett beräknat fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_calc.png)

## Filtret Markerade värden

I Tableau Prep Builder version 2019.2.3 och senare och på webben kan du använda filtret Markerade värden för att välja de värden som du vill behålla eller utelämna för ett fält, även värden som inte ingår i urvalet. I den högra rutan klickar du på fliken Behåll endast eller Uteslut och väljer åtgärd. Ange sedan sökorden för att söka efter värden eller klicka på Lägg till ett värde (![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png)) om du vill lägga till värden som finns i datauppsättningen men som inte ingår i det aktuella urvalet. Tillämpa filtret genom att klicka på Klart.

**Obs!** De här filteralternativen är inte tillgängliga för stegtyperna Aggregering eller Pivottabell.

![Valda värden för ett filter.](/tableau/current/sv-se/prep/sv-se/Img/prep_select_filter2.png)

## Filtret Värdeintervall

Filtrera fram värden som finns i ett specifikt intervall. När du väljer Värdeintervall kan du ange ett intervall eller det minsta och största värdet.

![Dialogrutan Filter: Datumintervall som visar fliken Intervall.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_range.png)

## Filtret Datumintervall

Filtrera fram värden som finns i ett specifikt datumintervall. När du väljer Datumintervall kan du ange ett datumintervall eller ange ett minsta eller största datum.

![Dialogrutan Filter: Datumintervall som visar fliken Minimum.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_date_range.png)

## Filtret Relativt datum

Med filtret Relativa datum kan du ange exakt vilka år, kvartal, månader, veckor eller dagar som du vill visa data för. Du kan också konfigurera ett ankare som är relativt till ett specifikt datum, och du kan även använda null-värden.

**Obs!** ”Sista” datumperioder inkluderar hela den aktuella tidsenheten. Detta gäller även om vissa datum inte har inträffat ännu. Om du till exempel väljer den senaste månaden och det aktuella datumet är 7 januari visar Tableau datumen för 1 till 31 januari.

![Dialogrutan Filter: Relativa datum.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_date.png)

## Filtret Jokermatchning

Om du väljer Jokermatchning kan du filtrera fältvärdena så att värden som matchar ett visst mönster behålls eller utesluts. Välj fliken Behåll endast eller Uteslut i filterredigeraren. Ange ett värde som du vill matcha och ange sedan villkoret Matching Options (Matchningsalternativ) så att de värden du letar efter returneras.

Det filtrerade resultatet visas i den vänstra rutan i filterredigeraren så att du kan granska och experimentera med resultatet. När du har det resultat som du behöver tillämpar du ändringen genom att klicka på Klart.

![Ett filter som tillåter användare att inkludera eller utesluta produkter som matchar en textsträng med jokertecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_wcmatch.png)

## Filtret Null-värden

Om du väljer Null-värden kan du filtrera värdena i det valda fältet så att endast null-värden visas eller så att alla null-värden utesluts.

![Dialogrutan Filter: Null-värden.](/tableau/current/sv-se/prep/sv-se/Img/prep_filter_null.png)