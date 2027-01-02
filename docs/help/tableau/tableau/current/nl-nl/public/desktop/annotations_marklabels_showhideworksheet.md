---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac9b215203097803f910fa14e0f54057bbf8b1157fa9011a160ad9dabb3aca93
title: Markeringslabel weergeven, verbergen en opmaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/annotations_marklabels_showhideworksheet.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/annotations_marklabels_showhideworksheet.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4bccd47cc5f04cd465f627bfc859f74d4e85e1d67e4ae851baa29d84faf23a5
description: Show, hide, and format mark labels to display field values directly on marks in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Markeringslabel weergeven, verbergen en opmaken

U kunt labels toevoegen aan de markeringen in uw visualisatie. Labels kunnen de data weergeven die al in die markering voorkomt of er kunnen extra velden worden toegevoegd aan de Labelcontainer op de kaart Markeringen.

Labels zijn niet helemaal hetzelfde als annotaties (die meer op opmerkingen lijken dan op labels).Zie [Annotaties toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/annotations_annotations_add.htm) voor meer informatie over annotaties.

## Labels in- of uitschakelen

Om markeringslabels in een visualisatie weer te geven, voert u een van de volgende handelingen uit:

- Selecteer de knop Markeringslabel in de werkbalk.![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_label_text.png)
- Selecteer op de kaart Markeringen Label en selecteer vervolgens Markeringslabels tonen.
- Sleep een veld naar de Labelcontainer op de kaart Markeringen.
    
    **Opmerking**: als het markeringstype Tekst is (inclusief automatische tekst), kan er op de labelcontainer **Tekst** staan in plaats van **Label**.  
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/label_as_text.png)

Als u labels wilt uitschakelen, selecteert u nogmaals de knop Markeringslabel of schakelt u de optie Markeringslabels tonen uit.

### Een specifiek veld als label gebruiken

Als u niet hebt opgegeven welk veld u als label wilt gebruiken, gebruikt Tableau een standaardveld.Om een specifiek veld als label in te stellen, sleept u het gewenste veld naar de **Label**container op de kaart Markeringen.

## Wijzigen welke labels worden weergegeven

Standaard worden alle markeringen gelabeld, tenzij de labels elkaar overlappen.Overlapping kan vaak onleesbaar zijn als er te veel markeringen in de buurt zijn, maar u kunt deze desgewenst toch inschakelen.

Klik op de kaart Markeringen op **Label**.Klik de optie Labels mogen andere markeringen overlappen aan.

### **Te labelen markeringen** configureren

De sectie **Te labelen markeringen** biedt meer genuanceerde instellingen voor welke labels worden weergegeven.

Niet alle opties zijn altijd beschikbaar.Sommige opties, zoals Einden van lijn, verschijnen alleen als de structuur van de visualisatie dit ondersteunt.Het uiterlijk van het dialoogvenster verschilt afhankelijk van of u Tableau Desktop gebruikt of webbewerking in de browser.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td>Labelopties in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;Alle</td><td>Labeloptie in webbewerking:&nbsp;Min/Max</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/label_options.png" alt=""></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/label_options_webeditmaxmin.png" alt=""></td></tr></tbody></table>

Klik op de kaart Markeringen op **Label**.Selecteer een optie: 

- **(Alle)**.Label alle markeringen in de visualisatie. (Dit is de standaard.)
- **Min/Max**.Label alleen de minimum- en maximumwaarden voor een veld in de visualisatie. Bij deze instelling verschijnen er extra opties:
    - Bereik: u kunt het minimum of maximum voor de hele tabel, per deelvenster, per cel of per regel/cirkel labelen.
    - Veld: stel in van welk veld het minimum of maximum wordt gebruikt.
    - Opties: u kunt ervoor kiezen alleen het minimum of maximum of beide te labelen.
- **Einden van lijn**.Label de einden van alle lijnen.Gebruik de aanvullende Opties als u alleen het begin of einde wilt labelen.
- **Geselecteerd**.De labels verschijnen wanneer u een of meer markeringen in de visualisatie selecteert.
- **Gehighlight**.Label alleen de highlights in de weergave.Highlighting kan op verschillende manieren plaatsvinden:
    - Een lid in een legenda selecteren
    - Een markering of markeringen selecteren in de visualisatie (dit is hetzelfde gedrag als de optie Geselecteerd)
    - De Highlighter gebruiken.Zie [Datapunten in context highlighten](https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_highlighter.htm) voor meer informatie over het gebruik van de Highlighter.
- **Meest recent**.Label de meest recente markeringen in de weergave.Als er een datumveld in de weergave aanwezig is, kunt u alle markeringen labelen die overeenkomen met de meest recente datum of tijd in de weergave.Net als Min/Max heeft deze instelling een bereikoptie.

### Individuele markeringslabels tonen en verbergen

Mogelijk wilt u alleen labels voor afzonderlijke markeringen weergeven of specifieke overlappende markeringslabels verbergen.

Klik in de visualisatie met de rechtermuisknop op de markering waarvoor u een markeringslabel wilt weergeven of verbergen, selecteer Markeringslabel en selecteer vervolgens een van de volgende opties:

- Automatisch: selecteer deze optie om het label in en uit te schakelen, afhankelijk van de weergave en de instellingen in het vervolgkeuzemenu Label.
- Altijd tonen: selecteer deze optie om het markeringslabel weer te geven.
- Nooit tonen: selecteer deze optie om het markeringslabel te verbergen.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/label_marklabel_intheview.png)

Het tonen en verbergen van markeringen heeft alleen betrekking op die specifieke markering.Markeringen geven het snijpunt van specifieke dimensieleden weer.Als er dimensies aan de visualisatie worden toegevoegd of eruit worden verwijderd, veranderen de markeringen en worden de labelinstellingen opnieuw ingesteld.Dit kan ook gevolgen hebben voor markeringen die zijn gebaseerd op berekeningen waarvan de leden veranderlijk zijn, zoals TODAY().

## Markeringslabels opmaken

Er zijn verschillende opmaakopties waarmee u het uiterlijk van de labels kunt aanpassen.U kunt de tekst aanpassen, de lettertype-eigenschappen wijzigen en een uitlijning instellen.Deze opties zijn alleen beschikbaar in Tableau Desktop.

### De labeltekst bewerken

**Opmerking**: er moet een veld op de Labelcontainer staan voordat u de labeltekst kunt bewerken.

1. Klik op de kaart Markeringen op Label.
2. Klik onder **Labelweergave** in het dialoogvenster dat wordt geopend op de knop Meer opties \[![](https://help.tableau.com/tableau/current/nl-nl/public/desktop/nl-nl/Img/prep_moreoptions_icon.png)\] naast **Tekst**.
3. Bewerk de tekst.
    - U kunt aspecten van het lettertype en de uitlijning in deze teksteditor bewerken, maar voor volledigere opties kunt u het dialoogvenster Label zelf gebruiken (zie de volgende secties).
    - U kunt de knop Invoegen in de editor gebruiken om meer velden aan het label toe te voegen, maar in de vervolgkeuzelijst zijn alleen velden beschikbaar die aan de Labelcontainer zijn toegevoegd.
4. Selecteer OK.

### Het labellettertype bewerken

1. Klik op de kaart Markeringen op Label.
2. Klik onder **Labelweergave** in het dialoogvenster dat wordt geopend op de vervolgkeuzelijst **Lettertype**.Hier kunt u het volgende:
    - Selecteer een lettertype, grootte en nadruk.
    - Een kleur selecteren voor de labels:
        - Om een specifieke kleur te selecteren, klikt u op een kleur uit de opties.
        - Om labels af te stemmen op de kleur van hun markeringen, klikt u op **Kleur in overeenstemming brengen met markering**.
    - Pas de opaciteit van de labels aan door de schuifregelaar onderaan het menu te bewegen.

### De labeluitlijning bewerken

1. Klik op de kaart Markeringen op Label.
2. Klik onder **Labelweergave** in het dialoogvenster dat wordt geopend op de vervolgkeuzelijst **Uitlijning**.Hier kunt u het volgende: 
    - Lijn het label horizontaal uit (links, midden, rechts).
    - Wijzig de richting van de tekst.
    - Lijn het label verticaal uit (onder, midden, boven).
    - Zet de Terugloop op automatisch, aan of uit.

#### Markeringslabels handmatig verplaatsen

Zodra er een label aanwezig is, kunt u het naar een nieuwe positie slepen.In een gestapeld staafdiagram worden de markeringslabels bijvoorbeeld automatisch in het midden van elke staaf geplaatst.Misschien wilt u de labels echter verspreiden, zodat de langere labels elkaar niet overlappen.

Selecteer het markeringslabel en sleep het label zonder de muisknop los te laten naar de gewenste locatie.

![Zes datalabels voor punten op een lijngrafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datalabels8.png)