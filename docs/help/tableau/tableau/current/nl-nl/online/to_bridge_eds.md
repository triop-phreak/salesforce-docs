---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ffd5c6c745e36df81e711ccce6d20a76273979d8ea9e3c15623ae05d9c44a7e
title: Ingesloten databronnen gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9059de8f20f548cc5ab61bd8a848a4dfec6115d5181c6041c629fd4db1b46e6
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ingesloten databronnen gebruiken

Tableau Bridge ondersteunt ingesloten databronnen (EDS - embedded data sources) en gepubliceerde databronnen. Met EDS-ondersteuning kan bestaande inhoud waarvoor Bridge nodig is, ongewijzigd worden gemigreerd, in plaats van dat u ingesloten databronnen naar gepubliceerde databronnen moet converteren.

**Opmerking**: bij Bridge-extractvernieuwingsverbindingen die ingesloten databronnen bevatten, kunt u data uit meerdere bronnen combineren. Zie [Meerdere verbindingsscenario's](https://help.tableau.com/current/online/nl-nl/to_bridge_manage.htm).

## Overwegingen

- Bridge kan maximaal 16 live query's per client ondersteunen. Ondersteuning voor ingesloten databronnen telt mee voor het vernieuwde quotum.
- Zien [Capaciteit van de Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor informatie over welke invloed Tableau Bridge op de sitecapaciteit heeft.
- Wanneer er data in de werkmap zijn ingesloten, zijn deze uitsluitend voor de werkmap. Andere Tableau Desktop\-gebruikers kunnen er geen verbinding mee maken. U kunt planningen voor het vernieuwen van extracten instellen, net zoals u dat doet voor databronnen die worden gepubliceerd.
- Elke ingesloten databron heeft een aparte verbinding met de data. Er kunnen gevolgen zijn voor de prestaties wanneer u verbinding maakt met dubbele kopieën van data, bijvoorbeeld wanneer u verbinding maakt met dezelfde oorspronkelijke data en elke werkmap zijn eigen vernieuwingsschema heeft.
- Bestaande geplande taken worden naar Bridge gerouteerd zodra de pooltoewijzingen en de toelatingslijst voor het privénetwerk voor de databron zijn geconfigureerd. Dit komt doordat het netwerktype voor ingesloten databronnen wordt bepaald door de pooltoewijzingen en de toelatingslijst van het privénetwerk.
- Een gepubliceerde databron is doorgaans de beste optie voor langdurige extractievernieuwingstaken. Zie [De prestaties van Bridge-vernieuwingen optimaliseren](https://help.tableau.com/current/online/nl-nl/to_bridge_eds_performance.htm) voor meer informatie.
- Ingesloten extracten die met Tableau Bridge worden vernieuwd, maken gebruik van live query's. Het extract wordt geschreven op de Tableau Cloud-server in plaats van op de Tableau Bridge-clientcomputer. Houd daarom rekening met de time-out voor live query's wanneer u het gebruik van ingesloten extracten binnen uw organisatie plant. Zie [Time-outs](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm#timeout).

### Beperkingen

- Oudere Bridge-planningen worden niet ondersteund.
- De standaardpool ondersteunt geen ingesloten databronnen. U moet een pool gebruiken die is geconfigureerd. Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.
- Liveverbindingen voor bestandsdata (zoals .cvs en .xlsx) worden niet ondersteund door Bridge wanneer de verbinding een ingesloten databron is.
- Extractvernieuwingen voor ingesloten databronbestanden worden wel ondersteund op de Bridge Windows-client. U moet een geconfigureerde pool voor ingesloten databronnen gebruiken en voor het bestandspad moet de UNC-indeling worden gehanteerd. Tableau raadt aan om de bestandsgrootte te beperken tot 5 GB.
- Bestandsdata worden niet ondersteund op Bridge voor Linux voor containers.
- Werkmappen die worden gepubliceerd met de Tableau REST API, of tools die de API gebruiken (zoals de Content Migration Tool), bieden geen ondersteuning voor het vernieuwen van data via Tableau Bridge als de databronnen zijn ingesloten.
    - Deze beperking geldt ook voor werkmappen die handmatig rechtstreeks in de Tableau Cloud-webinterface worden geüpload via de optie Uploaden.
    - Voor Excel-bestanden of bestanden zonder opmaak die verwijzen naar een UNC-pad, resulteert publiceren met de REST API in een [`FAKEPATH`\-fout](https://help.salesforce.com/s/articleView?id=005232592&type=1). Deze fout treedt op omdat het op de API gebaseerde publicatieproces het lokale of netwerkbestandspad voor de Bridge-client niet correct kan oplossen.
    - Tijdelijke oplossing: om ervoor te zorgen dat ingesloten Excel-databronnen kunnen worden vernieuwd met Tableau Bridge, moet u de werkmap rechtstreeks vanuit Tableau Desktop publiceren. Als alternatief raden we aan de databron afzonderlijk naar Tableau Cloud te publiceren en vervolgens het werkblad aan die gepubliceerde databron te koppelen.

### Ingesloten databron met een liveverbinding

1. Stel pooltoewijzingen in voor de databron. Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.
2. Stel vanuit Tableau Desktop de databronverbinding in op Live.
3. Klik in het werkblad op Server \> Werkmap publiceren.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_wb.png)

5. Om de databronnen te zien die in de werkmap zijn ingesloten, klikt u op Databronnen.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_ds.png)

7. Klik op Publiceren.

Nadat de werkmap is gepubliceerd, wordt deze weergegeven met de databronnen die in de werkmap zijn opgenomen.

### Ingesloten databron met een extractverbinding

1. Stel pooltoewijzingen in voor de databron. Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.
2. Stel vanuit Tableau Desktop de databronverbinding in op Extract.
3. Klik op het werkblad en in het formulier Extract opslaan als, en geef in het formulier een naam op voor de bron van de geëxtraheerde data.
4. Klik in het werkblad op Server \> Werkmap publiceren.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_EDS_extract2.png)

6. (Optioneel) Kies in het menu Databronnen beheren of u de toegang voor vernieuwen wilt toestaan.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_EDS_extract_access.png)

8. Klik op Publiceren.

Nadat de werkmap is gepubliceerd, wordt deze weergegeven met de databronnen die in de werkmap zijn opgenomen.

### De databron bewerken

Nadat u de werkmap hebt gepubliceerd, kunt u eventueel het verbindingstype wijzigen van Live naar Extract op het tabblad Databronnen of vanuit de werkmap. U kunt ook het verbindingstype van Extract naar Live wijzigen vanuit de werkmap.

Ga als volgt te werk om het verbindingstype van Live naar Extract te wijzigen op het tabblad Databronnen:

1. Ga naar het tabblad Databronnen.
2. Selecteer Extract in het menu Acties.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_extract.png)

Het verbindingstype van Live naar Extract wijzigen vanuit de werkmap:

1. Ga naar het tabblad Weergave.
2. Klik op Werkmap bewerken.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_edit_workbook.png)

4. Klik op het tabblad Databron in de linker benedenhoek en klik vervolgens op Extract in de rechterbovenhoek.
5. Klik op Extract maken.

Wanneer een werkmapdatabron wordt gewijzigd in Extract, wordt er automatisch een taak gemaakt.

Om het verbindingstype te wijzigen van Extract naar Live, moet u de verbinding vanuit de werkmap aanbrengen. Wijzig de databron niet van Extract naar Live op het tabblad Databronnen.

1. Ga naar het tabblad Weergave.
2. Klik op Werkmap bewerken.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_edit_workbook.png)

4. Klik op het tabblad Databron in de linker benedenhoek en klik vervolgens op Live in de rechterbovenhoek.
5. Klik op Publiceren en vernieuw de werkmappagina.

### Vernieuwingstaken weergeven

Er zijn verschillende taaktypen beschikbaar die u kunt bekijken op de pagina Taken.

Voor ingesloten databronnen die Bridge gebruiken, is het taaktype Extract vernieuwen/maken. Voor gepubliceerde databronnen die de Bridge-client gebruiken, is het taaktype Bridge vernieuwen.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Opmerking**: wanneer u het verbindingstype van de gepubliceerde werkmap wijzigt van Live naar Extract, wordt er een geplande taak gemaakt. Het taaktype geeft echter niet aan dat de Bridge-client is gebruikt voor de databron om de geplande taak te vernieuwen of bij het uitvoeren van Nu vernieuwen. Het taaktype wordt weergegeven als Extract vernieuwen/maken.

### Een extract vernieuwen

U kunt data-extracten die bij de meeste clouddataproviders worden gehost, rechtstreeks in Tableau Cloud vernieuwen.

1. Meld u aan bij de Tableau Cloud-site waarop de databron is gepubliceerd.
2. Selecteer op de pagina Databronnen het pictogram Meer acties naast de databron die u wilt vernieuwen en selecteer vervolgens Extracten vernieuwen of selecteer Extracten vernieuwen in het menu.

![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_edsextract_refresh.png)

4. Als u Extract vernieuwen selecteert, wordt de vernieuwing gepland, maar wordt de vernieuwing niet onmiddellijk uitgevoerd. Om de vernieuwing uit te voeren, gaat u naar het tabblad Extractvernieuwingen, selecteert u het pictogram Meer acties (…) naast de databron en klikt u vervolgens op Nu uitvoeren.

## Andere artikelen in deze sectie