---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2006a6e2707163bd04f2c64d79ba2eede80648880d8aa3b2fe9fc1cf0accc66
title: Een gebruikersfilter maken en dit beveiligen voor publicatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/publish_userfilters_create.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/publish_userfilters_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34b7ce86276fc76791cbec3adaf61f4f8bf9b0cf14e69a1add439d0ab093de1a
description: Create a user filter and secure it for publishing to implement row-level security.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een gebruikersfilter maken en dit beveiligen voor publicatie

## Vereisten

Volg de onderstaande stappen om beveiliging op rijniveau (RLS) te implementeren met een livedatabron.

Om RLS met een extract te implementeren, zijn er een aantal extra stappen en overwegingen.Zie [Vereisten voor RLS met extracten van databronnen](https://help.tableau.com/current/public/desktop/nl-nl/publish_userfilters.htm#rls-extract-req) voor meer informatie.

**Opmerking:** Zie [Overzicht van beveiligingsopties op rijniveau in Tableau](https://help.tableau.com/v2021.4/server/nl-nl/rls_options_overview.htm) voor informatie over de alternatieve methoden om RLS in Tableau te implementeren.

## Een gebruikersfilter maken en gebruikers handmatig toewijzen aan waarden

Op gebruiker gebaseerd filteren is een optie om uw databron of werkmap te beveiligen met RLS.Deze procedure is het meest geschikt voor een kleine en redelijk statische groep gebruikers of groepen, en voor slechts een klein aantal werkmappen waarvoor gebruikersfilters nodig zijn.

1. Open de werkmap in Tableau Desktop en maak verbinding met de data die u wilt filteren.
2. Navigeer naar het werkblad waarop u een filter wilt toepassen.
3. Selecteer Server > Gebruikersfilter maken.Selecteer vervolgens het veld dat u wilt gebruiken voor het filteren van de weergave, bijvoorbeeld Regio.
4. Meld u aan bij uw server of site als u daarom wordt gevraagd.
5. In het dialoogvenster Gebruikersfilter geeft u het filter een naam.In ons voorbeeld gebruiken we Regiomanagers.
6. Selecteer aan de linkerkant een gebruiker of groep en geef vervolgens aan de rechterkant aan welke waarden ze moeten kunnen zien.Herhaal dit proces voor elke gebruiker of groep en klik op OK wanneer u klaar bent met het toewijzen van gebruikers aan waarden.
    
    In dit voorbeeld is ingesteld dat Andrew Allen de regio East (oost) kan zien.
    
    ![Een dialoogvenster voor gebruikersfilters met een lijst met gebruikers en een sectie voor regioselectie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/exuserfilter4.png)
7. Nadat u het gebruikersfilter hebt gemaakt, wordt het weergegeven onder Sets in het deelvenster Data.
8. Sleep de gebruikersfilter naar de container **Filters**.Het filter wordt een contextfilter en de weergave wordt aangepast om de data weer te geven die u mag zien.
    
    ![Een Tableau-werkblad met het veld Regionale managers toegevoegd aan de kaart Filters.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/exuserfilter6.png)

### Het filter testen of verfijnen:

- Als het beeld eruitziet als een leeg canvas, moet u uzelf of een groep waarvan u lid bent, toestaan een regio te kunnen zien.Open onder Sets in het deelvenster Data het vervolgkeuzemenu van het gebruikersfilter en selecteer vervolgens Set bewerken.
- Als u een voorbeeld wilt zien van hoe het filter werkt in de gepubliceerde weergave, opent u in de rechterbenedenhoek van de werkmap het menu **Filteren als gebruiker** en selecteert u de gebruiker of groep in de lijst.
    
    **Opmerking:** De voorbeeldweergave is niet beschikbaar als de werkmap verbinding maakt met een gepubliceerde databron.
- Om terug te keren naar het bekijken van de werkmap als uzelf, klikt u in de rechterbovenhoek van het menu Filteren als gebruiker op Opnieuw instellen.
- Zie [Geselecteerde veldwaarden van de ene gebruiker naar de andere kopiëren](#copy-selection) als u de toewijzingsselecties die u voor een gebruiker of groep hebt ingesteld naar een andere wilt kopiëren (in plaats van dezelfde instellingen handmatig toe te wijzen).

**Bekende beperkingen**

Als u Tableau Desktop en een gepubliceerde databron gebruikt, houd er dan rekening mee dat berekeningen die zowel een LOD-expressie als een gebruikersfunctie bevatten, niet correct kunnen worden berekend in Tableau Desktop.Deze berekeningen worden weergegeven in de gepubliceerde databron, maar de berekening wordt verwijderd wanneer er een werkmap wordt gemaakt met gebruik van die databron.

> [!IMPORTANT]
> 
> Belangrijk: Wanneer u de werkmap publiceert, moet u aanvullende stappen ondernemen om ervoor te zorgen dat gebruikers de werkmap niet kunnen bewerken en het filter niet kunnen verwijderen.Zie [Gebruikersfilters op gepubliceerde inhoud beveiligen](#publish-user-filters) voor meer informatie.

## Een dynamisch filter maken met behulp van een beveiligingsveld in de data

De onderstaande stappen zijn gebaseerd op de volgende weergave, die de jaarlijkse verkoopprestaties van een lijst met regiomanagers weergeeft.

![Een staafdiagram waarin de verkoopcijfers per manager en per jaar worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filterfunctions1.png)

Zoals beschreven in [Toegang beperken op datarijniveau](https://help.tableau.com/current/public/desktop/nl-nl/publish_userfilters.htm#how-user-filters-work) vereist deze aanpak dat de database het veld bevat dat u wilt gebruiken voor het filteren.

In dit voorbeeld bevatten de data een _referentietabel_ genaamd Personen, die twee kolommen bevat: Regio en Manager.Namen in het veld Manager komen overeen met gebruikersnamen in Tableau Cloud of Tableau Server en we gebruiken dit veld om te filteren.

U kunt de Superstore-data die bij Tableau Desktop worden geleverd, gebruiken om dit voorbeeld te volgen, hoewel de velden en waarden niet exact overeenkomen.

### Verbinding maken met de data en het gebruikersfilter instellen

1. Open de werkmap in Tableau Desktop en maak verbinding met de data die u wilt filteren.In dit voorbeeld gebruiken we een tabel met de naam Orders.
2. Dubbelklik op de tabel Orders om het join-canvas te openen.Voeg de referentietabel (Personen) toe met een left join.Maak voor dit voorbeeld een join naar het veld Regio.
3. Op het werkblad selecteert u Analyse > Berekend veld maken en maakt u het volgende veld aan met de naam Gebruiker is een manager.
    
    `USERNAME() = [Manager]`
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/userfilter-calc-field.png)
    
    Deze berekening retourneert TRUE als de gebruikersnaam van de persoon die is aangemeld bij de server voorkomt in de kolom Manager van de tabel Personen.
4. Voeg het veld Gebruiker is een manager toe aan de container Filters.
5. Selecteer in het dialoogvenster FilterTrue (Waar) en klik vervolgens op OK.
    
    Hiermee stelt u het filter zo in dat alleen personen die managers zijn de data in de weergave kunnen zien.Als u niet in het veld Manager staat, ziet uw weergave tijdens het ontwerpen er mogelijk uit als een leeg canvas.
6. Bekijk hoe de weergave er voor een bepaalde persoon uitziet door rechtsonder het menu Filteren als gebruiker te openen en iemand te selecteren die een manager is.

> [!IMPORTANT]
> 
> **Belangrijk**: Net als bij een handmatig gebruikersfilter moet u de stappen in [Gebruikersfilters op gepubliceerde inhoud beveiligen](#publish-user-filters) ondernemen.

## Een databron filteren

In plaats van gebruikersfilters en speciale machtigingen voor elke gepubliceerde werkmap te onderhouden, kunt u een databron filteren en de databron vervolgens publiceren om deze beschikbaar te maken als een gedeeld, één-op-veel-hulpmiddel voor iedereen die de data gebruikt.

Deze procedure is gebaseerd op de dynamische filterbenadering die in dit onderwerp is beschreven.

1. Voltooi de stappen in [Een dynamisch filter maken met behulp van een beveiligingsveld in de data](#dynamic).
2. Selecteer linksonder in Tableau Desktop het tabblad Databron.
3. Klik rechtsboven op de pagina Databron, onder Filter, op Toevoegen.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filter_datasource1.png)
4. Klik in het dialoogvenster Databronfilters bewerken op Toevoegen, voeg het berekende veld toe dat u voor het dynamische filter (Gebruiker is een manager) hebt gemaakt, en stel het filter in op True (Waar).Klik op OK totdat u terug bent bij de pagina Databron.

### Algemene filters en databronfilters

Wanneer u een databronfilter maakt, worden alle algemene filters die de betreffende databron gebruiken automatisch weergegeven in het dialoogvenster Databronfilters bewerken om het gemakkelijk te maken om een algemeen filter te bevorderen tot databronfilter.Om het algemene filter te bevorderen tot databronfilter, klikt u op OK.

![Het dialoogvenster Databronfilters bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/global_filter_dsfilter_autopromote.png)

Als u een algemeen filter bevordert tot databronfilter is dat algemene filter niet langer zichtbaar in de werkbladen van de werkmap (omdat het een databronfilter wordt).

**Opmerking**: Houd er rekening mee dat u geen algemeen filter hoeft te selecteren in het dialoogvenster Databronfilters bewerken om het te bevorderen.Wanneer u klikt op OK, worden alle algemene filters in de lijst bevorderd.Om te voorkomen dat een algemeen filter wordt bevorderd tot een databronfilter, selecteert u het algemene filter in het dialoogvenster Databronfilters bewerken en klikt u op Verwijderen.  

## Gebruikersfilters op gepubliceerde inhoud beveiligen

Wanneer u een werkmap of databron met gebruikersfilters publiceert, moet u machtigingen instellen om ervoor te zorgen dat gebruikers die uw werkmap openen of verbinding maken met uw Tableau Server-databron, het filter niet kunnen verwijderen en zo toegang krijgen tot alle data.

**Opmerkingen**

- Voordat u gaat publiceren, raden we aan uw Tableau-beheerder te vragen of uw organisatie bepaalde beleidsregels heeft, met name met betrekking tot het instellen van machtigingen.Zie ook [Machtigingen instellen terwijl u een databron of werkmap publiceert](https://help.tableau.com/current/public/desktop/nl-nl/publish_workbooks_permissions_add.htm).
- Deze informatie is van toepassing op het publiceren van databronnen met liveverbindingen en extracten waarvan de data als meerdere tabellen zijn opgeslagen.

**Instellingen voor machtigingen**

Om gebruikersfilters te beveiligen, moeten de hieronder genoemde opties op Weigeren worden ingesteld. Dit kan tijdens het publiceren worden gedaan, of daarna, op de server.

<table class="simple-table"><colgroup><col><col></colgroup><thead><tr><th>Werkmappen</th><th>Databronnen</th></tr></thead><tbody><tr><td><ul><li>Webbewerking</li><li>Een kopie downloaden/opslaan</li><li>Machtigingen instellen</li></ul></td><td><ul><li>Opslaan</li><li>Downloaden</li><li>Machtigingen instellen</li></ul></td></tr></tbody></table>

## Geselecteerde veldwaarden van de ene gebruiker naar de andere kopiëren

Wanneer u handmatig een gebruikersfilter maakt, wilt u mogelijk, nadat u een gebruiker of groep aan datawaarden (leden) hebt toegewezen, een andere gebruiker of groep op dezelfde manier toewijzen. U kunt dit doen door de instellingen te kopiëren en te plakken.

1. Selecteer in het deelvenster Data onder Sets een gebruikersfilter.Klik op de vervolgkeuzepijl en selecteer Set bewerken.
2. Selecteer in het dialoogvenster Gebruikersfilter de gebruiker of groep waarnaar u de instellingen van een andere gebruiker of groep wilt plakken.
3. Klik op Kopiëren van en selecteer de gebruiker of groep waarvan u de instellingen wilt kopiëren.
    
    ![Een dialoogvenster met een lijst met gebruikers waarop een filter is toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/userfilter8.png)