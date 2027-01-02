---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36839902412afa53715e2eb6ea9b7d44633fefdf535c070ed94dc6d038635a2e
title: Achtergrondkaarten selecteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9d35ae1cfb458584317b4c20512cd93298d67d11f521911bc735722dabefb47
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondkaarten selecteren

Tableau wordt geïnstalleerd met een set achtergrondkaarten waarmee u kaartweergaven kunt maken.

Standaard worden Tableau-kaarten weergegeven met een Lichte achtergrondlaag die wordt geleverd door Mapbox-kaarten.

Deze tabel beschrijft de acht achtergrondkaarten die bij Tableau worden geïnstalleerd.

| Achtergrondkaart | Beschrijving |
| --- | --- |
| Licht | Een subtiele kaart die de nadruk legt op de markeringen en tegelijkertijd geografische context biedt. Alle gebieden zonder data worden wit of lichtgrijs weergegeven. |
| Normaal | Een algemene kaart, vergelijkbaar met Licht. Landoppervlakken zonder data worden wit of lichtgrijs weergegeven, en water in het lichtblauw. |
| Donker | Een subtiele kaart die de nadruk legt op markeringen en tegelijkertijd geografische context biedt. Het omgekeerde van de Licht-kaart: gebieden zonder data worden zwart of donkergrijs weergegeven. |
| Straten | Een algemene kaart met de belangrijkste wegen en netwerken voor het openbaar vervoer. |
| Outdoors | Een algemene kaart met daarop het terrein en de natuur, waaronder waterpartijen en parken. |
| Satelliet | Een gestileerde kaart met wereldwijde satellietbeelden. |
| Offline | Een kaart die u kunt gebruiken als u niet met internet bent verbonden. Deze achtergrondkaart slaat de afbeeldingen waaruit de kaart bestaat op in een cache op uw computer. Zo worden de prestaties verbeterd en is offline toegang mogelijk. Zie het deel Offline kaarten voor meer informatie. |
| Geen | Een visualisatie die data tussen breedtegraad en lengtegraad weergeeft op een ander visualisatietype dan een kaart. |

## Uw achtergrondkaart wijzigen:

Selecteer in Tableau Kaart \> Achtergrondkaarten en vervolgens de achtergrondkaart die u wilt gebruiken.

## Uw standaardachtergrondkaart in Tableau Desktop wijzigen (functie verouderd)

> [!WARNING]
> 
> **Opmerking:** Het wijzigen van uw standaardachtergrondkaart is een oudere functie die alleen werkt met WMS-kaarten op Tableau Desktop. Wij raden u af om deze functie te gebruiken.

U kunt ervoor kiezen om uw standaardachtergrondkaart in te stellen op een Web Map Service (WMS) of een offline kaart. Zie [WMS-servers (Web Map Services) gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/maps_mapsources_wms.htm) Voor meer informatie over het gebruik van een WMS-kaart.

Om een standaard achtergrondkaart op te geven:

1. Selecteer in Tableau Desktop Kaart > Achtergrondkaarten > Mapbox-kaart toevoegen… of Offline.
2. Selecteer Kaart > Achtergrondkaarten > Instellen als standaard om de geselecteerde achtergrondkaart als standaard in te stellen.

De achtergrondkaart wordt automatisch opgeslagen als Tableau Map Source (.tmsd) en in de map Kaartbronnen van uw

Mijn Tableau-opslagplaats. Dit is nu de standaard achtergrondkaart voor alle nieuwe werkbladen.

## De offline achtergrondkaart gebruiken

U kunt data offline in een kaartweergave maken en inspecteren met de offline achtergrondkaart die bij Tableau Desktop wordt geleverd.

**Om de offline achtergrondkaart te gebruiken:**

- Selecteer in Tableau Kaart \> Achtergrondkaarten > Offline

**Opmerking**: de offline achtergrondkaart maakt gebruik van kaartafbeeldingen die op uw computer zijn opgeslagen. Deze afbeeldingen kunt u op de volgende locaties vinden:

- In Windows: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- Bij Mac: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

Er zijn echter verschillende acties waarbij Tableau een kaartafbeelding moet ophalen die mogelijk niet is opgeslagen. Als de nieuwe kaartafbeelding niet op uw computer is opgeslagen, kunt u de kaart pas laden nadat u opnieuw verbinding hebt gemaakt met de online kaart die bij Tableau wordt geleverd.

Mogelijk moet u opnieuw verbinding maken met de online kaart als u een of meer van de volgende handelingen wilt uitvoeren:

- Lagen in- of uitschakelen: als u besluit een laag in te schakelen die niet in de cache is opgeslagen, moet Tableau verbinding maken om de benodigde informatie op te halen.
- In- of uitzoomen: in- of uitzoomen op een kaart vereist verschillende kaartafbeeldingen. Als de afbeeldingen op het opgegeven zoomniveau zich niet in de cache bevinden, moet Tableau de bijgewerkte kaarten ophalen.
- Pannen: voor pannen zijn soms nieuwe kaartafbeeldingen nodig. Als u offline werkt en de benodigde kaartafbeeldingen en legenda's niet in de cache hebt opgeslagen, worden de nieuwe afbeeldingen en legenda's niet geladen.

**Om opnieuw verbinding te maken met de Tableau-kaart:**

- Selecteer in Tableau Desktop Kaart \> Achtergrondkaarten > Tableau

Opmerking: Als u een kaart instelt op Offline en vervolgens de werkmap publiceert, zal de gepubliceerde werkmap nog steeds de Offline, opgeslagen kaarten gebruiken, met alle functies en beperkingen van Offline kaarten die eerder zijn vermeld.