---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7099c9a5dce72b8e887f66fffd3df3a9e1934c7e3eb976bada3136f43a394c48
title: Marketo
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e22582820983e5fe7e5ebe678f260f96e14bc93c744b979dde265c1ce8ede117
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Marketo

In dit artikel wordt beschreven hoe u Tableau verbindt met Marketo en hoe u de databron instelt.

**Opmerking:** Deze connector vervangt de in [Marketo (verouderd)](#Marketo_deprecated) hieronder gedocumenteerde verouderde Marketo-connector.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- URL van REST-eindpunt
- Client-ID
- Clientgeheim

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken Marketo. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    1. Voer de URL van het REST-eindpunt in.
    2. Voer de client-ID en het clientgeheim voor OAuth in.
    3. Kies of u de Bulk Extract-API wilt gebruiken.
    4. Selecteer Aanmelden.
        
        **Opmerking:** als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Neem contact op met de database- of netwerkbeheerder als u nog steeds geen verbinding kunt maken.
2. Op de Databronpagina voert u de volgende stappen uit:
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst Database.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

Marketo (verouderd)

> [!WARNING]
> 
> **Waarschuwing:** de Marketo-connector wordt op 1 juli 2026 buiten gebruik gesteld. De connector was al verouderd vanaf release 2023.1. U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld. Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht.

**Belangrijk:** in dit onderwerp wordt een verouderde connector beschreven die in een toekomstige release buiten gebruik wordt gesteld. Zodra deze verouderde connector buiten gebruik is gesteld, wordt deze documentatie verwijderd.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Eindpunt van klantenservice
- Client-ID
- Clientgeheim

Zie het onderwerp [Aangepaste service](http://developers.marketo.com/documentation/rest/custom-service/) op de Marketo-website voor meer informatie over hoe u de aangepaste service-informatie kunt maken die u nodig hebt van Marketo om verbinding te kunnen maken.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken Marketo. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    1. Voer uw aangepaste service-eindpunt, client-ID en clientgeheim in.
    2. Selecteer Aanmelden.
    3. Selecteer Filtertype: Relatief datumbereik of Vast datumbereik en selecteer of specificeer vervolgens het bereik.
    4. Selecteer Verbinding maken om Marketo toestemming te geven om uw data veilig te delen met Tableau Desktop.  
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of Marketo-beheerder.
2. Doe het volgende op de databronpagina:
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een tabel onder Tabel en sleep deze naar de bovenkant van het canvas.
    3. Selecteer het tabblad om uw analyse te starten.  
        
        Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken. Houd er rekening mee dat Tableau Desktop alleen extracten voor Marketo ondersteunt. U kunt de data bijwerken door het extract te vernieuwen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.
        
        Het maken van extracten kan enige tijd duren, afhankelijk van de hoeveelheid opgenomen data.

### Bulk-API haalt data op voor sommige tabellen

Tableau gebruikt de bulk-API om data op te halen voor de tabellen **Alle activiteiten**, **Leads** en **Leads by List - <list name>**, waardoor het aantal API-aanroepen wordt verminderd. Zie de documentatie [Bulk Extract](https://developers.marketo.com/rest-api/bulk-extract/) op de Marketo-website voor meer informatie.

U kunt de tabellen Daily API Usage en Weekly API Usage gebruiken om uw API-gebruik te controleren.

## Versnellers gebruiken

Met een versneller kunt u snel informatieve dashboardontwerpen maken die specifiek zijn afgestemd op belangrijke bedrijfsstatistieken in Tableau Desktop en Tableau Cloud. Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm) voor meer informatie.

## De selectie van het datumbereik kan de prestaties beïnvloeden

Het is verleidelijk om zoveel mogelijk data te verzamelen wanneer u een analyse uitvoert, maar het ophalen van records uit Marketo kan tijdrovend zijn. Tableau weet niet hoeveel data een bepaald datumbereik bevat totdat de data worden opgehaald. Daarom is het verstandig om eerst het datumbereik te beperken en pas uit te breiden nadat u de prestaties hebt geëvalueerd.

Om u een globaal idee te geven van de tijd die het kost om data op te halen uit Marketo: de tests zijn uitgevoerd met een snelle verbinding. Deze tabel toont hoelang het in de testomgeving duurde om een bepaald aantal records op te halen.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aantal records</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tijdsduur voor ophalen</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 seconden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 seconden</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1.000.000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 minuten</p></td></tr></tbody></table>

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.