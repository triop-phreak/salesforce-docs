---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c3a80af81ab9c9be0010774687447242e721787ac5960027f1b5b32189df8c9
title: Skapa kartor som visar kvantitativa värden i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1ed0822e9c1102ca6c2b15df06982be7c752feba47a61fb9ada402cf2635c5b
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa kartor som visar kvantitativa värden i Tableau

Du kan skapa kartor i Tableau Desktop som visar kvantitativa värden. Dessa typer av kartor kallas proportionella symbolkartor.

Proportionella symbolkartor är bra för att visa kvantitativa värden för enskilda platser. De kan visa ett eller två kvantitativa värden per plats (ett värde kodat med storlek samt, vid behov, ett annat kodat med färg). Till exempel kan du märka ut jordbävningar som registrerats globalt mellan 1981 och 2014, samt storleksanpassa dem efter storlek. Du kan också färglägga datapunkterna efter storlek för ytterligare visuell detaljrikedom.

![En karta som visar epicentrum för jordbävningar och gränser mellan tektoniska plattor.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol6.png)

Detta ämne illustrerar hur man skapar en proportionell symbolkarta med hjälp av ett exempel. Följ exemplet för att lära dig hur du ställer in datakällan och skapar vyn för en proportionell symbolkarta.

## Din datakälla

För att skapa en proportionell symbolkarta bör datakällan innehålla följande typer av information:

- Kvantitativa värden
- Latitud- och längdkoordinater eller platsnamn (om de känns igen av Tableau)

Vi rekommenderar också att dina data innehåller en stor variation av värden, annars kommer dina symboler att visas i ungefär samma storlek i vyn.

Följande tabell är en bit av datakällan för jordbävningen, som ingår i [Exempelarbetsboken Skapa proportionella symbolkartor i Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) på Tableau Public. Den innehåller kolumner för jordbävningars magnitud och magnitud till styrkan tio, samt kolumner för latitud och longitud. Den innehåller också en kolumn för datum och jordbävnings-ID för ökad tydlighet och organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datum och tid för jordbävning</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitud^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17&nbsp;488&nbsp;747,04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35,570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25&nbsp;329&nbsp;516,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9,854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6&nbsp;492&nbsp;506,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1,548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126,305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3&nbsp;405&nbsp;062,89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29,272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5&nbsp;259&nbsp;913,22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0,683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80,018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4,90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7&nbsp;979&nbsp;226,63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22,354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69,310</td></tr></tbody></table>

## Grundläggande kartbyggstenar:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Hyllan Kolumner</b>:</td><td><i>Longitud</i> (kontinuerligt mätvärde, longitud – geografisk roll tilldelad)</td></tr><tr><td><b>Hyllan Rader</b>:</td><td><i>Latitud</i> (kontinuerligt mätvärde, latitud – geografisk roll tilldelad)</td></tr><tr><td><b>Detalj</b>:</td><td>Ett eller flera dimensionsfält</td></tr><tr><td><b>Storlek</b>:</td><td>Ett mätvärdesfält (aggregerat)</td></tr><tr><td><b>Markeringstyp</b>:</td><td><i>Automatiskt</i></td></tr></tbody></table>

## Skapa kartvyn

För att följa detta exempel, ladda ner [Skapa proportionerliga symbolkartor i exempelarbetsboken för Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) från Tableau Public, och öppna den i Tableau Desktop.

1. Öppna ett nytt arbetsblad.
2. I rutan Data dubbelklickar du på **Latitud** och **Longitud**.
    
    Latitud läggs till i radhyllan och longitud läggs till i kolumnhyllan. En kartvy med en datapunkt skapas.
3. Från rutan Data drar du **ID** till Detalj på kortet Markeringar. Om en varningsdialogruta visas klickar du på Lägg till alla medlemmar.
    
    En lägre detaljnivå läggs till vyn.
    
    ![En världskarta som visar platserna för jordbävningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol1.png)
4. Från Data-fönstret drar du **Magnitud^10** till Storlek på kortet markeringar.
    
    Observera att fältet Magnitud^10 används för att koda storlek istället för fältet Magnitud. Detta beror på att Magnitud^10 innehåller ett större värdeintervall, så att skillnaderna mellan värdena kan ses visuellt.
    
    ![En punktkarta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol4.png)
    
    Du har nu en proportionell symbolkarta. De större datapunkterna representerar jordbävningar med större magnitud, och de mindre datapunkterna representerar jordbävningar med mindre magnitud.
    
    I de flesta fall är detta så långt du behöver gå för att visa kvantitativa värden för enskilda platser. Eftersom det i det här fallet finns så många datapunkter i vyn behövs emellertid fler visuella detaljer för att hjälpa dig att skilja mellan jordbävningens magnitud, samt för att hjälpa dig att upptäcka eventuella trender.
5. Från rutan Data drar du **Magnitud** till Färg på kortet Markeringar.
6. Klicka på Färg \> Redigera färger på kortet Markeringar.
7. Gör följande i dialogrutan Redigera färger:

- Klicka på listrutemenyn för färg och välj paletten Orange-blå avvikelse i listan.
- Välj Stegad färg och ange sedan 8.
    
    Detta skapar åtta färger: fyra nyanser av orange, och fyra nyanser av blått.
- Välj Omvänd.
    
    Detta vänder paletten så att orange representerar en högre magnitud än blå.
- Klicka på Avancerat, välj Centrera och ange sedan **7**.
    
    Detta ändrar färgpaletten och säkerställer att varje jordbävning över magnitud 7,0 kommer att visas orange i färg, och varje jordbävning under magnitud 7,0 kommer att visas blå i färg.
- Klicka på OK.

9. Klicka på Färg igen på kortet Markeringar och gör sedan följande:

- För **opacitet**, ange **70%**.
- Klicka på listrutemenyn **Kant** under Effekter och välj en mörkblå kantfärg.

Kartvyn uppdateras med nya färger. De mörkorange datapunkterna representerar jordbävningar med högre magnitud, medan de mörkblå datapunkterna representerar jordbävningar med lägre magnitud. Markeringarnas opacitet ligger runt 70% så att du kan se var datapunkterna överlappar varandra.

![En världskarta med markeringar som är kodade med storlek och färg för att visa jordbävningsmagnituder.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol2.png)

13. Högerklicka på **ID-fältet** på kortet Markeringar och välj Sortera.
14. Gör följande i dialogrutan Sortera:

- För Sortera efter väljer du Fältoch klickar sedan på listrutemenyn och väljer **Magnitud**.
- För Sorteringsordning, välj Fallande.
- Klicka på OK.

Detta sorterar datapunkterna i vyn så att de större magnituderna visas överst.

Din proportionella symbolkarta är nu klar.

![En världskarta med markeringar som är kodade med storlek och färg för att visa jordbävningsmagnituder.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol3.png)

## Punktplacering och attributets betydelse

Det är viktigt att notera att symboler på en karta ibland kan misstolkas som att de representerar verklig markyta. Om du till exempel har en kartvy som ritar jordkratrar över hela Nordamerika, och som storleksbestämmer varje symbol efter diameter (i kilometer) i nedslagsområdet, kan du komma att få en kartvy som ser ut så här:

![En punktkarta över USA med markeringar kodade efter storlek.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_symbol5.png)

I detta särskilda fall kan det vara mycket lätt att tolka storleken på dessa datapunkter som att de representerar kratrarnas faktiska markyta. Din publik kan komma att anta att det mesta av sydvästra Montana, en delstat i USA, förstörts av en krater, vilket inte stämmer. I verkligheten var kratern i Montana helt enkelt en av de större kratrarna i datakällan och har dimensionerats i enlighet med detta.

För att undvika feltolkningar kan det vara bra att inkludera kommentarer eller förklaringar till vad storleken faktiskt representerar. Även om det verkar uppenbart.

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm)

[Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm)