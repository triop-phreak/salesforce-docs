---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1707854a0fb13e0890026a785de0870093c4b63fcff5e0cc736e69be5673f8b
title: Tableau-releasepreviews
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/nl-nl/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89249d07e1a1ab7ddd048db9c1aa28d402320310189c2789f72b2ffc635625dd
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-releasepreviews

Vanaf april 2025 kunnen [cloudbeheerders](https://help.tableau.com/current/online/nl-nl/cloud_manager_admin.htm) sites voor releasepreviews maken om de functionele wijzigingen in belangrijke releases van Tableau Cloud te beoordelen voordat deze worden toegepast in productieomgevingen. In dit onderwerp worden scenario's beschreven waarin het handig is om een site voor een releasepreview te maken, bijvoorbeeld met het oog op integratietesten, compliance en gereedheid voor de release. U vindt hier ook gedetailleerde instructies over het maken van een site voor een releasepreview met Tableau Cloud Manager (TCM).

**Opmerking:** Releasepreview is alleen beschikbaar voor klanten met Tableau+. Zie [Over Tableau+ Bundle](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm) voor meer informatie.

## Aan de slag

Via een site voor releasepreview kunnen beheerders en geautoriseerde gebruikers nieuwe functies en functionele wijzigingen bekijken voordat er productie-upgrades in Tableau Cloud plaatsvinden. Deze sites worden gehost in speciale previewomgevingen voor beperkte releases en worden apart van de standaard Tableau Cloud-sites bijgewerkt. Elke previewsite die u maakt, telt mee voor de 50 sites die u als onderdeel van uw Tableau-editie hebt gekregen.

Overweeg in de volgende scenario's om een previewsite voor een release te maken:

- **Integratietesten:** test uw unieke configuraties en integraties met de komende release. Zo kunt u zich voorbereiden op de wijzigingen en eventuele noodzakelijke aanpassingen aanbrengen voordat de wijzigingen in productiesites worden doorgevoerd.
- **Compliance:** zorg ervoor dat de analysewerkwijzen en -procedures van uw organisatie voldoen aan de wettelijke normen en het interne beleid, zoals GxP en SOX.
- **Gereedheid voor de release:** krijg inzicht in de nieuwe functies en hoe deze werken, zodat u communicatie-, trainings- en implementatieplannen voor uw eindgebruikers kunt ontwikkelen.

## Communicatie over releases

Cloud- en sitebeheerders van sites voor releasepreview ontvangen twee weken vóór de release en nadat de update is voltooid meldingen in het product op de previewsite. Meldingen bevatten informatie over het voorlopige releaseschema en een link naar de Help-documentatie van Tableau Cloud.

De implementatie van releases op sites voor releasepreview verloopt afzonderlijk van het standaard releaseproces van Tableau. Sites voor releasepreview worden minimaal twee weken eerder bijgewerkt met belangrijke releases dan standaard Tableau Cloud-sites. Zie [Onderhoud van Tableau Cloud-systeem](https://help.tableau.com/current/online/nl-nl/to_maintenance_schedule.htm) voor meer informatie over de communicatie over Tableau Cloud-onderhoud en de releasefrequentie.

## Een site voor releasepreview maken

Net als andere sites in uw tenant kunnen cloudbeheerders een site voor releasepreview maken via Tableau Cloud Manager (TCM). Ga als volgt te werk om een site voor releasepreview te maken:

1. Meld u als Cloud-beheerder aan bij Tableau Cloud Manager.
2. Selecteer Nieuwe site op de pagina Sites.
3. Ga in het dialoogvenster Nieuwe site naar Sitelocatie en selecteer een locatie met het voorvoegsel 'Releasepreview' in het vervolgkeuzemenu. Bijvoorbeeld `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/release_preview_site_location.png)
4. Vul de overige velden in het dialoogvenster in en selecteer Maken.

Zie [Sites toevoegen, hernoemen, verwijderen of activeren](https://help.tableau.com/current/online/nl-nl/cloud_manager_sites.htm) voor meer informatie over het beheren van sites in TCM.

## Functiewijzigingen ontdekken met Tableau Release Navigator

U kunt het dashboard van Tableau Release Navigator gebruiken om wijzigingen te bekijken die zijn geïmplementeerd op de sites voor releasepreview. De weergegeven functies blijven zichtbaar in het dashboard totdat de wijzigingen worden doorgevoerd in productieomgevingen.

![](/tableau/current/nl-nl/online/nl-nl/Img/release_preview_navigator.png)

Ga als volgt te werk om te zien welke functies deel uitmaken van sites voor releasepreview:

1. Ga naar [Release-opmerkingen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/whatsnew_online.htm) en blader omlaag naar het dashboard Tableau-releasenavigator. Houd er rekening mee dat de ingesloten tabel er anders uit kan zien, afhankelijk van het zoomniveau van uw browser. Voor een betere weegave-ervaring kunt u het volledige dashboard bekijken op [Tableau Public](https://public.tableau.com/nl-nl/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Zoek \[Releasepreview\] aan het begin van de beschrijving van elk item om te zien welke functies beschikbaar zijn op uw previewsite. Updates van releasepreviews staan bovenaan het dashboard.
3. Als u functiespecifieke documentatie wilt bekijken, selecteert u de functie of plaatst u de muis erop. Er verschijnt knopinfo met een link naar het Help-onderwerp in Tableau Cloud.
    
    **Opmerking:** Links naar releasepreviews gebruiken een tijdelijke URL, zoals `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. In deze onderwerpen worden toekomstige functies beschreven en deze onderwerpen zijn onderhevig aan wijzigingen. Zie de actuele versie van Tableau Help voor informatie over de definitieve functie na productie-upgrades. Bijvoorbeeld `https://help.tableau.com/**current**/online/en-us/<feature_name>`.