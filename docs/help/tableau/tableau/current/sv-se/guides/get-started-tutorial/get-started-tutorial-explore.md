---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7d17d20332a8e96dd243158502ea26b23121ee3c14e75250a8b302e1c68f498
title: "Steg 4: Utforska dina data geografiskt"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddd3099c597cc06c01d3b703ed7c4170172f5abec4ff4f77f3633aa8bc3606c2
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 4: Utforska dina data geografiskt

Du har byggt en fantastisk vy som gör att du kan granska försäljning och vinst per produkt under flera år. Och efter att ha tittat på produktförsäljning och lönsamhet i söder bestämmer du dig för att leta efter trender eller mönster i den regionen.

Eftersom du tittar på geografiska data (fältet Region) har du möjlighet att skapa en kartvy. Kartvyer är bra för att visa och analysera denna typ av information. Plus, de är ju så häftiga!

I det här exemplet har Tableau redan tilldelat rätt geografiska roller till fälten Land, Län/landskap, Ort och Postnummer. Det beror på att det erkände att vart och ett av dessa fält innehöll geografiska data. Du kan börja arbeta med att skapa din kartvy direkt.

Läs mer: Möt geografiska roller

Tableau känner igen en hel del vanliga geografiska data, såsom delstat och ortsnamn. När Tableau känner igen denna typ av data tilldelas fälten automatiskt lämpliga geografiska roller, så att de blir geografiska fält.

Geografiska fält har globikoner ![Globikon som identifierar geografiska datafält](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore16_24x13.png) bredvid sig i rutan **Data**. När ett fält tilldelas en geografisk roll skapar Tableau automatiskt en kartvy när du lägger till fältet i **Detalj** på kortet Markeringar. Mer om det senare.

Om Tableau inte känner igen dina data som geografiska kan du tilldela vart och ett av de relevanta fälten en geografisk roll manuellt.

Det finns flera geografiska roller att välja mellan:

- Flygplats
- Riktnummer (USA)
- CBSA/MSA (USA)
- Ort
- Kongressdistrikt (USA)
- Land/region
- Kommun
- NUTS Europa
- Län/landskap
- Postnummer

  
![En illustration av manuell tilldelning av geografiska roller till fält](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore1.png)

## Skapa en kartvy

Börja om från början med ett nytt arbetsblad.

1. Klicka på ikonen **Nytt arbetsblad** längst ner i arbetsområdet.

![Markering av ikonen Nytt arbetsblad](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_explore17.png)

Tableau behåller ditt tidigare arbetsblad och skapar ett nytt så att du kan fortsätta utforska dina data utan att förlora ditt arbete.

4. Dubbelklicka på **Län/landskap** i rutan **Data** för att lägga till den i **Detalj** på kortet Markeringar.

Nu har du en kartvy!

![en symbolkarta över Kanada och Kontinentala USA](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_explore3.png)

Läs mer: Dubbelklicka för att lägga till geografiska fält

Du kan dubbelklicka på fält för att snabbt lägga till dem i vyn. När du dubbelklickar på ett geografiskt fält läggs det automatiskt till i Detalj på kortet Markeringar och en kartvy skapas med markeringar för varje plats som anges i fältet.

Eftersom Tableau redan vet att delstatsnamn är geografiska data och eftersom delstatsdimensionen tilldelas den geografiska rollen för **Län/landskap**, skapar Tableau en kartvy automatiskt.

Det finns en markering för var och en av de 48 sammanhängande delstaterna och de kanadensiska provinserna i din datakälla. (Tyvärr ingår inte Alaska och Hawaii i din datakälla, så de kartläggs inte.)

Observera att fältet **Land** också läggs till i vyn. Detta sker eftersom de geografiska fälten i Urval - Superstore är en del av en hierarki. Högre nivåer i hierarkin kan läggas till automatiskt som en detaljnivå.

Dessutom läggs genererade latitud- och longitudfält till i kolumnerna och på radhyllorna. Du kan tänka på dessa som X- och Y-fält. De är viktiga när du vill skapa en kartvy, eftersom varje plats i dina data tilldelas ett latitudinellt och longitudinellt värde. De här fälten genereras ibland av Tableau utifrån geografiska fält i dina data. Dina data kan också innehålla egna latitud- och longitudvärden. Du hittar resurser för att lära dig mer om detta i Utbildningsbiblioteket.

Att ha en toppenfin karta fokuserad på landmassan som omfattar USA och Kanada är en sak, men kom ihåg att det du ville se var vad som hände i södern.

13. Dra **Region** till hyllan **Filter** och filtrera sedan endast **söderut**. Kartvyn zoomar in på den södra regionen, och det finns en markering för varje delstat (totalt 11).

Nu vill du se mer detaljerade data för den här regionen, så du börjar att dra andra fält till kortet Markeringar:

15. Dra mätvärdet **Försäljning** till **Färg** på kortet Markeringar.
    
    ![En karta över 11 delstater i södra USA som visas i olika nyanser av blått](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_explore2.png)

Vyn uppdateras automatiskt till en fylld karta och färgar varje delstat baserat på dess totala försäljning. Eftersom du utforskar produktförsäljning vill du att din försäljning ska visas i USD. Klicka på fältet **Summa(Försäljning)** på kortet **Markeringar** och välj **Format**. För nummer, välj **Valuta**.

Varje gång du lägger till ett kontinuerligt mätvärde som innehåller positiva siffror (som Försäljning) till Färg på kortet Markeringar, färgas din ifyllda karta blå. Negativa värden tilldelas orange färg.

Ibland kanske du inte vill att din karta ska vara blå. Kanske föredrar du grönt, eller så är dina data inte något som bör representeras med färgen blå, som skogsbränder eller trafikstockningar. Det skulle bara vara förvirrande!

Oroa dig inte, du kan ändra färgpaletten precis som du gjorde tidigare.

20. Klicka på **Färg** på kortet Markeringar och klicka sedan på **Redigera färger**.

I det här exemplet vill du se vilka delstater som gör bra ifrån sig och vilka delstater som gör dåligt ifrån sig i försäljningen.

22. Välj **Divergerande orange-blått** i listrutemenyn Palett och stäng sedan dialogrutan. Detta gör att du snabbt kan se de lågpresterande och de högpresterande delstaterna.

Vyn uppdateras till att se ut så här:

![En karta visas med delstater i divergerande färger blå-orange utifrån delstatens totala försäljning](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore5.png)

Men vänta. Det är så mycket orange! - Vad har hänt? - Jag vet inte.

Uppgifterna är korrekta, och _tekniskt sett_ kan du jämföra lågpresterande med högpresterande, men är det verkligen hela historien?

Är försäljningen i några av de orange delstaterna verkligen så dålig, eller beror det helt enkelt på att finns fler människor i Florida som kan köpa dina produkter? Kanske har du mindre eller färre butiker i delstaterna som visas i orange. Eller är det kanske så att befolkningstätheten är högre i delstaterna som visas i blått, så att det helt enkelt finns fler människor där som kan köpa dina varor?

Hur som helst så vill du helt klart inte visa denna vy för din chef eftersom du inte är säker på att datan berättar en användbar version av historien.

29. Klicka på ikonen **Ångra** ![En pilikon som pekar åt vänster.](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore22.png) i verktygsfältet för att återgå till den fina, blå vyn.

Det finns fortfarande ett färgproblem. Allt ser fint ut - det är det som är problemet!

Vid första anblicken verkar det som om Florida presterar bäst. Genom att föra muspekaren över dess markering visas totalt 89 474 USD i försäljning, jämfört med South Carolina, till exempel, som bara har 8 482 USD i försäljning. Men hur är det – har några av delstaterna i södern varit _lönsamma_?

32. Dra **Vinst** till **Färg** på kortet Markeringar för att se om du kan svara på den här frågan.

![En karta med divergerande blå-orangea färger baserat på delstatens totala vinster.](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Explore6.png)

Det var bättre! Eftersom vinsten ofta består av både positiva och negativa värden väljer Tableau automatiskt färgpaletten Divergerande blå-orange för att snabbt visa delstaterna med negativ vinst och delstaterna med positiv vinst.

Det är nu tydligt att Tennessee, North Carolina och Florida har negativ vinst, även om det verkade som att de gjorde okej ifrån sig - även bra - i försäljning. Men varför? Du kommer att svara på det i nästa steg.

Granska ditt arbete! Titta på ”Bygg en kartvy” i aktion

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

Fortsätt att[Steg 5: Gå nedåt i informationen](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-drilldown.htm).