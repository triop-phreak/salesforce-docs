---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56d5d539c6157d156b4730b7c4539348bba59af533445c95673ebf143c123705
title: Datamodel weergeven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fb185e9cb3a9f9cf49d5809abd1d6329d700dca179d00487ac7310a3ba66e26
description: Use View Data Model to understand the structure of your data source.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datamodel weergeven gebruiken om inzicht te krijgen in databronnen

Met Datamodel weergeven kunt u de structuur van uw databron bekijken in de context van de visualisatie. In plaats van heen en weer te schakelen tussen een visualisatie en het tabblad Databron om na te gaan hoe tabellen gerelateerd zijn, kunt u een dialoogvenster openen terwijl u zich op het tabblad van een werkblad bevindt. Net als met de berekeningseditor kunt u met dit dialoogvenster werken met de visualisatie terwijl deze geopend is.

## Datamodel weergeven inschakelen

U krijgt toegang tot het dialoogvenster Datamodel weergeven door het menu Werkblad te openen enDatamodel weergeven te selecteren.

- U kunt ook de sneltoets Ctrl+Shift+I (Windows) of Command+Shift+I (Mac) gebruiken.

Er verschijnt een dialoogvenster waarin het datamodel van de actieve databron wordt weergegeven als visueel hulpmiddel bij het maken van visualisaties.

![De authoring-interface van Tableau met het dialoogvenster Datamodel weergeven geopend](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdatamodel.png)

## Datamodel weergeven gebruiken

**Ongebruikte tabellen verbergen**

Als Ongebruikte tabellen verbergen is ingeschakeld en velden aan de visualisatie worden toegevoegd of hieruit worden verwijderd, wordt het diagram Datamodel weergeven automatisch bijgewerkt. Dit kan vooral handig zijn voor het [begrijpen van relaties op veldniveau in databronnen met meerdere basistabellen](https://help.tableau.com/current/public/desktop/nl-nl/%3Chttps://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_multiple_base_table s.htm#fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v>).

**Zien uit welke tabel een veld afkomstig is**

Selecteer een veld in een container om te zien hoe het datamodel de oorspronkelijke tabel highlight. Op deze afbeelding is het veld **Bus Rider** in de container Color afkomstig uit de tabel **Students**, wat te zien is aan de gloed om die tabel.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdatamodel_indicatedtable.png "Gloedeffect om de relevante tabel in het dialoogvenster Datamodel weergeven")

**Alleen-lezen**

Datamodel weergeven is alleen-lezen en biedt u geen mogelijkheid om informatie over het datamodel te inspecteren (zoals relatieclausules of instellingen voor prestatieopties voor een relatie, of de onderliggende fysieke laag van een tabel). Deze informatie is alleen beschikbaar op het tabblad Databron.

## Werken met meerdere databronnen

Met Datamodel weergeven wordt de actieve databron weergegeven. Welke databron als actief wordt beschouwd, hangt ervan af of de visualisatie een veld bevat.

- **Als het tabblad van het werkblad minstens één veld in gebruik heeft**, wordt die databron in het dialoogvenster altijd weergegeven, ongeacht de databron die is geselecteerd in het deelvenster Data.
    - Het datamodel kan niet worden weergegeven voor kubusdatabronnen of werkbladen met actieve datacombinatie.
- **Als het tabblad van het werkblad leeg is**, wordt in het dialoogvenster Datamodel de databron getoond die is geselecteerd in het deelvenster Data. U kunt schakelen tussen de databronnen en zo elk datamodel afzonderlijk bekijken.
- **Als er kaartlagen zijn** met meerdere databronnen, dan bepaalt de actieve kaartlaag welke databron actief is.

## Ongebruikte tabellen verbergen

Met de schakelfunctie Ongebruikte tabellen verbergen kunt u schakelen tussen een weergave van de volledige databron en een beknoptere versie waarmee alleen tabellen worden weergegeven die in gebruik zijn in de visualisatie. In deze context betekent _in gebruik_ dat de tabel:

- een veld in de visualisatie heeft, of
- een pass-through-tabel is die wordt gebruikt om in de visualisatie gebruikte velden te relateren die afkomstig zijn uit tabellen zonder directe relatie tussen de velden.

![Het dialoogvenster Datamodel weergeven met drie tabellen wanneer er maar twee velden in gebruik zijn in de visualisatie](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdatamodel_passthroughtable.png)

In dit geval bestaat de visualisatie uit twee velden, één veld uit de tabel Inventaris en één veld uit de tabel Subcategorie. De tabel Producten is aanwezig wanneer Ongebruikte tabellen verbergen is ingeschakeld omdat de tabellen Inventaris en Subcategorie beide aan Producten zijn gerelateerd, maar niet rechtstreeks aan elkaar. De tabel Producten is een pass-through-tabel en is vereist in het diagram Datamodel.

**Opmerking**: Ongebruikte tabellen verbergen is niet beschikbaar voor lege werkbladen.