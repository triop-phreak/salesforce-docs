---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fe61f38ec74731fd27e041642ee4a7f8062ab941a411fec17f7e8ea9870c3ae
title: Skapa anpassade färgpaletter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5a31e06886ba6f9b1d0ef99656813071d55b303d89a05049b00e34f403c796e
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa anpassade färgpaletter

Tableau Desktop installeras med många färdiga färgpaletter som är praktiska för att visualisera data.Du har även möjlighet att skapa och använda egna anpassade färgpaletter, vilket innebär att du kan anpassa färgerna efter din varumärkesprofil.

I Tableau version 2025.3 eller senare kan du skapa en anpassad färgpalett direkt i ditt arbetsflöde i Tableau Desktop.I tidigare versioner av Tableau Desktop kunde du skapa en anpassad färgpalett genom att ändra filen preferences.tps som installerades tillsammans med din version av Tableau.

I Tableau version 2026.1 och senare kan användare på Tableau Agent-aktiverade platser generera anpassade färgpaletter med beskrivningar på naturligt språk.Du kan till exempel be Tableau Agent att skapa en palett utifrån ett visst tema, till exempel ”soluppgång”.

Tableau har tre olika typer av färgpaletter:

Kategoriska: Används för diskreta fält utan inneboende ordning (till exempel produktnamn och kategorier), och tilldelar varje objekt en unik färg.

Divergerande: Används för kontinuerliga fält. Visar kvantitativa data med positiva eller negativa värden eller avvikelser från en baslinje med två kontrasterande färger som utgår från en neutral mittpunkt (till exempel vit eller ljusgrå).Färgens intensitet anger värdets storlek.

Sekventiella: Används för kontinuerliga fält. Visar ett intervall av kvantitativa data med en enda färg med varierande intensitet. och är idealiska för data med en naturlig progression (till exempel låg till hög, där alla värden är positiva eller negativa).

## Skapa en anpassad färgpalett direkt i en Tableau-arbetsbok (Tableau version 2025.3 och senare)

Du kan skapa anpassade färgpaletter på olika sätt i Tableau Desktop.De vanligaste metoderna är via färgkodningsrutan på kortet Markeringar eller via menyn Formatera arbetsbok, som du kommer åt via verktygsfältet.

### Kom åt anpassade färgpaletter via färgkodningsrutan på kortet Markeringar

Öppna ett Tableau-arbetsblad och dra och släpp du ett fält till rutan Färg på kortet Markeringar.

Välj Färg på kortet Markeringar.

Välj Redigera färger ...  
![Alternativet Redigera färger på kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_EditColors.png)  

Utöka listrutan för färgpalett i dialogrutan Redigera färger, bläddra till botten och välj Skapa anpassad palett.

#### Generera en anpassad färgpalett med Tableau Agent (Tableau version 2026.1 och senare)

Om Tableau Agent har aktiverats för platsen kan du generera anpassade färgpaletter med hjälp av prompter på naturligt språk.

Mer information om hur du ansluter en plats till Tableau Agent finns i [Skapa vyer och utforska data med Tableau Agent](https://help.tableau.com/current/pro/desktop/sv-se/desktop_einstein.htm#get-started-with-tableau-agent).

1. Följ de här stegen för att skapa en anpassad färgpalett.

1. Välj Generera automatiskt i dialogrutan Skapa anpassad palett.
2. Beskriv den palett du vill lägga till på ett naturligt språk.Till exempel ”Soluppgång över bergen”.
3. Välj Generera palett.

Tableau genererar automatiskt färgprover baserat på palettens beskrivning.Du kan ändra ordning på färgproverna genom att dra och släppa dem eller ta bort ett färgprov från en palett genom att hovra över det och klicka på ”X”-ikonen som visas.Upprepa processen som beskrivs i steg 2 till 4 för att lägga till nya färgprover i den befintliga uppsättningen.

1. När du är klar med att generera färgprover väljer du Lägg till färgprover.  
      
    ![Dialogrutan Generera färgprover automatiskt i arbetsflödet Skapa anpassad palett.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_colorpalette_AI.png)
2. Namnge den anpassade färgpaletten.
3. Tryck på Spara.

##### Tips för att generera färgpaletter med Tableau Agent

Följ de här riktlinjerna för att få bästa möjliga resultat när du ber Tableau Agent att generera anpassade färgpaletter:

- **Var specifik och beskrivande:** I stället för ett enda ord kan du använda ett detaljerat tema eller färgschema i prompten för att ge Tableau Agent ett tydligare sammanhang.
- **Fokusera på visuellt språk:** Se till att du använder språk som är direkt relevant för färg och undviker vaga beskrivningar.
- **Håll koll på teckengränsen:** Prompter får innehålla högst 1 024 tecken.
- **Verifiera åtkomst:** Funktionen Tableau Agent är bara tillgänglig när du är inloggad på platser där funktionen har aktiverats. Om du råkar ut för ett åtkomstfel kontaktar du administratören för att kontrollera att funktionen är aktiv för platsen och att du är korrekt inloggad.

**Viktigt om granskning:** Granska alltid AI-genererade paletter innan du lägger till dem.Det är inte säkert att de här paletterna automatiskt följer gällande standarder för tillgänglighet och färgkontrast eller specifika varumärkesriktlinjer.Se till att färgproverna uppfyller önskade varumärkes- och synlighetskrav.

#### Skapa anpassade kategoriska färgpaletter

En kategorisk färgpalett innehåller flera olika färger som kan tillämpas på medlemmar i en diskret dimension.När en diskret dimension som Region placeras på kortet Färg tillämpar Tableau en kategorisk färgförklaring.  
![Dialogrutan Skapa anpassad palett för en kategorisk färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_CreateCategorical.png)  

1. Namnge den anpassade färgpaletten.
2. Välj om du vill skapa en palett utifrån en förladdad palett, eller välj ingen.
3. Välj Klistra in färgprover om du vill ange flera hexadecimala koder eller RGB-värden, eller välj Lägg till färgprov om du vill lägga till färger individuellt.

I dialogrutan Lägg till färgprov kan du:

- Välja färger från paletterna Mörk eller Ljus
- Ange en hexadecimal kod
- Välja plustecknet för att lägga till färger med hjälp av systemets färgväljare  
      
    ![Dialogruta för att lägga till färg som öppnas när du väljer Lägg till färgprov.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_AddColorSwatch.png)

I färgväljardialogrutan kan du:

- Ange en hexadecimal kod
- Ange värden för rött/grönt/blått (RBG) och färgton/mättnad/värde (HSV)
- Välja en färg från färgväljarspektrumet  
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_ColorPicker.png)

1. Välj OK.
2. Fortsätt att lägga till färgprover tills den anpassade färgpaletten är klar. Spara ditt arbete.

Från färgkodningsrutan på kortet Markeringar kan du sedan tilldela färger från den anpassade färgpaletten till fält i visualiseringen.

#### Skapa anpassade sekventiella färgpaletter

En sekventiell palett innehåller vanligtvis en enda färg av varierande intensitet.Du måste ange åtminstone de två slutfärgerna i det sekventiella färgintervallet.Tableau extrapolerar nyanserna däremellan.  
  
![Dialogrutan Skapa anpassad palett för en sekventiell palett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_CreateSequential.png)

1. Namnge den anpassade färgpaletten.
2. Välj om du vill skapa en palett utifrån en förladdad palett, eller välj ingen.
3. Ange en hexadecimal kod (utan tecknet #) i fältet för hexadecimal kod, markera ett tomt färgprov om du vill använda färgväljaren eller välj Klistra in färgprover om du vill ange flera hexadecimala koder eller RGB-värden.

#### Skapa anpassade divergerande färgpaletter

I en divergerande palett kombineras två sekventiella paletter som har en mittpunktsfärg gemensam, men som varierar i sina ytterligheter.Den här typen av palett använder anger numerisk storlek genom färgintensitet (hur ljus eller mörk färgen är), och den specifika färgtonen (till exempel orange eller blå) anger intervallet för värdet.Divergerande paletter används oftast för att visa skillnader mellan positiva och negativa värden.  
  
![Dialogrutan Skapa anpassad palett för en divergerande färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_CreateDiverging.png)

1. Namnge den anpassade färgpaletten.
2. Välj om du vill skapa en anpassad palett utifrån en förladdad palett, eller välj ingen.
3. Ange en hexadecimal kod (utan tecknet #) i fältet för hexadecimal kod, markera ett tomt färgprov om du vill använda färgväljaren eller välj Klistra in färgprover om du vill ange flera hexadecimala koder eller RGB-värden.

#### Klistra in färgprover

Om du vill lägga till flera färgprover samtidigt kan du klistra in flera hexadecimala koder eller RGB-värden, avgränsade med kommatecken.  
  
![](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_ImportSwatches.png)

### Komma åt anpassade färgpaletter via menyn Format

1. Välj Arbetsbok på menyn Format.
2. Rutan Format Arbetsbok ersätter rutan Data till vänster, och tillhandahåller en serie listrutor där du kan ändra teckensnitt, linjestil och färgpalett i en arbetsbok.
3. Bläddra till Färgpaletter och utöka menyn bredvid den typ av färgpalett du vill lägga till: Kategorisk, Divergerande eller Sekventiell.  
      
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_ColorPalettes.png)
4. Bläddra till botten av listan över tillgängliga färgpaletter och välj Skapa anpassad palett.

### Ta bort eller ändra anpassade färgpaletter

1. Öppna ett Tableau-arbetsblad och välj Färg på kortet Markeringar.
2. Välj Redigera färger ...
3. Utöka listrutan för färgpaletter i dialogrutan Redigera färger och välj den palett som du vill ta bort eller ändra.
4. För en kategorisk palett väljer du pennikonen om du vill ändra paletten eller papperskorgen om du vill ta bort paletten.  
    För en divergerande eller sekventiell palett utökar du menyn till höger om den valda paletten och väljer sedan Redigera anpassad palett eller Ta bort palett.  
      
    ![Dialogrutan Redigera färger förstorad för att visa funktioner för att redigera och ta bort en kategorisk färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_Categorical.png)  
      
    ![Dialogrutan Redigera färger för en kvalitativ palett, med alternativ för att ändra eller ta bort en anpassad palett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Varning**: Det går inte att återställa en anpassad färgpalett som tagits bort.De lagras i inställningsfilen för Tableau.Om du tar bort en anpassad färgpalett i Tableau Desktop tas färgpaletten också bort från inställningsfilen.

1. I dialogrutan Redigera anpassad palett kan du ändra en färg genom att välja ett färgprov.Om du vill ta bort en färg från paletten väljer du det X som visas när du håller muspekaren över färgen.  
      
    ![Möjlighet att ta bort ett färgprov från en anpassad färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomColor_AddSwatch.png)

## Skapa anpassade färgpaletter genom att redigera inställningsfilen (Tableau Desktop 2025.2 och tidigare)

I Tableau Desktop 2025.2 och tidigare versioner kan du skapa och använda egna anpassade färgpaletter genom att redigera filen Preferences.tps som installeras med Tableau.

När du ändrar Preferences.tps för att lägga till färger använder du HTML-standardformatet för de nya färgerna (hexkod #RRGGBB eller RGB-format (rött, grönt, blått)).När du sparar arbetsboken och startar om Tableau Desktop visas namnen på de färgpaletter du lagt till i Preferences.tps i listrutan Välj färgpalett (dialogrutan Redigera färger).Du kan använda en anpassad palett på samma sätt som andra paletter.

### Om filen Preferences

Du kan lägga till så många anpassade paletter du vill i filen Preferences.tps, var och en med så många färger du vill.Även om det inte finns någon gräns för hur många färger som kan läggas till varje anpassad palett, visar dialogrutan Redigera färger bara 20 färger.Om du manuellt behöver tilldela fler än 20 färger till dataobjekt, kanske du vill skapa flera anpassade paletter med 20 eller färre färger i varje palett.

När du ändrar Preferences.tps för att lägga till färger använder du HTML-standardformatet för de nya färgerna (hexkod #RRGGBB eller RGB-format (rött, grönt, blått)).När du sparar arbetsboken och startar om Tableau Desktop visas namnen på de färgpaletter du lagt till i Preferences.tps i listrutan Välj färgpalett (dialogrutan Redigera färger).Du kan använda en anpassad palett på samma sätt som andra paletter.

**Obs!** När du redigerar filen Preferences.tps måste du använda raka citattecken (`' '` eller `" "`) för att avgränsa palettens namn (name) och typ (type). Du kan inte använda typografiska citattecken (“ ” eller ‘ ’).

### Redigera filen Preferences

Filen Preferences.tps finns i mappen Min Tableau-lagringsplats som skapas när du installerar Tableau Desktop, troligen under Dokument.Filen är en vanlig XML-fil som du kan öppna och redigera i en textredigerare.En oredigerad Preferences-fil ser ut så här:

![Menyn Inställningar i Anteckningar med grundläggande navigeringsalternativ.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color4.png)

**Så här redigerar du filen Preferences:**

1. Gå till mappen Min Tableau-lagringsplats i katalogen Dokument och öppna filen **Preferences.tps** med en textredigerare.
2. Mellan de öppnande och avslutande `workbook`\-taggarna infogar du öppnande och avslutande `preferences`\-taggar så att det ser ut så här:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Obs!** Om filen **Preferences.tps** redan har inställningstaggar behöver du inte lägga till dem igen.

1. Följ en av följande procedurer för att skapa en anpassad färgpalett genom att infoga `color-palette`\-taggar mellan `preferences` \-taggarna.Exempel:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Färgpaletter kan vara kategoriska (`type="regular"`), sekventiella (`type="ordered-sequential"`) eller divergerande (`type="ordered-diverging"`).
2. Om du vill lägga till fler paletter infogar du ytterligare en uppsättning av `color-palette`\-taggar.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Du måste starta om Tableau Desktop för att se de nya färgpaletterna.

### Skapa en kategorisk palett

En kategorisk färgpalett innehåller flera olika färger som kan tillämpas på medlemmar i en diskret dimension.Om du till exempel lägger till en diskret dimension såsom Region på kortet Färg används den kategoriska färgförklaringen.

![Förklaring med fyra färgkodade områden.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color12.png)

I inställningsfilen är en kategorisk palett `type="regular"`.

Skapa en anpassad kategorisk färgpalett

Exemplet nedan visar vad du ska lägga till mellan `preferences`\-taggarna om du vill lägga till en kategorisk färgpalett.Observera att attributet `type` har värdet ”regular”, som anger att paletten är en kategorisk palett.

**Så här skapar du en anpassad kategorisk färgpalett:**

1. Klistra in följande mellan ”preferences”-taggarna i filen **Preferences.tps**.Använd raka citattecken i stället för typografiska för att avgränsa palettens namn (name) och typ (type).
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Spara filen **Preferences.tps** och starta om Tableau Desktop.
3. Öppna en datakälla, t.ex. Superstore – Sample.
4. Dra en diskret dimension från rutan Data, t.ex. **Region**, till **Färg**.
5. Öppna färgförklaringsmenyn genom att klicka på pilen och välj **Redigera färger**.
    
    ![Snabbmeny med alternativ för att redigera färger, formatera förklaringar, visa och redigera titlar, framhäva valda objekt, sortera och dölja ett kort.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color9.png)
6. Välj den nya anpassade paletten i listrutan för paletter i dialogrutan Redigera färger.
    
    ![Dialogrutan Redigera färger med alternativ för att välja dataobjekt och tilldela färgpaletter.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color13.png)
7. Tillämpa de anpassade färgerna på respektive fält genom att klicka på **Tilldela palett**.
8. Klicka på **OK**.
    
    ![Dialogrutan Redigera färger för regionala data med alternativ för att tilldela och återställa paletter.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color5.png)

### Skapa en sekventiell palett

En annan sorts palett är den sekventiella färgpaletten.Den här typen av färgpalett används för kontinuerliga fält, ofta för mätvärden.En sekventiell palett innehåller vanligtvis en enda färg, med varierande intensitet.

Du måste ange åtminstone de två slutfärgerna i det sekventiella färgintervallet.Tableau extrapolerar nyanserna däremellan.

![En dialogruta för att välja en färgpalett för försäljningsdata.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color2.png)

Skapa en anpassad sekventiell färgpalett

Exemplet nedan visar vad du ska lägga till mellan `preferences`\-taggarna om du vill lägga till en sekventiell färgpalett.Observera att attributet `type` har värdet `ordered-sequential`, vilket anger att paletten är en sekventiell palett.

**Så här skapar du en anpassad sekventiell färgpalett:**

1. Klistra in följande mellan `preferences`\-taggarna i filen Preferences.tps.Använd raka citattecken i stället för typografiska för att avgränsa palettens namn (name) och typ (type).
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Spara filen Preferences.tps och starta om Tableau Desktop.
3. Öppna en datakälla, t.ex. Superstore – Sample.
4. Dra ett mätvärde, t.ex. **Sales** (Försäljning) från rutan Data till **Färg**.
5. Öppna färgförklaringsmenyn genom att klicka på pilen och välj **Redigera färger**.
6. Välj den anpassade paletten i listrutan för paletter i dialogrutan Redigera färger.
7. Om du vill att varje övertoning ska visas i en egen ruta markerar du kryssrutan **Stegad färg**. I textrutan Steg anger du sedan hur många färgsteg som ska visas i stapeln.
8. Klicka på knappen **Avancerat**.
9. Markera kryssrutan **Start** och skriv värdet för den lägre änden av intervallet.
10. Klicka på knappen **Tillämpa** för att visa resultatet och gör eventuella justeringar om det behövs.Färgen går från hög till låg intensitet (eller tvärtom) beroende på vilken ordning du anger i filen Preferences.tps.Med standardinställningen för sekventiella färgpaletter i Tableau är intensiteten stark i den övre änden av intervallet och svag i den lägre änden. Om du markerar kryssrutan Omvänt blir effekten den motsatta.
    
    ![En dialogruta för att redigera färger, komplett med färgpalett, reglage och inställningar för intervall samt textredigerare med inställningar för en anpassad palett.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color6_0.png)

### Skapa en divergerande färgpalett

Den tredje typen av färgpalett är en divergerande färgpalett.Istället för en gradient från den ena ytterligheten till den andra är en divergerande palett som två sekventiella paletter som delar en färg i mitten men har olika ytterligheter.Den här typen av palett innehåller två värdeintervall där färgens intensitet (hur mörk eller ljus den är) representerar talets storlek, och där själva färgen (orange eller blå) indikerar vilket intervall talet kommer från.Divergerande paletter används oftast för att visa skillnaden mellan positiva och negativa tal.

![En färgskala med övertoning som anger en total vinst på 523 589 dollar](/tableau/current/sv-se/public/desktop/sv-se/Img/divergent_standard.png)

Skapa en anpassad divergerande färgpalett

Exemplet nedan visar vad du ska lägga till mellan `preferences`\-taggarna om du vill lägga till en divergerande färgpalett.Observera att attributet `type` har värdet ”ordered-diverging”, vilket anger att paletten är en divergerande palett.

**Så här skapar du en anpassad divergerande färgpalett:**

1. Klistra in följande mellan `preferences`\-taggarna i filen **Preferences.tps**.Använd raka citattecken i stället för typografiska för att avgränsa palettens namn (name) och typ (type).
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Spara filen **Preferences.tps** och starta om Tableau Desktop.
3. Öppna en datakälla, t.ex. Superstore – Sample.
4. Klicka på knappen **Tilldela palett**.Färgerna på paletten används i den ordning som de visas i filen Preferences.

![Dialogrutan Redigera färger som visar en divergerande färgpalett med specifika intervall för penningvärde samt textredigerare med inställningar för en anpassad palett.](/tableau/current/sv-se/public/desktop/sv-se/Img/custom_color7_0.png)

### Använda föråldrade (klassiska) färgpaletter  

I och med version 10.0 skapade Tableau nya färgpaletter, uppdaterade några befintliga (t.ex. Tableau 10 och Tableau 20) och tog andra ur bruk.Om du vill fortsätta använda en föråldrad färgpalett kan du redigera filen Preferences.tps och lägga till hexadecimala värdena för paletten.Du kan lägga till så många färgpaletter du vill.

Hexadecimala värden för föråldrade färgpaletter

Tabellen nedan innehåller en lista över föråldrade färgpaletter, jämte den XML-kod och de hexadecimala värden som du kan använda i filen Preferences.tps för att återställa dem.Om du använder koden som den är så inleds namnen på paletterna med Classic för att indikera att de är från en version före 10.0.Ofta finns det uppdaterade versioner av färgpaletter som har tagits ur bruk.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Namn på palett i version 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Hexadecimala värden för version 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Numera kallat <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-10.png" alt="En färgpalett med tio&nbsp;färger."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Numera kallat <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-10-medium.png" alt="En färgpalett med tio&nbsp;färger."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-10-light.png" alt="En färgpalett med tio pastellfärger."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Numera kallat <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-20.png" alt="En färgpalett med tjugo färger."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray 5</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-gray5.png" alt="En färgpalett med nyanser av grått"></p><p>Ersatt med <span class="uicontrol">Seattle Greys</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Color Blind 10</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-color-blind.png" alt="En färgpalett för färgblinda användare"></p><p>Uppdaterad som <span class="uicontrol">Color Blind</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Traffic Light</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-traffic-light.png" alt="En Tableau-färgpalett som liknar trafiksignaler."></p><p>Uppdaterad som<span class="uicontrol">Traffic Light.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 6</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-purple_pink_gray_6.png" alt="En färgpalett med 6&nbsp;nyanser av lila, rosa och grått"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 12</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-purple_pink_gray_12.png" alt="En färgpalett med 12&nbsp;nyanser av lila, rosa och grått"></p><p>Uppdaterad som <span class="uicontrol">Purple-Pink-Gray</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-green-orange-cyan-yellow-6.png" alt="En färgpalett med 6&nbsp;nyanser av grönt, orange och gult"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-green-orange-cyan-yellow-12.png" alt="En färgpalett med 12&nbsp;nyanser av grönt, orange och gult"></p><p>Uppdaterad som <span class="uicontrol">Green-Orange-Teal</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 6</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-blue-red-brown-6.png" alt="En färgpalett med 5&nbsp;nyanser av blått, rött och brunt"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 12</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-blue-red-brown-12.png" alt="En färgpalett med 12&nbsp;nyanser av rött, brunt och blått."></p><p>Uppdaterad som <span class="uicontrol">Blue-Red-Brown</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cyclic</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-cyclic.png" alt="En färgpalett med övertoning"></p><p>Uppdaterad som <span class="uicontrol">Hue Circle</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-green.png" alt="En grön övertoning"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-gray.png" alt="En grå övertoning"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-blue.png" alt="En blå övertoning"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red.png" alt="En röd övertoning"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-orange.png" alt="En orange övertoning"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-area-red.png" alt="En röd övertoning"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Green</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-area-green.png" alt="En grön övertoning"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Brown</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-area-brown.png" alt="En varm brun övertoning"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-green.png" alt="En övertoning från rött till grönt."></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-blue.png" alt="En övertoning från rött till blått"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-black.png" alt="En övertoning från rött till svart"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-area-red-green.png" alt="En övertoning från rött till grönt."></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-orange-blue.png" alt="En övertoning från orange till blått"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-green-blue.png" alt="En övertoning från grönt till blått"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-white-green.png" alt="En övertoning från rött till vitt till grönt"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-white-black.png" alt="En övertoning från rött till vitt till svart"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-orange-white-blue.png" alt="En övertoning från orange till vitt till blått"></p><p>Uppdaterad.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Light</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-white-black-light.png" alt="En blek övertoning från rött till vitt till svart"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-orange-white-blue-light.png" alt="En blek övertoning från orange till vitt till blått"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-white-green-light.png" alt="En blek övertoning från rött till vitt till grönt"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Red-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/tableau-red-green-light.png" alt="En blek övertoning från rött till grönt"></p><p>Har upphört.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>