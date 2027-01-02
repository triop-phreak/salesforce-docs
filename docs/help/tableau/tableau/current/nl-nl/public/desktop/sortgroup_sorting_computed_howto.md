---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 808be864a411ed6c9a26d0b07ccf9cec1e28f69c481b405998c8f592017f9406
title: Data sorteren in een visualisatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/sortgroup_sorting_computed_howto.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sorting_computed_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b37d52bd920d3807c1e5e3f5fb64e9cd31b887d2ed8e9fba01e030edf1e15d6
description: Sort data in a Tableau visualization using axis, header, or toolbar options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data sorteren in een visualisatie

U kunt op veel manieren data sorteren in Tableau.Wanneer u een visualisatie bekijkt, kunt u met één klik op een as, koptekst of veldlabel data sorteren.In de auteursomgeving zijn aanvullende sorteeropties beschikbaar, zoals handmatig sorteren in kopteksten en legenda's, via de sorteerpictogrammen op de werkbalk of via het sorteermenu.

> [!TIP]
> 
> als u alles zelf wilt verkennen, downloadt u de [werkmap](https:\\mkt.tableau.com\Help\Sorting.twbx) die is gebruikt in deze voorbeelden. (Hiervoor is Tableau Desktop vereist.)

## Snel sorteren vanaf een as, koptekst of veldlabel

U kunt op meerdere manieren met sorteerknoppen in één klik een visualisatie sorteren.

In alle gevallen sorteert u met **één** klik in aflopende volgorde, met **twee** klikken in oplopende volgorde en met **drie** klikken wordt de sortering gewist.

![Locaties van sorteerpictogrammen in een visualisatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_quicksorticons.png)

Sorteerpictogrammen die worden weergegeven op een veldlabel (Tint), een koptekst (Lichtgroen) of een as (Statistiek A)

De sortering wordt bijgewerkt als de onderliggende data veranderen.

### Sorteren vanaf een as

1. Beweeg de muisaanwijzer over een numerieke as om het sorteerpictogram weer te geven.
2. Klik op het pictogram om te sorteren.

![Sorteren vanaf een as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_fromaxis.png)

Sorteren: kleur wordt binnen elke kleurtint gesorteerd in aflopende volgorde van meetwaarde A

Hier wordt de sortering toegepast op **Kleur** (de rijen worden gesorteerd) op basis van de waarden voor **Statistiek A**. Als er hiërarchische dimensies zijn zoals Tint > Kleur, wordt de sortering toegepast op de binnenste dimensie.In dit voorbeeld wordt **Kleur** gesorteerd binnen **Kleurtint**.Donkermagenta kan niet naar boven in de visualisatie worden gesorteerd, omdat het in het deelvenster voor de kleurtint Paars moet blijven.

### Sorteren vanuit een koptekst

1. Beweeg de muisaanwijzer over een koptekst om het sorteerpictogram weer te geven.U kunt ook op een koptekst klikken om de bijbehorende knopinfo met sorteeropties weer te geven.
2. Klik op het pictogram om te sorteren.

![Sorteren vanuit een koptekst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_fromheader.png)

Sorteren: materialen worden gerangschikt in aflopende volgorde van meetwaarde B voor Groen.

Deze sortering wordt toegepast op **Materiaal** (de volgorde van de kolommen Verf, Stof en Papier wordt gesorteerd) op basis van de Statistiek B-waarden voor Groen, aangezien die koptekst werd gebruikt voor de sortering.

### Sorteren vanaf een veldlabel

1. Beweeg de muisaanwijzer over een veldlabel om het sorteerpictogram weer te geven.
    
    Het sorteerpictogram voor een veldlabel verschilt enigszins van dat voor een koptekst of as.De standaardoptie is alfabetisch sorteren, maar er is ook een menu waarin u kunt kiezen om te sorteren op een veld in de weergave.
    
    ![Sorteren vanuit een veldlabelmenu.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_fieldlabelmenu.png)
2. Klik op het A-Z-pictogram ![Een pictogram met een A gestapeld op een Z, met een pijl-omlaag naast de letters](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_sort_az.png) om alfabetisch te sorteren.Of klik op het menu om een veld te selecteren waarop u wilt sorteren.Het pictogram verandert in het staafpictogram en u kunt klikken om te sorteren.

![Sorteren vanaf een veldlabel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_fromfieldlabel.png)

Sorteren: kleurtinten worden in aflopende volgorde gerangschikt op meetwaarde B.

De sortering wordt hier toegepast op de buitenste dimensie (Kleurtint) op basis van de totale Statistiek B. (Statistiek B wordt geaggregeerd voor alle kleuren binnen elke kleurtint en die gecombineerde waarde is hoe Kleurtint wordt gesorteerd.Daarom komt Paars eerst, dan Groen en vervolgens Blauw.)

### Ontbrekende sorteerpictogrammen

Als de sorteerpictogrammen niet worden weergegeven, is deze functionaliteit mogelijk uitgeschakeld of is het niet mogelijk om de weergave te sorteren.Sorteerpictogrammen zijn niet beschikbaar op de assen in spreidingsdiagrammen of voor tabelberekeningen.Zo kunnen spreidingsdiagrammen bijvoorbeeld niet worden gesorteerd op basis van een numerieke as, omdat de posities van de markeringen volledig worden bepaald door de data.

## Sorteeropties tijdens het maken van inhoud

In een auteursomgeving zijn extra opties beschikbaar.

### Sorteren vanaf de werkbalk

1. Selecteer de dimensie die u wilt sorteren.
    
    Als u geen veld selecteert voordat u sorteert, is het standaardgedrag om de diepste dimensie te sorteren.
2. Selecteer de gewenste sorteerknop (oplopend of aflopend) in de werkbalk.

![Rijen sorteren vanaf de werkbalk.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_fromtoolbar.gif)

In dit voorbeeld wordt de sortering toegepast op **Kleurtint**, tenzij het veld **Materiaal** is geselecteerd voordat er wordt gesorteerd.De werkbalksortering is ook van toepassing op de meest linkse statistiek, in dit geval Statistiek B. Als u op Statistiek A wilt sorteren, moet u eerst de Statistiekvolgorde in de container Kolommen omkeren of een andere sorteermethode gebruiken.In dit voorbeeld kunt u zien wat het effect is als u op Materiaal sorteert.De kleurtint is uit de weergave verwijderd.

### Sorteren door slepen en neerzetten

Als u handmatig wilt sorteren, selecteert u een koptekst in een visualisatie of in een legenda en sleept u deze naar de juiste locatie. Een dikke zwarte lijn geeft aan waar u de koptekst moet neerzetten.

![Sorteren in een legenda door te slepen en neer te zetten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_legend.png)

**Opmerking**: als u op een legenda sorteert, verandert ook de volgorde van de markeringen en niet alleen de manier waarop de legenda wordt weergegeven.Wat het onderste item is in de legenda, wordt de onderste markering in de visualisatie. Dit betekent: het dichtstbij de as of koptekst of eronder in spreidingsdiagrammen en andere visualisatietypen die overlappende markeringen kunnen hebben.

### Specifieke velden in de visualisatie sorteren

Tableau gebruikt de huidige ICU-bibliotheek (International Components for Unicode) om de sorteervolgorde te bepalen.U kunt de sortering aanpassen met behulp van het menu Sorteren voor specifieke velden.(Het menu Sorteren is niet beschikbaar voor continue meetwaarden.)

1. Klik met de rechtermuisknop (Windows) of Control-klik (Mac) op het veld dat u wilt sorteren en selecteer Sorteren.
2. Selecteer een optie voor Sorteren op en configureer het gedrag ervan:

- Volgorde van databron: hiermee wordt gesorteerd op basis van de wijze waarop de data in de databron zijn gesorteerd.Voor relationele databronnen is dit doorgaans de natuurlijke sorteervolgorde.Natuurlijke sorteervolgorde is een alfabetische sortering waarbij meercijferige getallen als één teken worden behandeld.Bij natuurlijke sortering wordt bijvoorbeeld 2 vóór 19 geplaatst, omdat 2 minder is dan 19. Bij alfabetische sortering wordt 19 echter vóór 2 geplaatst, omdat 1 minder is dan 2.
    
    Als u een multidimensionale kubusdatabron gebruikt, wordt de volgorde van de databronnen gedefinieerd in de hiërarchische volgorde van de leden binnen een dimensie.
- Alfabetisch: hiermee worden de data op alfabetische volgorde gesorteerd.Bij deze sortering wordt rekening gehouden met hoofdletters en kleine letters, wordt \[A-Z\] vóór \[a-z\] gesorteerd en worden cijfers afzonderlijk behandeld (dat wil zeggen dat 19 vóór 2 komt).
    
    Als u een sortering wilt maken die niet hoofdlettergevoelig is, maakt u een berekend veld met behulp van de functies UPPER() of LOWER() om variatie in het hoofdlettergebruik te verwijderen.Zie [Tekenreeksfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_string.htm) voor meer informatie.
- Veld: hiermee kunt u de veldwaarde opgeven die wordt gebruikt om de sorteervolgorde te bepalen.Het veld hoeft niet te worden gebruikt in de visualisatie.U kunt ook een aggregatie voor het sorteerveld selecteren.De beschikbare aggregatieopties zijn afhankelijk van het veldtype.
- Handmatig: hiermee kunt u een waarde selecteren en naar de gewenste positie verplaatsen. U kunt dit doen door de waarde in de lijst te verslepen of door de pijlen aan de rechterkant te gebruiken.
- Genest: hiermee kunt u de veldwaarde selecteren die wordt gebruikt om de sorteervolgorde te bepalen.Het veld hoeft niet te worden gebruikt in de visualisatie.U kunt ook een aggregatie voor het sorteerveld selecteren.De beschikbare aggregatieopties zijn afhankelijk van het veldtype.

## Geneste sorteringen

Wanneer de waarden die moeten worden gesorteerd in meerdere deelvensters voorkomen, zijn er twee manieren om te sorteren: genest en niet-genest (of vergelijkend).In de volgende afbeelding worden alle drie de waarden voor **Kleurtint** vermeld bij alle drie de **Materialen**.Bij geneste sortering worden waarden per deelvenster onafhankelijk van elkaar beschouwd, en niet als samengevoegde waarden voor alle deelvensters.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Genest</td><td>Niet-genest</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/sort_nested.png" alt="Een geneste sortering."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/sort_nonested.png" alt="Een niet-geneste sortering."></td></tr><tr><td><p>Bij een geneste sortering wordt elk deelvenster onafhankelijk bekeken en worden de rijen per deelvenster gesorteerd.</p><p>Na de sortering staat Paars boven Groen voor Stof en Papier, maar onder Groen voor Verf.</p></td><td><p>Bij een niet-geneste sortering wordt de waarde over alle deelvensters bekeken en geldt per deelvenster dezelfde volgorde van waarden.</p><p>Paars staat voor alle materialen boven Groen, omdat de waarde voor Paars in totaal groter is dan Groen.</p></td></tr><tr><td>Geneste sorteringen zien er correct uit binnen de context van het deelvenster, maar geven geen geaggregeerde informatie over de manier waarop de waarden zich in z'n totaliteit verhouden.</td><td>Niet-geneste sorteringen lijken in een afzonderlijk deelvenster misschien niet correct, maar geven wel consistent weer hoe de geaggregeerde waarden zich over het geheel genomen tot elkaar verhouden.</td></tr><tr><td>Sorteren vanaf een as leidt standaard tot een geneste sortering.</td><td>Sorteren vanaf een veldlabel leidt standaard tot een niet-geneste sortering.</td></tr></tbody></table>

**Opmerking**: wanneer u een geneste sortering uitvoert, wordt de sortering overgenomen wanneer u door de verschillende dimensies heen gaat.Een geneste sortering op Kleurtint wordt bijvoorbeeld ook toegepast op Kleur.

Als een dimensie in dezelfde container is geplaatst als een meetwaarde, heeft die meetwaarde een as in de weergave voor elke waarde van de dimensie.Met het pictogram voor sorteren vanaf een as wordt een geneste sortering gegenereerd die specifiek is voor die waarde.

![Een geneste as-sortering.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_nestedaxes.png)

In dit scenario wordt een extra veld toegevoegd aan het dialoogvenster van het sorteermenu voor de gesorteerde dimensie.Als u wilt voorkomen dat de sortering op basis van deze waarde wordt opgesplitst, heft u de selectie van het selectievakje Filteren op.

![Een genest sorteringsfilter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_nestedfilterby.png)

## Inzicht in 'onjuiste' sorteringen

Het is gemakkelijk om te veronderstellen dat een weergave verkeerd is gesorteerd, wanneer de sorteerlogica in feite niet duidelijk is.Een weergave met een geneste sortering, terwijl een niet-geneste sortering wordt verwacht (of andersom), kan als onjuist worden beschouwd.Sorteren wanneer er meerdere deelvensters zijn, kan er ook toe leiden dat de resultaten ongesorteerd lijken.

Deze weergave lijkt bijvoorbeeld niet-gesorteerd, terwijl deze in werkelijkheid is gesorteerd op kleurtint op basis van meetwaarde A.

![Een weergave gesorteerd op tint.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_incorrect1.png)

Door de weergave te vereenvoudigen, wordt het sorteren inzichtelijker.

![Een vereenvoudigde weergave, gesorteerd op tint.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_incorrect2.png)

Door met de muisaanwijzer over de sorteerpictogrammen te bewegen, wordt de beschrijving van de sortering weergegeven. U kunt ook de weergave tijdelijk vereenvoudigen, zodat duidelijk wordt wat er gebeurt.

## Sorteringen wissen

U kunt data uit veel verschillende delen van een weergave sorteren.Soms kan het nuttig zijn om alle sorteringen in één keer te wissen.

Als u de sortering voor een specifiek veld wilt verwijderen, klikt u met de rechtermuisknop om het menu te openen en selecteert u Sortering wissen.

Als u alle sorteringen in de weergave wilt verwijderen, opent u het menu naast het pictogram voor het wissen van bladen op de werkbalk en selecteert u Sorteringen wissen.U kunt ook in het menu Werkblad klikken op Wissen > Sorteringen.

## Sorteren onmogelijk maken

Als auteur kunt u de sorteerpictogrammen in gepubliceerde inhoud uitschakelen.Dit kan handig zijn om de huidige sortering te behouden zoals u deze hebt gemaakt.Ga naar het menu Werkblad en deselecteer de optie Sorteerbesturingselementen tonen.De sorteerpictogrammen worden dan niet weergegeven wanneer een gebruiker van de weergave de muisaanwijzer over een as, koptekst of veldlabel beweegt.

Als u veldlabels, kopteksten of de as verbergt, worden ook de sorteerpictogrammen verwijderd.