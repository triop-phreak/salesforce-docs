---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 708f67d091710a74f6a85acff7c2ba1d6bd803a5018b9e0a75a1eaa765c54302
title: Afzonderlijke onderdelen van de weergave opmaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84edf89580c9a6f6cee764b76429225505358223c98f3ac04b69917e3f979907
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Afzonderlijke onderdelen van de weergave opmaken

U kunt afzonderlijke onderdelen van de weergave opmaken, inclusief tekstelementen zoals titels, bijschriften en knopinfo.U kunt ook afzonderlijke besturingselementen opmaken, waaronder legenda's, filters, highlights en parameterbesturingselementen.

## Tekstelementen

Er zijn verschillende manieren waarop tekstelementen, zoals titels, bijschriften en knopinfo, in uw weergave kunnen worden weergegeven.U kunt titels en bijschriften op uw werkblad verbergen of weergeven.U kunt ook knopinfo aan Markeringen toevoegen.

### **Titels en bijschriften weergeven**

Als een titel of bijschrift niet wordt weergegeven, opent u het menu Werkblad en selecteert u Titel tonen of Bijschrift tonen.

Voor dashboards en verhalen zijn er equivalente opties in de respectievelijke menu's (zoals Dashboard > Titel tonen).Er is ook een selectievakje om het dashboard of de verhaaltitel in of uit te schakelen, beschikbaar in het linkerdeelvenster.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_objects_left_pane.png)

### Titels en bijschriften bewerken

1. Wijs op een werkblad met de muis de titel aan om het contextmenu te openen. Selecteer nu de vervolgkeuzepijl aan de rechterkant en vervolgens Titel bewerken of Bijschrift bewerken.Anders: 
    1. Klik met de rechtermuisknop (control-klik op Mac) op het item dat u wilt wijzigen en selecteer vervolgens Bewerken.
    2. Dubbelklik in Tableau Cloud op de werkbladtitel.
2. Wijzig in het dialoogvenster Titel bewerken de tekst en pas het lettertype, het formaat, de stijl, de kleur en de uitlijning aan.Gebruik indien gewenst het menu Invoegen om dynamische tekst toe te voegen, zoals werkbladeigenschappen en veldwaarden.Om een titel of bijschrift terug te zetten naar de standaardwaarde, klikt u op Opnieuw instellen.

![Een dialoogvenster met de naam 'Titel bewerken' met een bewerkbaar tekstveld voor de naam van een werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/title3.png)

### Titels en bijschriften opmaken

Zie [Titels](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Titles) voor informatie over het weergeven of verbergen van een titel.

1. Klik met de rechtermuisknop (control-klik op Mac) op de titel, het bijschrift of de legenda in een werkblad en selecteer <item> opmaken, bijvoorbeeld Titel opmaken.
2. In het deelvenster **Opmaak** kunt u met de vervolgkeuzelijsten de standaardarcering of -rand wijzigen.

![Een kaartdiagram met cirkeldiagrammen van landen op een wereldkaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/title4.png)

### Dashboardtitels bewerken

Zie [Titels](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Titles) voor informatie over het weergeven of verbergen van een titel.

1. Dubbelklik op de titel op een dashboard.
2. In het dialoogvenster Titel bewerken dat wordt weergegeven, kunt u de titel naar wens opmaken.U kunt een nieuwe titel of beschrijving voor het dashboard invoeren en het lettertype, het formaat, de nadruk, de kleur en de uitlijning wijzigen.U kunt ook de URL van een website invoeren. Tableau maakt dan automatisch een hyperlink.
    
    **Opmerking**: als u de hyperlink bewerkt, zorg er dan voor dat u de gehele hyperlink verwijdert en vervolgens de nieuwe invoert.Als u dit niet doet, wordt de tekst van de hyperlink bijgewerkt, maar het URL-pad niet.
3. Klik op OK als u klaar bent.De titel van het dashboard wordt bijgewerkt met de wijzigingen.

### Knopinfo opmaken

Knopinfo biedt details die worden weergegeven wanneer u de cursor op een of meer markeringen in de weergave plaatst.Knopinfo biedt ook handige tools om snel een selectie te filteren of te verwijderen, markeringen met dezelfde waarde te selecteren of onderliggende data weer te geven.

- Zie [Knopinfo](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Tooltips) voor meer informatie over knopinfo.
- Zie [Weergaven maken in Knopinfo (visualisatie in Knopinfo)](https://help.tableau.com/current/public/desktop/nl-nl/viz_in_tooltip.htm) om een visualisatie in knopinfo weer te geven.

U kunt de knopinfo bewerken, zodat deze zowel statische als dynamische tekst bevat.U kunt ook wijzigen welke velden in de automatische knopinfo worden opgenomen.

1. Selecteer op de kaart Markeringen Knopinfo.Knopinfo wordt gespecificeerd voor elk werkblad en u kunt deze opmaken met behulp van de opmaaktools bovenaan het dialoogvenster Knopinfo bewerken.
2. Gebruik het menu Invoegen bovenaan het dialoogvenster om dynamische tekst toe te voegen, zoals veldwaarden, bladeigenschappen en meer.
3. Gebruik de opmaaktools bovenaan het dialoogvenster Knopinfo bewerken.

Er zijn ook verschillende optionele aanpassingen mogelijk.

#### De achtergrondkleur en -dekking van knopinfo wijzigen

U kunt de achtergrondarcering en transparantie van knopinfo op uw werkblad aanpassen aan uw ontwerp of om de tekst beter leesbaar te maken.Gebruik het dialoogvenster Knopinfo bewerken of het deelvenster Opmaak om de instellingen voor de dekking en kleur van de achtergrond aan te passen.

##### Tableau Desktop-versie 26.3 en hoger:

1. Selecteer Opmaak > Arcering.
2. Zoek in het deelvenster Arcering opmaken naar Knopinfo.
3. Selecteer het vervolgkeuzemenu Knopinfo om het kleurenpalet te openen.
4. Selecteer een kleur in het palet of selecteer Meer kleuren… voor meer opties.
5. Sleep de schuifregelaar Dekking of voer een percentage in om de transparantie aan te passen.  
      
    ![Dialoogvenster Knopinfo opmaken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltips.png)

##### Tableau Cloud en Server:

1. Selecteer Opmaak \> Werkblad.
2. Vouw het deelvenster Arcering uit en zoek Knopinfo.
3. Selecteer Knopinfo(of Vullen) om het kleurenpalet te openen.
4. Selecteer een kleur in het palet of voer een aangepaste hexadecimale code in.
5. Sleep de schuifregelaar Dekking of voer een percentage in om de transparantie aan te passen.

##### Het dialoogvenster Knopinfo bewerken:

1. Selecteer op de kaart Markeringen de optie Knopinfo of selecteer Werkblad \> Knopinfo.
2. In het dialoogvenster Knopinfo bewerken selecteert u het vervolgkeuzemenu Achtergrondarcering (pictogram van een emmer met verf) op de opmaakwerkbalk.
3. Selecteer een kleurenstaal in het palet of selecteer Meer kleuren… voor meer opties.
4. Sleep de schuifregelaar Dekking of voer een percentage in om de transparantie aan te passen.  
      
    ![Opmaakopties voor knopinfo vindt u in het dialoogvenster Knopinfo bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltipformat.png)

#### Dynamische tekstwaarden

Gebruik de vervolgkeuzelijst Invoegen bovenin het dialoogvenster om dynamische tekst toe te voegen, zoals veldwaarden, werkbladeigenschappen en meer.

Met de optie Alle velden in het menu Invoegen, worden alle veldnamen en waarden toegevoegd die in de weergave worden gebruikt.Als u de parameter Alle velden invoegt, wordt de knopinfo bijgewerkt wanneer u de weergave wijzigt.U kunt ook de optie Alle velden gebruiken om velden uit te sluiten.

#### Opdrachtknoppen

Selecteer de optie Opdrachtknoppen opnemen om opties voor filteren en weergeven van data in de knopinfo weer te geven.

Door opdrachtknoppen op te nemen, voegt u bijvoorbeeld de knoppen Alleen deze behouden, Uitsluiten en Data weergeven toe aan de knopinfo.Deze opdrachtknoppen zijn beschikbaar in Tableau Desktop en wanneer de weergave op internet is gepubliceerd of op een mobiel apparaat wordt bekeken.Door het uitvinken van Opdrachtknoppen opnemen, wordt ook de aggregatiesamenvatting verborgen als er meerdere markeringen zijn geselecteerd.

#### Selectie per categorie

Selecteer het selectievakje Selectie op categorie toestaan om markeringen in een weergave te selecteren die dezelfde waarde hebben door een discreet veld in de knopinfo te selecteren.Zie [Knopinfo](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Tooltips) voor meer informatie.

## Besturingselementen

Vanaf Tableau versie 2024.2 kunt u besturingselementen, waaronder legenda's, snelle filters, highlights en parameterbesturingselementen, afzonderlijk of allemaal tegelijk opmaken.In Tableau-versies 2024.1 en lager nemen deze besturingselementen de opmaak over die op werkbladniveau wordt toegepast.

### Besturingselementen weergeven

#### Legenda's

Er wordt automatisch een legenda weergegeven op het werkblad wanneer u markeringen codeert door ze neer te zetten op de kaarten Kleur, Vorm of Formaat.

#### Filters

Als u geen filterbesturingselement ziet, wijst u met de muis het veld in het filtervak aan, vouwt u het contextmenu uit en selecteert u Filter weergeven.

#### Highlights

Wanneer u de highlighter inschakelt, wordt deze automatisch op het werkblad weergegeven.

Zie [Datapunten in context highlighten](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight_highlighter.htm) voor meer informatie over highlighters.

#### Parameters

Als u geen parameterbesturingselement ziet, wijst u met de muis de parameter in het deelvenster Data aan, vouwt u het contextmenu uit en selecteert u Parameter weergeven.

Zie [Parameters maken](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_create.htm) voor meer informatie over parameters.

### Besturingselementen voor opmaak in Tableau Desktop

1. Vouw het contextmenu uit door in het besturingselement op de vervolgkeuzepijl rechtsboven in het vak te klikken.  
      
    ![Gehighlight pad naar het contextmenu Besturingselement.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_individualcontrol_context.png)
2. Selecteer Opmaak….
3. Selecteer Dit \[besturingselement\]... of Alle \[besturingselementen\]...
    
      
    ![Contextmenu voor parameterbesturingselementen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_individualcontrol_desktop.png)  
    
    Als u Dit \[besturingselement\]... selecteert, worden eventuele opmaakwijzigingen alleen op het geselecteerde besturingselement toegepast.Als u Alle \[besturingselementen\]... selecteert, wordt alle opmaak die u bijwerkt, toegepast op alle typen besturingselementen, zoals alle parameters.
4. Breng uw opmaakwijzigingen aan in het deelvenster Opmaak aan de linkerkant van de visualisatie. U kunt de titel en hoofdtekst opmaken, inclusief lettertype, lettertypestijl, tekst en kleur.U kunt de achtergrondarcering en de rand ook opmaken.

Opmerking: in Tableau Desktop overschrijft de opmaak van een afzonderlijk besturingselement de opmaak die op werkbladniveau is toegepast.Als u wilt dat de opmaakwijzigingen op alle elementen worden toegepast, moet u eerst de opmaak wissen die op het niveau van de afzonderlijke besturingselementen is toegepast.Sommige opmaakelementen, zoals randen, worden mogelijk niet op een werkblad weergegeven, maar wel in de visualisatie wanneer ze aan een dashboard worden toegevoegd.

### Opmaakbesturingselementen in Tableau Cloud en Tableau Server

1. Vouw het contextmenu uit door in de besturing op het pijltje omlaag rechtsboven in het vak te klikken.
2. Selecteer Opmaak.
    
    Rechts van de visualisatie wordt een deelvenster Opmaak getoond.  
      
    ![Maak afzonderlijke besturingspanelen op in Tableau Cloud.Het geselecteerde besturingselement is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_individualcontrol_cloud.png)
3. Wijzigingen worden standaard alleen toegepast op het besturingselement Geselecteerd.Als u alle typen besturingselementen voor deze weergave wilt opmaken, zoals alle filters, selecteert u Alle.
4. Wijzig uw opmaak.U kunt de tekst opmaken, inclusief lettertype, lettertypestijl, tekst en kleur. U kunt de achtergrondarcering en rand ook opmaken.U kunt de titel van het besturingselement in dit deelvenster ook weergeven of verbergen.

Let op: in Tableau Cloud hebt u toegang tot afzonderlijke opmaakopties op het werkblad. Op een dashboard zijn afzonderlijke opmaakopties niet toegankelijk.

Zie [Aanvullende containers, legenda's, kaarten en besturingselementen](https://help.tableau.com/current/pro/desktop/nl-nl/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls) voor meer informatie over het toevoegen van besturingselementen, waaronder legenda's, filters en parameterbesturingselementen, aan een werkblad.