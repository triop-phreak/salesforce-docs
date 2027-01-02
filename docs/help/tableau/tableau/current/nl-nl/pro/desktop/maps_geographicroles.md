---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 011f5ab5cf1cc306f81d5e0237757e830c83103c27d2f264a3d8f13d486f5c8c
title: Geografische velden opmaken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 927b3f85ef13e80eef9655c0ec8fd03829f7aac967bf8fd2dcef7e1dc9cbc23f
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geografische rollen toewijzen

In dit artikel wordt beschreven hoe u een geografische rol toewijst aan een veld in Tableau, zodat u deze kunt gebruiken om een kaartweergave te maken.

Een _geografische rol_ koppelt elke waarde in een veld aan een breedtegraad- en lengtegraadwaarde. Wanneer u een geografische rol toewijst aan een veld, wijst Tableau breedtegraad- en lengtegraadwaarden toe aan elke locatie in uw data op basis van de data die al zijn ingebouwd in de Tableau-toewijzingsserver.

## Een geografische rol toewijzen aan een veld

Door een geografische rol toe te wijzen op basis van het type locatie (bijvoorbeeld staat versus postcode), zorgt u ervoor dat uw data correct op uw kaartweergave worden geplot. U kunt bijvoorbeeld de geografische rol Stad toewijzen aan een veld dat een lijst met stadsnamen bevat.

Wanneer aan een veld een geografische rol wordt toegewezen, maakt Tableau een kaartweergave wanneer u het veld toevoegt aan **Details** op de kaart **Markeringen**. Met andere woorden, Tableau _geocodeert_ de informatie in dat veld.

**Om een geografische rol toe te wijzen aan een veld:**

- Klik in het deelvenster Data op het datatypepictogram naast het veld, selecteer Geografische rol en selecteer vervolgens de geografische rol die u aan het veld wilt toewijzen.

![Het menu Geografische rollen om het type geografische rol te selecteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/georoles1.png)

Wanneer u een geografische rol toewijst aan een veld, voegt Tableau twee velden toe aan het gebied Meetwaarden van het deelvenster Data: Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd).

Deze velden bevatten waarden voor breedtegraad en lengtegraad en hebben de geografische rollen Breedtegraad en Lengtegraad toegewezen gekregen. Als u dubbelklikt op elk van deze velden, voegt Tableau ze toe aan de containers Kolommen en Rijen en wordt er een kaartweergave gemaakt met behulp van de Tableau-achtergrondkaart.  
![Meetwaarden voor breedtegraad en lengtegraad gegenereerd door Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/georoles2.png)

## Typen geografische rollen in Tableau

In de volgende tabel worden de geografische rollen beschreven die beschikbaar zijn in Tableau. Veel van de rollen zijn internationaal, maar sommige zijn alleen beperkt tot de VS.

U kunt geografische rollen toewijzen aan uw velden op basis van het type geografische data dat ze bevatten. U kunt bijvoorbeeld de geografische rol Luchthaven toewijzen aan een veld dat IATA-codes (International Air Transport Association) bevat.

Als uw locatiedata niet in een van deze rollen passen, moet u mogelijk aangepaste geocodering importeren om de data op een kaart te plotten. Zie [Locaties die Tableau niet herkent geocoderen en deze op een kaart tekenen](https://help.tableau.com/current/pro/desktop/nl-nl/custom_geocoding.htm) voor meer informatie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Geografische rol</b></td><td class="BodyD-Column1-Body1"><b>Deze rol toewijzen aan een veld als dit het volgende bevat:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Luchthaven</td><td class="BodyD-Column1-Body2">Luchthavencodes van de International Air Transport Association (IATA) of de International Civil Aviation Organization (ICAO).</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Netnummer (VS)</td><td class="BodyD-Column1-Body1">Amerikaanse netnummers; alleen cijfers.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (US)</td><td class="BodyD-Column1-Body2">US Core Based Statistical Areas (CBSA), waartoe ook Metropolitan Statistical Areas (MSA) behoren, zoals gedefinieerd door het US Office of Management and Budget. CBSA/MSA-codes en -namen worden herkend.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Stad</td><td class="BodyD-Column1-Body1">Wereldwijde steden met een bevolking van 15.000 of meer. Namen zijn in het Engels (VK of VS), Frans, Duits, Spaans, Braziliaans-Portugees, Japans, Koreaans en Chinees (vereenvoudigd en traditioneel).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Congresdistrict (VS)</td><td class="BodyD-Column1-Body2">Amerikaanse congresdistricten.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Land/regio</td><td class="BodyD-Column1-Body1">Wereldwijde landen, regio's en gebieden. De namen zijn in het Engels (VK of VS), Frans (Canada en Frankrijk), Duits, Spaans, Braziliaans-Portugees, Japans, Koreaans, Chinees (vereenvoudigd en traditioneel), Zweeds, Thai en Nederlands. Tableau herkent ook FIPS 10, ISO 3166-1 alpha 2 en ISO 3166-1 alpha 3. Namen worden in verschillende vormen gebruikt, zoals lang, kort en met verschillende afkortingen.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Bestuurlijk gebied</td><td class="BodyD-Column1-Body2">Administratieve afdelingen op het tweede niveau voor bepaalde landen. Bijvoorbeeld Amerikaanse bestuurlijke gebieden, Franse departementen, Duitse Kreise, enz.<br><br><b>Opmerking:</b> De definities van administratieve afdelingen op het tweede niveau variëren per land. In Tableau zijn alle administratieve afdelingen op het tweede niveau gegeocodeerd met de geografische rol Bestuurlijk gebied. Zie de sectie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/maps_data.htm#Counties" class="xref">Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven</a> voor meer informatie.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">NUTS (Nomenclature of Territorial Units for Statistics)-codes op niveaus 1-3. Codes en namen, inclusief synoniemen, worden ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Breedtegraad</td><td class="BodyD-Column1-Body2">Breedtegraad in decimale graden. Alleen beschikbaar voor numerieke velden.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Lengtegraad</td><td class="BodyD-Column1-Body1">Lengtegraad in decimale graden. Alleen beschikbaar voor numerieke velden.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Staat/provincie</td><td class="BodyD-Column1-Body2">Wereldwijde staats-, provincie- en andere administratieve afdelingen op het eerste niveau. De namen zijn in het Engels (VK of VS), Frans, Duits, Spaans, Braziliaans-Portugees, Japans, Koreaans en Chinees (vereenvoudigd en traditioneel). <b>Opmerking:</b> Sommige namen zijn alleen in hun lokale vorm beschikbaar.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Postcode</td><td class="BodyA-Column1-Body1">Postcodes voor geselecteerde landen. Bijvoorbeeld Amerikaanse postcodes met vijf cijfers, Australische postcodes met vier cijfers, Duitse postcodes met vijf cijfers, enz. Zie de sectie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/maps_data.htm#ZIP" target="_blank" class="xref">Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven</a> voor meer informatie.</td></tr></tbody></table>

## Zie ook:

[Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven](https://help.tableau.com/current/pro/desktop/nl-nl/maps_data.htm)

[Locaties die Tableau niet herkent geocoderen en deze op een kaart tekenen](https://help.tableau.com/current/pro/desktop/nl-nl/custom_geocoding.htm)

[Geografische data combineren](https://help.tableau.com/current/pro/desktop/nl-nl/maps_customgeocode_ex_datablend.htm)

[Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/pro/desktop/nl-nl/maps_shapefiles.htm)

[Onbekende of dubbelzinnige locaties bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/maps_editlocation.htm)