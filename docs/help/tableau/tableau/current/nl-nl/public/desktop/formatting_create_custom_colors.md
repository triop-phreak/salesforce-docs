---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ff1dc5059f59e590fb687af12c05964b198c78ab08f88be7de3b1e81c7c77fd
title: Aangepaste kleurenpaletten maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f572578366860e008b59287ec814ff21a41ceac2842ccba7daa7d7abd98f308
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste kleurenpaletten maken

Tableau Desktop wordt geleverd met een groot aantal vooraf ontworpen kleurenpaletten die effectief zijn voor het visualiseren van data.U kunt er ook voor kiezen om uw eigen kleurenpaletten te maken en te gebruiken, wat handig kan zijn voor uw merkidentiteit.

In Tableau versie 2025.3 of later kunt u rechtstreeks tijdens uw workflow in Tableau Desktop een aangepast kleurenpalet maken.In eerdere versies van Tableau Desktop kunt u een aangepast kleurenpalet maken door het bij uw versie van Tableau geïnstalleerde bestand preferences.tps aan te passen.

In Tableau versie 2026.1 of later kunnen gebruikers op Tableau Agent-sites nu ook aangepaste kleurenpaletten genereren met behulp van beschrijvingen in natuurlijke taal.Zo kunt u Tableau Agent vragen om een kleurenpalet te maken op basis van een specifiek thema, zoals 'zonsopgang'.

Er zijn drie soorten kleurenpaletten in Tableau:

Categorisch: voor discrete velden zonder inherente volgorde (bijvoorbeeld productnamen en categorieën), waarbij aan elk item een unieke kleur wordt toegewezen.

Uiteenlopend: voor doorlopende velden, waarbij twee contrasterende kleuren worden gebruikt die vanuit een neutraal middelpunt (bijvoorbeeld wit of lichtgrijs) uitwaaieren om kwantitatieve data met positieve en negatieve waarden of afwijkingen van een basislijn weer te geven.De intensiteit van de kleur geeft de kracht aan.

Sequentieel: voor doorlopende velden, waarbij één kleur met wisselende intensiteit wordt gebruikt om een bereik van kwantitatieve waarden weer te geven. Dit is ideaal voor data met een natuurlijke voortgang (bijvoorbeeld van laag naar hoog, helemaal positief of helemaal negatief).

## Rechtstreeks in een Tableau-werkmap een aangepast kleurenpalet maken (Tableau-versie 2025.3 en later)

In Tableau Desktop kunt u op verschillende manieren aangepaste kleurenpaletten maken.De meestgebruikte methoden zijn via het vak Kleurcodering op de kaart Markeringen of via het menu Werkmap opmaken, dat u via de werkbalk kunt openen.

### Toegang tot aangepaste kleurenpaletten via Kleur op de kaart Markeringen

Sleep een veld in een Tableau-werkblad naar Kleur op de kaart Markeringen.

Selecteer Kleur op de kaart Markeringen.

Selecteer Kleuren bewerken...  
![Optie Kleuren bewerken op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_EditColors.png)  

Vouw in het dialoogvenster Kleuren bewerken de vervolgkeuzelijst van het kleurenpalet uit, scrol naar beneden en selecteer Aangepast kleurenpalet maken.

#### Een aangepast kleurenpalet maken met Tableau Agent (Tableau-versie 2026.1 en later)

Als uw site ondersteuning biedt voor Tableau Agent, kunt u aangepaste kleurenpaletten genereren met behulp van prompts in een natuurlijke taal.

Zie [Weergaven maken en data verkennen met Tableau Agent](https://help.tableau.com/current/pro/desktop/nl-nl/desktop_einstein.htm#get-started-with-tableau-agent) voor meer informatie over het koppelen van uw site aan Tableau Agent.

1. Volg de onderstaande stappen om een aangepast palet te maken.

1. Selecteer de optie Automatisch genereren in het dialoogvenster 'Aangepast palet maken'.
2. Beschrijf het kleurenpalet dat u wilt toevoegen met behulp van natuurlijke taal.Bijvoorbeeld: 'Zonsopgang boven de berg'.
3. Selecteer Palet genereren.

Tableau genereert automatisch kleurstalen op basis van de beschrijving van het kleurenpalet.U kunt de kleurstalen opnieuw rangschikken door ze te slepen en neer te zetten. U kunt ook een kleurstaal uit het palet verwijderen door de muis er op te plaatsen en op het X-pictogram te klikken dat verschijnt.Herhaal het proces in stap 2 tot en met 4 om nieuwe stalen toe te voegen aan de bestaande set.

1. Wanneer u klaar bent met het genereren van kleurstalen, selecteert u Kleurstalen toevoegen.  
      
    ![Het dialoogvenster 'Automatisch stalen genereren' in de workflow 'Aangepast palet maken'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_colorpalette_AI.png)
2. Geef het aangepaste kleurenpalet een naam.
3. Druk op Opslaan.

##### Tips voor het genereren van kleurenpaletten met Tableau Agent

Om de beste resultaten te behalen wanneer u de Tableau Agent om aangepaste kleurenpaletten vraagt, kunt u deze richtlijnen volgen:

- **Wees specifiek en beschrijvend:** Gebruik meer dan één woord in uw prompt, bijvoorbeeld een gedetailleerd thema of kleurenschema om de agent meer context te bieden.
- **Focus op visuele taal:** zorg ervoor dat uw verzoek taal gebruikt die direct betrekking heeft op kleur en vermijd vage omschrijvingen.
- **Let op de tekenlimiet:** de prompts zijn beperkt tot maximaal 1024 tekens.
- **Toegang verifiëren:** de Tableau Agent-functie is alleen beschikbaar op sites waar de agent is ingeschakeld en wanneer u bent aangemeld. Als u een toegangsfout tegenkomt, neem dan contact op met uw beheerder om te controleren of de functie voor uw site is geactiveerd en of u correct bent aangemeld.

**Belangrijke opmerking bij de beoordeling:** controleer kleurenpaletten die door AI zijn gegenereerd altijd voordat u ze toevoegt.Deze kleurenpaletten voldoen mogelijk niet automatisch aan toegankelijkheidsnormen, eisen ten aanzien van kleurcontrast of specifieke richtlijnen voor handelsmerken.Zorg ervoor dat de kleurstalen aansluiten bij uw merkidentiteit en zichtbaarheidseisen.

#### Een aangepast categorisch kleurenpalet maken

Een categorisch kleurenpalet bevat verschillende, discrete kleuren die aan discrete dimensies kunnen worden toegewezen.Wanneer bijvoorbeeld een discrete dimensie zoals Regio op de kaart Kleur wordt geplaatst, past Tableau een categorische kleurlegenda toe.  
![Het dialoogvenster Aangepast kleurenpalet maken voor een categorisch kleurenpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_CreateCategorical.png)  

1. Geef het aangepaste kleurenpalet een naam.
2. Kies of u al dan niet een palet wilt maken op basis van een vooraf geladen palet.
3. Selecteer Stalen plakken om meerdere hexadecimale codes of RGB-waarden in te voeren of selecteer Staal toevoegen om individuele kleuren toe te voegen.

Vanuit het dialoogvenster Staal toevoegen kunt u:

- Kleuren uit het donkere of lichte palet selecteren
- Een hexadecimale code invoeren
- Het plusteken selecteren om kleuren toe te voegen uit de kleurenkiezer van het systeem  
      
    ![Het dialoogvenster Kleur toevoegen dat wordt geopend wanneer u Staal toevoegen selecteert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_AddColorSwatch.png)

Vanuit het dialoogvenster Kleurenkiezer kunt u:

- Een hexadecimale code invoeren
- Waarden invoeren voor Rood/Groen/Blauw (RGB) en Tint/Verzadiging/Waarde (HSV)
- Een kleur uit het kleurenkiezerspectrum selecteren  
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_ColorPicker.png)

1. Selecteer OK.
2. Blijf kleurstalen toevoegen totdat u uw aangepaste kleurenpalet hebt gemaakt en sla uw werk op.

Wanneer u naar het vak Kleurcodering op de kaart Markeringen navigeert, kunt u kleuren uit uw aangepaste kleurenpalet toewijzen aan velden in uw visualisatie.

#### Een aangepast sequentieel kleurenpalet maken

In een sequentieel palet wordt één kleur weergegeven waarvan de intensiteit varieert.U moet minimaal de twee eindkleuren in het sequentiële kleurenbereik opgeven.Tableau extrapoleert de tinten die ertussen liggen.  
  
![Het dialoogvenster Aangepast kleurenpalet maken voor een sequentieel kleurenpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_CreateSequential.png)

1. Geef het aangepaste kleurenpalet een naam.
2. Kies of u al dan niet een palet wilt maken op basis van een vooraf geladen palet.
3. Voer een hexadecimale code in (zonder het #-teken) in het veld Hexadecimale code, selecteer een lege staal om de kleurenkiezer te gebruiken of selecteer Stalen plakken om meerdere hexadecimale codes of RGB-waarden in te voeren.

#### Een aangepast uiteenlopend kleurenpalet maken

Een uiteenlopend kleurenpalet combineert twee sequentiële paletten, die in het midden dezelfde kleur hebben, maar aan de uiteinden variëren.Bij dit palettype wordt de kleurintensiteit (licht of donker) gebruikt om de numerieke kracht aan te geven, terwijl de specifieke kleurtoon (bijvoorbeeld oranje of blauw) het bereik van de waarde aangeeft.Uiteenlopende paletten worden vaak gebruikt om het verschil tussen positieve en negatieve waarden weer te geven.  
  
![Het dialoogvenster Aangepast kleurenpalet maken voor een uiteenlopend kleurenpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_CreateDiverging.png)

1. Geef het aangepaste kleurenpalet een naam.
2. Kies of u al dan niet een aangepast kleurenpalet wilt maken op basis van een vooraf geladen palet.
3. Voer een hexadecimale code in (zonder het #-teken) in het veld Hexadecimale code, selecteer een lege staal om de kleurenkiezer te gebruiken of selecteer Stalen plakken om meerdere hexadecimale codes of RGB-waarden in te voeren.

#### Stalen plakken

Plak meerdere hexadecimale codes of RGB-waarden, gescheiden door komma's, om meerdere kleurstalen tegelijk toe te voegen.  
  
![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_ImportSwatches.png)

### Toegang tot aangepaste kleurenpaletten via het menu Opmaak

1. Selecteer Werkmap in het menu Opmaak.
2. Het deelvenster Werkmap opmaken vervangt het deelvenster Data aan de linkerkant en bevat een aantal vervolgkeuzelijsten waarin u de lettertypen, lijnstijlen en kleurenpaletten in een werkmap kunt wijzigen.
3. Blader naar Kleurenpaletten en vouw het menu uit naast het type kleurenpalet dat u wilt toevoegen: Categorisch, Uiteenlopend of Sequentieel.  
      
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_ColorPalettes.png)
4. Blader omlaag door alle beschikbare kleurenpaletten en selecteer Aangepast kleurenpalet maken.

### Een aangepast kleurenpalet verwijderen of wijzigen

1. Selecteer Kleur op de kaart Markeringen in een Tableau-werkblad.
2. Selecteer Kleuren bewerken...
3. Vouw in het dialoogvenster Kleuren bewerken de vervolgkeuzelijst Kleurenpalet uit en selecteer het palet dat u wilt verwijderen of wijzigen.
4. Voor een categorisch palet selecteert u het potloodpictogram om het palet te wijzigen of het prullenbakpictogram om het palet te verwijderen.  
    Voor een uiteenlopend of sequentieel palet vouwt u het menu rechts van het geselecteerde palet uit en selecteert u vervolgens Aangepast palet bewerken of Palet verwijderen.  
      
    ![Een vergroot dialoogvenster Kleuren bewerken met de functies voor het bewerken en verwijderen van een categorisch kleurenpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_Categorical.png)  
      
    ![Dialoogvenster Kleuren bewerken voor een kwalitatief kleurenpalet met opties om een aangepast palet te wijzigen of te verwijderen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Let op**: U kunt een verwijderd aangepast kleurenpalet niet herstellen.Ze worden opgeslagen in het voorkeurenbestand van Tableau.Als u een aangepast kleurenpalet verwijdert in Tableau Desktop, wordt dit ook verwijderd uit het voorkeurenbestand.

1. In het dialoogvenster Aangepast palet bewerken kunt u een kleur wijzigen door een kleurstaal te selecteren.Als u een kleur uit het palet wilt verwijderen, selecteert u de X die verschijnt als u de muis boven de kleur plaatst.  
      
    ![Mogelijkheid om een kleurstaal uit een aangepast kleurenpalet te verwijderen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomColor_AddSwatch.png)

## Een aangepast kleurenpalet maken door het voorkeurenbestand aan te passen (Tableau Desktop 2025.2 en eerder)

In Tableau Desktop 2025.2 en eerdere versies kunt u uw eigen aangepaste kleurenpaletten maken en gebruiken door het bestand Preferences.tps dat bij Tableau wordt geleverd aan te passen.

Wanneer u Preferences.tps wijzigt om kleuren toe te voegen, gebruikt u de standaard HTML-indeling voor de nieuwe kleuren (hexadecimale waarde #RRGGBB of de Rood Groen Blauw-indeling).Wanneer u de werkmap opslaat en Tableau Desktop opnieuw opstart, worden de kleurenpaletnamen die u hebt toegevoegd aan Preferences.tps weergegeven in de vervolgkeuzelijst Kleurenpalet selecteren (dialoogvenster Kleur bewerken).U kunt een aangepast palet gebruiken zoals elk ander palet.

### Over het voorkeurenbestand

U kunt zoveel aangepaste paletten toevoegen als u wilt aan het bestand Preferences.tps, elk met zoveel kleuren als u wilt.Hoewel er geen limiet is aan het aantal kleuren dat aan elk aangepast palet kan worden toegevoegd, worden in het dialoogvenster Kleuren bewerken slechts 20 kleuren weergegeven.Als u handmatig meer dan 20 kleuren aan data-items moet toewijzen, kunt u het beste meerdere aangepaste paletten maken met 20 of minder kleuren per palet.

Wanneer u Preferences.tps wijzigt om kleuren toe te voegen, gebruikt u de standaard HTML-indeling voor de nieuwe kleuren (hexadecimale waarde #RRGGBB of de Rood Groen Blauw-indeling).Wanneer u de werkmap opslaat en Tableau Desktop opnieuw opstart, worden de kleurenpaletnamen die u hebt toegevoegd aan Preferences.tps weergegeven in de vervolgkeuzelijst Kleurenpalet selecteren (dialoogvenster Kleur bewerken).U kunt een aangepast palet gebruiken zoals elk ander palet.

**Opmerking**: Wanneer u het bestand Preferences.tps bewerkt, zorg er dan voor dat u rechte aanhalingstekens gebruikt (`' '` of `" "`) om de naam en het type van het palet af te bakenen, en geen gekrulde aanhalingstekens (“ ” of ‘ ’).

### Het voorkeurenbestand bewerken

Het voorkeurenbestand Preferences.tps bevindt zich in de map Mijn Tableau-opslagplaats die wordt gemaakt wanneer u Tableau Desktop installeert, en waarschijnlijk in Documenten.Het voorkeurenbestand is een eenvoudig XML-bestand dat u in een tekstbewerker kunt openen om te wijzigen.Een ongewijzigd voorkeurenbestand ziet er zo uit:

![Menu Voorkeuren in Kladblok met standaard navigatieopties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color4.png)

**Om uw voorkeurenbestand te bewerken:**

1. Ga naar de map Mijn Tableau-opslagplaats in het directory Documenten en open het bestand **Preferences.tps** met een tekstbewerker.
2. Tussen de openings- en sluitingstags voor `workbook`, voegt u openings- en sluitingstags toe voor `preferences`, als volgt:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Opmerking**: Als uw voorkeurenbestand **Preferences.tps** al voorkeurlabels heeft, hoeft u deze niet opnieuw toe te voegen.

1. Volg een van de volgende procedures om een aangepast kleurenpalet te maken door de tags `color-palette` tussen de tags voor `preferences` in te voegen.Bijvoorbeeld:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Kleurenpaletten kunnen categorisch (`type="regular"`), sequentieel (`type="ordered-sequential"`) of uiteenlopend (`type="ordered-diverging"`) zijn.
2. Om meer paletten toe te voegen, voegt u een andere set met `color-palette`\-tags toe.
    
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
3. Start Tableau Desktop opnieuw op om de nieuwe kleurenpaletten te bekijken.

### Een categorisch palet maken

Een categorisch kleurenpalet bevat verschillende, discrete kleuren die aan discrete dimensieleden kunnen worden toegewezen.Wanneer u bijvoorbeeld op de kaart Kleur een discrete dimensie invoert, zoals Regio, wordt de categorische kleurlegenda gebruikt.

![De legenda met vier regio's met een kleurcode.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color12.png)

In het voorkeurenbestand heeft een categorisch palet het kenmerk `type="regular"`.

Een aangepast categorisch kleurenpalet maken

Hieronder volgt een voorbeeld van wat u tussen de tags `preferences` toevoegt om een categorisch kleurenpalet toe te voegen.Let op dat het kenmerk `type` is opgegeven als normaal, wat dit palet identificeert als een categorisch palet.

**Om een aangepast categorisch kleurenpalet te maken:**

1. In het bestand **Preferences.tps** plakt u het volgende tussen de tags "voorkeuren".Zorg ervoor dat u rechte aanhalingstekens gebruikt, en geen gekrulde aanhalingstekens, om de naam en het type van het palet af te bakenen.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Sla het bestand **Preferences.tps** op en start Tableau Desktop opnieuw op.
3. Open een databron, zoals de databron Voorbeeld - Superstore.
4. Vanuit het deelvenster Data sleept u een discrete dimensie, zoals **Regio**, naar **Kleur**.
5. Klik op de menupijl van de kleurlegenda en selecteer **Kleuren bewerken**.
    
    ![Contextmenu met de opties om te sorteren, kleuren te bewerken, legenda's op te maken, titels te tonen en te bewerken, geselecteerde items te highlighten en een kaart te verbergen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color9.png)
6. Selecteer in het dialoogvenster Kleuren bewerken uw nieuwe aangepaste palet in de vervolgkeuzelijst met kleurenpaletten.
    
    ![Dialoogvenster Kleuren bewerken met opties voor het selecteren van data-items en het toewijzen van kleurenpaletten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color13.png)
7. Klik op de knop **Palet toewijzen** om de aangepaste kleuren aan elk veld toe te wijzen.
8. Klik op **OK**.
    
    ![Het dialoogvenster Kleuren bewerken voor regionale data met opties voor het toewijzen en opnieuw instellen van paletten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color5.png)

### Een sequentieel palet maken

Een ander type palet is het sequentieel kleurenpalet.Dit type kleurenpalet wordt gebruikt voor continue velden, meestal voor meetwaarden.Meestal wordt bij een sequentieel palet één enkele kleur weergegeven, waarvan de intensiteit varieert.

U moet minimaal de twee eindkleuren in het sequentiële kleurenbereik opgeven.Tableau extrapoleert de tinten die ertussen liggen.

![Een dialoogvenster om een kleurenpalet voor verkoopdata te kiezen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color2.png)

Een aangepast sequentieel kleurenpalet maken

Hieronder volgt een voorbeeld van wat u tussen de tags `preferences` kunt toevoegen om een sequentieel kleurenpalet toe te voegen.Let op dat het kenmerk `type``ordered-sequential` is opgeven, wat aangeeft dat dit palet een sequentieel palet is.

**Om een aangepast sequentieel kleurenpalet te maken:**

1. Plak in het bestand Preferences.tps, tussen de tags `preferences`, het volgende.Zorg ervoor dat u rechte aanhalingstekens gebruikt, en geen gekrulde aanhalingstekens, om de naam en het type van het palet af te bakenen.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Sla het bestand Preferences.tps op en start Tableau Desktop opnieuw op.
3. Open een databron, zoals de databron Voorbeeld - Superstore.
4. Vanuit het deelvenster Data sleept u een meetwaarde (zoals **Verkoop**) naar **Kleur**.
5. Klik op de menupijl van de kleurlegenda en selecteer **Kleuren bewerken**.
6. Selecteer in het dialoogvenster Kleuren bewerken uw aangepaste palet in de vervolgkeuzelijst met kleurenpaletten.
7. Als u wilt dat elke kleurgradatie binnen een vak wordt gedefinieerd, selecteert u het selectievakje **Kleurgradatie** en typt u in het tekstvak Stappen het aantal kleurstappen dat u in de staaf wilt weergeven.
8. Klik op de knop **Geavanceerd**.
9. Selecteer het selectievakje **Begin** en typ in het tekstvak het laagste getal dat u voor het continuüm wilt.
10. Klik op de knop **Toepassen** om het resultaat te bekijken en indien nodig aanpassingen te maken.De kleur varieert van hoge tot lage intensiteit (of omgekeerd) op basis van de volgorde die u opgeeft in het bestand Preferences.tps.De standaardinstelling voor een sequentieel kleurenpalet in Tableau is om het hoge uiteinde van het continuüm donker te maken en het lage uiteinde lichtgekleurd. Wanneer u het selectievakje Omgekeerd selecteert zal het tegenovergestelde gebeuren.
    
    ![Een dialoogvenster voor het bewerken van kleuren, compleet met een kleurenpalet, schuifregelaar en bereikinstellingen, en de teksteditor met de aangepaste paletinstellingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color6_0.png)

### Een aangepast uiteenlopend kleurpalet maken

Het derde type kleurenpalet is een uiteenlopend kleurpalet.In plaats van een verloop van het ene uiterste naar het andere, lijkt een uiteenlopend palet op twee opeenvolgende paletten die een kleur in het midden delen, maar verschillende uitersten hebben.Dit type palet toont twee waardebereiken, waarbij de kleurintensiteit (hoe donker of hoe licht) de omvang van het nummer aangeeft en de werkelijke kleur (oranje of blauw) aangeeft uit welk bereik het nummer komt.Uiteenlopende paletten worden meestal gebruikt om het verschil tussen positieve en negatieve nummers weer te geven.

![Een kleurverloopschaal geeft een totale winst van $ 523.589 aan](/tableau/current/nl-nl/public/desktop/nl-nl/Img/divergent_standard.png)

Een aangepast uiteenlopend kleurenpalet maken

Hieronder volgt een voorbeeld van wat u tussen de tags `preferences` toevoegt om een uiteenlopend kleurpalet toe te voegen.Let op dat voor het kenmerk `type` geordend-uiteenlopend is opgegeven, wat dit palet identificeert als een uiteenlopend palet.

**Om een aangepast uiteenlopend kleurpalet te maken:**

1. Plak in het bestand **Preferences.tps**, tussen de tags `preferences`, het volgende.Zorg ervoor dat u rechte aanhalingstekens gebruikt, en geen gekrulde aanhalingstekens, om de naam en het type van het palet af te bakenen.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Sla het bestand **Preferences.tps** op en start Tableau Desktop opnieuw op.
3. Open een databron, zoals de databron Voorbeeld - Superstore.
4. Klik op de knop **Palet toewijzen**.De kleuren in het palet worden gebruikt in de volgorde waarin ze in het voorkeurenbestand voorkomen.

![Het dialoogvenster Kleuren bewerken met een uiteenlopend kleurenpalet met specifieke monetaire bereiken en de teksteditor met de aangepaste paletinstellingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/custom_color7_0.png)

### Stopgezette (klassieke) kleurenpaletten gebruiken  

In versie 10.0 heeft Tableau nieuwe kleurenpaletten gemaakt, een aantal bestaande paletten bijgewerkt (zoals Tableau 10 en Tableau 20) en andere stopgezet.Als u een kleurenpalet wilt blijven gebruiken dat is stopgezet, kunt u het bestand Preferences.tps bewerken om de hexadecimale waarden voor het palet toe te voegen.U kunt zoveel kleurenpaletten toevoegen als u wilt.

Hexadecimale waarden voor stopgezette kleurenpaletten

In de onderstaande tabel staan de stopgezette kleurenpaletten vermeld, samen met de XML-code en hex-waarden die u in het bestand Preferences.tps kunt gebruiken om ze te herstellen.Als u de code gebruikt zoals deze is genoteerd, beginnen de paletnamen met Klassiek om aan te geven dat ze ouder zijn dan versie 10.0.In veel gevallen zijn er bijgewerkte versies van de kleurenpaletten die zijn stopgezet.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Paletnaam versie 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">HEX-waarden versie 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Dit heet nu <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-10.png" alt="Een kleurenpalet met tien kleuren."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Dit heet nu <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-10-medium.png" alt="Een kleurenpalet met tien kleuren."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Licht Tableau 10</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-10-light.png" alt="Een kleurenpalet met tien pastelkleuren."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Dit heet nu <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-20.png" alt="Een kleurenpalet met twintig kleuren."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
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
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grijs 5</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-gray5.png" alt="Een kleurenpalet met grijstinten"></p><p>Vervangen door <span class="uicontrol">Seattle-grijs</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Kleurenblind 10</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-color-blind.png" alt="Een kleurenpalet dat geschikt is voor gebruikers die kleurenblind zijn"></p><p>Bijgewerkt als <span class="uicontrol">Kleurenblind</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verkeerslicht</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-traffic-light.png" alt="Tableau-kleurenpalet Verkeerslicht."></p><p>Bijgewerkt als<span class="uicontrol">Verkeerslicht.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Paars-Grijs 6</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-purple_pink_gray_6.png" alt="Een kleurenpalet met 6 tinten paars, roze en grijs"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Paars-Grijs 12</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-purple_pink_gray_12.png" alt="Een kleurenpalet met 12 tinten paars, roze en grijs"></p><p>Bijgewerkt als <span class="uicontrol">Paars-Roze-Grijs</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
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
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Groen-Oranje 6</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-green-orange-cyan-yellow-6.png" alt="Een kleurenpalet met 6 tinten groen, oranje en geel"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Groen-Oranje 12</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-green-orange-cyan-yellow-12.png" alt="Een kleurenpalet met 12 tinten groen, oranje en geel"></p><p>Bijgewerkt als <span class="uicontrol">Groen-Oranje-Blauwgroen</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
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
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blauw-Rood 6</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-blue-red-brown-6.png" alt="Een kleurenpalet met 5 tinten blauw, rood en bruin"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blauw-Rood 12</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-blue-red-brown-12.png" alt="Een kleurenpalet met 12 tinten rood, bruin en blauw."></p><p>Bijgewerkt als <span class="uicontrol">Blauw-Rood-Bruin</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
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
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cyclisch</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-cyclic.png" alt="Een kleurenpalet met een kleurverloop"></p><p>Bijgewerkt als <span class="uicontrol">Tintcirkel</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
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
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Groen</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-green.png" alt="Een groen kleurverloop"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grijs</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-gray.png" alt="Een grijs kleurverloop"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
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
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blauw</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-blue.png" alt="Een blauw kleurverloop"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red.png" alt="Een rood kleurverloop"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Oranje</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-orange.png" alt="Een oranje kleurverloop"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gebied rood</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-area-red.png" alt="Een rood kleurverloop"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gebied groen</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-area-green.png" alt="Een groen kleurverloop"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gebied bruin</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-area-brown.png" alt="Een warm bruin kleurverloop"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood-groen uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-green.png" alt="Een kleurverloop van rood naar groen."></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood-blauw uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-blue.png" alt="Een kleurverloop van rood naar blauw"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood-zwart uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-black.png" alt="Een kleurverloop van rood naar zwart"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gebied rood-groen uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-area-red-green.png" alt="Een kleurverloop van rood naar groen."></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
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
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Oranje-blauw uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-orange-blue.png" alt="Een kleurverloop van oranje naar blauw"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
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
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Groen-blauw uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-green-blue.png" alt="Een kleurverloop van groen naar blauw"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood-wit-groen uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-white-green.png" alt="Een kleurverloop van rood naar wit naar groen"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rood-wit-zwart uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-white-black.png" alt="Een kleurverloop van rood naar wit naar zwart"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Oranje-wit-blauw uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-orange-white-blue.png" alt="Een kleurverloop van oranje naar wit naar blauw"></p><p>Bijgewerkt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Licht rood-wit-zwart</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-white-black-light.png" alt="Een licht kleurverloop van rood naar wit naar zwart"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Licht oranje-wit-blauw uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-orange-white-blue-light.png" alt="Een licht kleurverloop van oranje naar wit naar blauw"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Licht rood-wit-groen uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-white-green-light.png" alt="Een licht kleurverloop van rood naar wit naar groen"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Licht rood-groen uiteenlopend</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/tableau-red-green-light.png" alt="Een licht kleurverloop van rood naar groen"></p><p>Stopgezet</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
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