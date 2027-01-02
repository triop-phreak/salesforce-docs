---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 252ac0cb876c606266a3f978bf8bf314d28ef37111d0a23df1f45781f025706f
title: "Steg 5: Gå nedåt i informationen"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-drilldown.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0552729fe1622cd5dfcc613a47a01c4ca517a812bbd8697cbec60ade3e192f0c
description: "Tutorial step 5: drill down into details using a Top N filter and bar chart."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 5: Gå nedåt i informationen

I det senaste steget upptäckte du att Tennessee, North Carolina och Florida går med förlust.För att ta reda på varför bestämmer du dig för att gå ännu längre nedåt och fokusera på vad som händer i de tre delstaterna.

## Fortsätt där kartvyn tog slut

Som du såg i det senaste steget är kartor utmärkta för att visualisera data brett.Ett stapeldiagram hjälper dig att komma ner på djupet.Detta gör du genom att skapa ett nytt arbetsblad.

1. Dubbelklicka på **Blad 3** och ge arbetsbladet namnet **Vinstkarta**.
2. Högerklicka på **Vinstkarta** längst ner i arbetsytan och välj **Duplicera**.Ge det nya bladet namnet **Stapeldiagram över förlust**.
3. I arbetsbladet Stapeldiagram över förlust klickar du på **Visa mig** och väljer sedan **vågräta staplar**.
    
    Med Visa mig framhävs olika diagramtyper utifrån de data du har lagt till i vyn.
    
    **Obs!** Du kan när som helst klicka på **Visa mig** igen för att minimera menyn.

![Framhävning av diagrammet med vågräta staplar i menyn Visa mig](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore8.png)

Och vips har du ett stapeldiagram igen!

![Ett diagram med vågräta staplar som visar vinsten för delstater i region Syd](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore9.png)

7. Du kan välja flera staplar till vänster genom att klicka på och dra markören över staplarna mellan **Tennesse**, **North Carolina** och **Florida**.I verktygstipset som visas väljer du **Behåll endast** för att fokusera på de tre delstaterna.
    
    ![En blå ruta som visar tre staplar som valts samtidigt,](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore_click_and_drag.png)
    
    **Obs!** Du kan även högerklicka på en av de framhävda staplarna och välja **Behåll endast**.
    
    Observera att fältet _Inkluderingar_ för Län läggs till på hyllan **Filter** för att indikera att vissa delstater filtreras bort från vyn.Ikonen med två cirklar på fältet indikerar att det här fältet är en uppsättning.Du kan redigera fältet genom att högerklicka på fältet på hyllan **Filter** och välja **Redigera filter**.

Nu kan du söka efter data för orterna i dessa delstater.

9. På hyllan **Rader** klickar du på **plustecknet** på fältet **Län** för att gå nedåt till detaljnivån Ort.

Det finns nästan för mycket information här, så du bestämmer dig för att filtrera vyn till orter med störst förlust genom att använda ett topp n-filter.

Granska ditt arbete!Se steg 1-5 genomföras

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Skapa ett topp n-filter

Du kan använda ett topp n-filter i Tableau Desktop för att begränsa antalet markeringar som visas i vyn.I det här fallet vill du använda topp n-filtret för att fokusera på de som har underpresterat.

1. Från rutan Data drar du **Ort** till hyllan **Filter**.
2. I dialogrutan Filter väljer du fliken **Topp** och gör sedan följande:

1. Klicka på **Efter fält**.
2. Klicka på listrutan **Topp** och välj **Sämsta** för att visa de som har presterat sämst.
3. Skriv **5** i textrutan för att visa de fem sämsta i datauppsättningen.

Tableau Desktop har redan valt ett fält (Vinst) och en aggregering (Summa) för topp n-filtret baserat på fälten i vyn.Dessa inställningar säkerställer att vyn endast visar de fem sämst presterande orterna baserat på total vinst.

![Fliken Topp för dialogrutan Filter \[Ort\] som är inställd på Efter fält: Sämsta 5](Img/gs_Explore12.png)

6. Klicka på **OK**.

Du är något på spåren!Men det finns sex orter i vyn, däribland Jacksonville, North Carolina, som har gått med vinst.Varför skulle en ort som har gått med vinst visas i vyn när du skapade ett filter som skulle filtrera bort lönsamma orter?

Jacksonville, North Carolina, är med på grund av att Ort är den lägsta detaljnivån som visas i vyn.För att Tableau Desktop ska kunna skilja på Jacksonville, North Carolina, och Jacksonville, Florida, måste du gå nedåt till nästa detaljnivå i platshierarkin, som i det här fallet är Postnummer.När du har lagt till postnummer kan du utesluta Jacksonville, North Carolina, utan att också utesluta Jacksonville, Florida.

1. På hyllan **Rader** klickar du på plustecknet på **Ort** för att gå nedåt till detaljnivån Postnummer.
2. Högerklicka på postnumret för Jacksonville, North Carolina, (**28540**) och välj sedan **Uteslut**.

Postnummer läggs till på hyllan **Filter** för att indikera att vissa medlemmar i fältet Postnummer har filtrerats bort från vyn.Även när du tar bort fältet Postnummer från vyn blir filtret kvar.

4. Dra bort **Postnummer** från hyllan **Rader**.

Vyn uppdateras till att se ut så här:

![Ett stapeldiagram över de fem minst lönsamma orterna i region Syd](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore14.png)

Granska ditt arbete! Se steg 1-8 genomföras

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

Nu när du har fokuserat vyn på de minst lönsamma orterna kan du göra en grundligare utvärdering och identifiera vilka produkter som säljer dåligt.

## Identifiera förlorarna

Du bestämmer dig för att dela upp vyn efter underkategori för att identifiera vilka produkter det är som drar ner lönsamheten.Du vet att fältet Underkategori innehåller information om sålda produkter per plats, så du börjar där.

1. Dra **Underkategori** till hyllan **Rader** och placera det till höger om Ort.
2. Dra **Vinst** till **Färg** på kortet Markeringar för att göra det lättare att se vilka produkter som går med förlust.
3. I rutan Data högerklickar du på **Orderdatum** och väljer **Visa filter**.
    
    Du kan nu utforska förlusterna för varje år om du vill och snabbt identifiera de produkter som går med förlust.
    
    Datorer, bord och pärmar verkar inte sälja särskilt bra.Så vad skulle hända om ni slutar att sälja de varorna i Jacksonville, Concord, Burlington, Knoxville och Memphis?

![Ett diagram med vågräta staplar som visar lönsamheten för Underkategori för de sämst presterande orterna](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore15.png)

## Verifiera resultaten

Skulle lönsamheten i Florida, North Carolina och Tennesse förbättras om ni slutar sälja pärmar, datorer och bord?Du kan ta reda på det genom att filtrera bort problemprodukterna och se vad som händer.

1. Gå tillbaka till kartvyn genom att klicka på bladfliken **Vinstkarta**.
2. I rutan Data högerklickar du på **Underkategori** och väljer **Visa filter**.
    
    Ett filterkort för alla produkter ni erbjuder visas bredvid kartvyn.Använd det här filtret senare.
3. Från rutan Data drar du **Vinst** och **Vinstförhållande** till **Etikett** på kortet Markeringar.
    
    - Du formaterar Vinstförhållande till en procentandel genom att högerklicka på **Vinstförhållande** och välja **Formatera**.Välj sedan **Procent** vid **Nummer** i avsnittet **Standard** och ange önskat antal decimaler som du vill visa på kartan.För den här kartan väljer vi noll decimaler.Stäng sedan rutan Format.
    
    Nu kan du se den exakta vinsten för varje delsatt utan att behöva hovra över dem.
4. I rutan Data högerklickar du på **Orderdatum** och väljer **Visa filter** för att ge vyn lite kontext.
    
    Ett filterkort för ÅR(Orderdatum) visas i vyn.Du kan nu visa vinst för alla år eller för en kombination av år.Detta kan vara användbart för presentationen.
5. Rensa **Pärmar**, **Datorer** och **Bord** från listan på filterkortet Underkategori i vyn.
    
    Tänk på att du genom att lägga till filter i vyn kan inkludera och exkludera värden för att framhäva vissa delar av dina data.

I takt med att du rensar medlemmar ökar vinsten för Tennesse, North Carolina och Florida, tills de slutligen når en positiv vinst.

  
![Resultatet när Pärmar, Datorer och Bord avmarkas i filtret Underkategori](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_explore-deselect.png)

Wow, du upptäckte något intressant!

Pärmar, datorer och bord bär definitivt ansvaret för förlusterna i Tennesse, North Carolina och Florida, men inte för resten av region Syd.Ser du hur vinsten faktiskt minskar för vissa av de andra delstaterna när du rensar varor från filterkortet?Om du till exempel rensar **Pärmar** från filterkortet Underkategori faller vinsten med fyra procent i Arkansas.Du kan därmed dra slutsatsen att pärmar faktiskt är lönsamma i Arkansas.

Du vill dela med dig av den här upptäckten med teamet genom att gå igenom stegen du har genomfört.

11. Välj **(Alla)** på filterkortet Underkategori för att inkludera alla produkter igen.

Läs mer: Fler frågor du bör ställa

Du kom fram till att pärmar, datorer och bord bar ansvaret för förlusterna i Tennessee, North Carolina och Florida.Och nu?

Du kan fortsätta att utforska data genom att svara på följande frågor.**Obs!** Om du använder vyn till att försöka svara på dessa frågor ska du ångra alla ändringar innan du går vidare i handledningen Kom igång.

- Hur går försäljningen av datorer i Tennesse, North Carolina och Florida?Säljer ni mycket?Hur påverkas i så fall vinsten?
- Vilka andra faktorer kan tänkas bidra till resultaten?Säljer detaljhandlare i söder produkter till rabatterat pris?
- Och hur är det med försäljningen av bord och pärmar?
- Vad händer med försäljningen i Jacksonville, Miami, Burlington, Knoxville och Memphis om du tar bort datorer, bord eller pärmar?
- Hur står det till med bokhyllor?I steg 2 såg vi att bokhyllor sålde väldigt dåligt i andra regioner.Att gå ned på djupet i de regionerna kan leda till lösningar.

Granska ditt arbete!Se hur ”Verifiera resultaten” fungerar

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

Nu vet du att datorer, bord och pärmar är problematiska produkter för företaget.Genom att fokusera på region Syd ser du att dessa produkter har olika inverkan på vinsten.Detta kan vara nyttigt att diskutera med chefen.

Härefter samlar du ihop arbetet du har gjort hittills på en instrumentpanel, så att du enkelt kan presentera resultaten.

**Mer information om arbete med kartor och geografiska roller** finns i utbildningsbiblioteket (i menyn högst upp).

Gå vidare till [Steg 6: Skapa en instrumentpanel som visar dina insikter](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-build.htm).