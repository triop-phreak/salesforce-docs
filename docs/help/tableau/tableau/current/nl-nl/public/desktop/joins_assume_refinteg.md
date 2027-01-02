---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0d22e7b001da12547f1d2fa3b9dd377376a381d4b1e828c4e78307d26a144d
title: Referentiële integriteit aannemen voor joins
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fc52c852703d480309d789c5011d5481aa575b1fa607fc6837583fbc096dfd5
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Referentiële integriteit aannemen voor joins

In sommige gevallen kunt u de queryprestaties voor joins verbeteren door de optie voor Referentiële integriteit aannemen te selecteren in het menu Data. Wanneer u deze optie gebruikt, neemt Tableau de tabel waarvoor een join is gemaakt alleen op in de query als er specifiek naar wordt verwezen door velden in de weergave.

![Datamenu met de optie om referentiële integriteit aan te nemen gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/joins_assumerefinteg.png)

Deze instelling is geschikt als u weet dat uw data referentiële integriteit hebben (zie de definitie hieronder), maar uw database referentiële integriteit niet afdwingt of niet kan afdwingen. Als u de mogelijkheid hebt om referentiële integriteit in uw database te configureren, is dat een betere optie dan deze instelling, omdat het de prestaties in zowel de database als in Tableau kan verbeteren. De optie Referentiële integriteit aannemen in Tableau kan alleen de prestaties aan de kant van Tableau beïnvloeden. Als uw data geen referentiële integriteit hebben en u deze instelling inschakelt, zijn de queryresultaten mogelijk niet betrouwbaar.

Om te begrijpen wat referentiële integriteit is, kunt u zich voorstellen dat u verbinding maakt met verkoopdata die uit twee tabellen bestaan: Verkoop en Productcatalogus. Deze twee tabellen worden hieronder weergegeven:

<table><colgroup></colgroup><tbody><tr><td><p><b>Verkoop</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product-ID (refererende sleutel)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verkoopbedrag</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Transactiedatum</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1-10-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2-10-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30-9-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21-8-2012</td></tr></tbody></table></td><td><p><b>Productcatalogus</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product-ID (primaire sleutel)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Productnaam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10inch-tablet</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Smartphone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bureaulamp</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Memorystick</td></tr></tbody></table></td></tr></tbody></table>

Omdat alle verkochte producten in de Productcatalogus vermeld moeten staan, heeft elke rij in de tabel Verkoop een overeenkomstige rij in de tabel Productcatalogus. Wanneer u een join van deze twee tabellen maakt op basis van de Product-ID, krijgt u een tabel die er als volgt uitziet:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Productnaam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verkoopbedrag</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Transactiedatum</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10inch-tablet</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1-10-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10inch-tablet</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2-10-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smartphone</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30-9-2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bureaulamp</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21-8-2012</td></tr></tbody></table>

Stel dat u een weergave maakt om het verkoopbedrag per regio te bekijken. Als u het veld Verkoopbedrag naar de weergave sleept, kan dit standaard een query opleveren die er als volgt uitziet:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

Door Referentiële integriteit aannemen te selecteren, vertelt u Tableau dat de tabellen waarvoor een join is gemaakt, referentiële integriteit hebben. Met andere woorden, u bevestigt dat de tabel Verkoop altijd een overeenkomstige rij in de tabel Productcatalogus heeft. Omdat dat waar is, heeft Tableau geen informatie uit de tabel Productcatalogus nodig om deze resultaten te retourneren. Wanneer u het veld Verkoopbedrag naar de weergave sleept, kan Tableau de query vereenvoudigen tot:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

Deze vereenvoudigde query kan vaak sneller resultaten opleveren omdat de join-bewerking wordt verwijderd. Deze optie heeft alleen invloed op binnenste joins en niet op databronnen met één enkele tabel.