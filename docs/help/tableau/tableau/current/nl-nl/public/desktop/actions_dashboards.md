---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96fc9a9a4814d9262c90e8ccc5776e1babc21d190fe05d6169ee25012b7ea090
title: Acties en dashboards
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07178941935a9192acaedecb7a89ee46b4ac1e9e2cc04571fe0cb92113d18e24
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties en dashboards

Omdat een dashboard meerdere weergaven kan bevatten, kan één enkele filter- of highlightactie grote impact hebben.Dashboards kunnen ook webpagina-objecten bevatten, die u kunt targeten met interactieve URL-acties.

## Eén weergave gebruiken om andere weergaven in een dashboard te filteren

Stel u voor dat u een dashboard hebt dat drie weergaven over de winstgevendheid bevat: een kaart, een staafdiagram en een tabel met klantnamen.U kunt een filteractie gebruiken om een van de weergaven in uw dashboard, zoals de kaart, bepalend te maken voor de filteractie.Wanneer gebruikers een regio op de kaart selecteren, worden de data in de andere weergaven gefilterd zodat ze alleen betrekking hebben op die regio.

1. Selecteer op het dashboard de weergave die u als filter wilt gebruiken.
2. Selecteer Gebruiken als filter in het snelkoppelingsmenu van de weergave.U kunt dezelfde actie uitvoeren door op het pictogram Gebruiken als filter ![Een filterpictogram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/action_dashboards3.png) te klikken.

![Een kaart van het noordoosten van de Verenigde Staten in Tableau, waarbij de staten zijn aangegeven in blauw en oranje, met de optie om dit als filter te gebruiken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/action_dashboards4.png)

U kunt ook filteracties gebruiken om de data in een dashboard te filteren als de data afkomstig zijn uit meerdere databronnen.Zie [Filtering Across Multiple Data Sources Using a Parameter](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=nl-nl) in de Tableau-knowledgebase voor meer informatie.

Zie [Filteracties](https://help.tableau.com/current/public/desktop/nl-nl/actions_filter.htm) voor meer informatie over filteracties.

## Meerdere weergaven gebruiken om andere weergaven in een dashboard te filteren

Net zoals u één weergave kunt gebruiken om andere weergaven in een dashboard te filteren, kunt u ook meerdere weergaven als filter gebruiken.De truc is om deze weergaven niet alleen als filters te gebruiken, maar ook om te voorkomen dat deze zelf gefilterd worden.

1. Maak of open een dashboard met minstens drie weergaven.
    
    ![Een kaart van de Verenigde Staten geeft de totale winst per staat weer, terwijl een tabel de 25 grootste klanten op basis van winst weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_multifilter1.png)
2. Selecteer de eerste weergave die u als filter wilt gebruiken (zoals een kaart) en selecteer Gebruiken als filter in het snelkoppelingsmenu.
    
    ![Een lijst met opties voor een kaartlaag in een dashboard, inclusief de opties die u kunt gebruiken als filter, pagina-instelling en weergavewerkbalk.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_multifilter2.png)
3. Open het snelkoppelingsmenu van dezelfde weergave weer en selecteer Acties negeren.Dit zorgt ervoor dat andere filteracties, inclusief de actie die u nu gaat maken, geen invloed hebben op deze weergave.
    
    ![Een lijst met opties voor een kaart in een dashboard, inclusief de opties die u kunt gebruiken als filter, pagina-instelling en weergavewerkbalk, waarbij 'Acties negeren' is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_multifilter3.png)
4. Herhaal stap 2 en 3 voor eventuele andere weergaven die u als filter wilt gebruiken.

Door markeringen te selecteren in deze bepalende weergaven, worden data in een of meer detailweergaven gefilterd zonder andere bepalende weergaven te beïnvloeden.

![Er wordt een dashboard weergegeven met een kaart van de Verenigde Staten waarbij Illinois is gehighlight, en een tekstvak met klantgegevens, gefilterd op die staat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_multifilter4.png)

## Tussen weergaven, dashboards of story's navigeren

Met de actie Ga naar blad kunnen gebruikers overschakelen op een gerelateerd blad door een markering of item in het knopinfomenu te selecteren.

**Opmerking:** als u rechtstreekse navigatie tussen dashboards mogelijk wilt maken, zonder dat gebruikers met data hoeven te werken, kunt u ook [het navigatieobject](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_create.htm#Add_objects) overwegen.

1. Selecteer Dashboard > Acties op uw dashboard.
2. Klik in het dialoogvenster Acties op Actie toevoegen en selecteer Ga naar blad.
    
    ![Dialoogvenster Acties met de optie Ga naar blad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/go-to-sheet-action-1.png)
3. Geef een naam op voor de actie.(Als u ervoor kiest de actie uit te voeren met behulp van een knopinfomenu, is de naam die u hier opgeeft de naam die in de knopinfo wordt getoond.)
    
    ![Dialoogvenster met optie voor het toevoegen van bladnavigatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/go-to-sheet-action.png)
4. Selecteer een bronblad dat de actie zal starten.
5. Geef op hoe mensen die uw dashboard bekijken, de actie zullen uitvoeren.Selecteren of Menu zijn de beste opties voor een navigatieactie.
    
    Als u Selecteren kiest, kunt u Alleen enkele selectie selecteren, zodat gebruikers niet uit de weergave navigeren als er meerdere markeringen zijn geselecteerd.
6. Als doelblad selecteert u de navigatiebestemming die verschijnt wanneer gebruikers op markeringen of items in het knopinfomenu op het bronblad klikken.Klik vervolgens op OK.

## Een webpagina interactief weergeven in een dashboard (Maken in Tableau Desktop)

Als u informatie van internet interactief wilt weergeven in een dashboard, kunt u een URL-actie met een webpaginaobject gebruiken.Stel bijvoorbeeld dat u een dashboard hebt dat de winst per land weergeeft.Naast het tonen van de winstdata in uw dashboard, wilt u ook aanvullende informatie van een website tonen over de landen.

**Tip:** als u meerdere webpagina-objecten in een dashboard wilt rangschikken en targeten, [wijzigt u de naam van de objecten](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_organize_floatingandtiled.htm#Rename).

1. Sleep een Webpagina\-object naar uw dashboard en voer een URL in.
    
    ![Menu met Dashboard-objecten en gehighlighte webpagina.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_urlaction4.png)
2. Selecteer Dashboard > Acties op uw dashboard.
3. Klik in het dialoogvenster Acties op Actie toevoegen en selecteer Naar URL.
4. Geef een naam op voor de link.Als u ervoor kiest de actie uit te voeren met gebruik van een menu, zoals een menuoptie in knopinfo, is de naam die u hier opgeeft de naam die wordt weergegeven.
    
    ![Voeg op het dashboard een URL-actie toe met een tekstvak voor het benoemen van de actie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_urlaction1.png)
5. Selecteer onder Bronbladen de weergave of databron waarmee de actie wordt gestart.Als u bijvoorbeeld wilt dat de actie wordt gestart wanneer een gebruiker op een link in de knopinfo van een kaart klikt, selecteert u de kaartweergave.
6. Geef op of mensen die uw dashboard bekijken de actie uitvoeren door middel van een menu, aanwijzen met de muis of selecteren.Zie [Acties uitvoeren](https://help.tableau.com/current/public/desktop/nl-nl/actions_running.htm) voor meer informatie.
7. Voer de URL in, beginnend met het voorvoegsel http:// of https://, bijvoorbeeld `http://www.example.com`.
    
    U kunt veldwaarden als parameters gebruiken in uw URL.Als Land bijvoorbeeld een veld is dat wordt gebruikt door een weergave in uw dashboard, kunt u `<Country>` gebruiken als parameter in uw URL.Zie [URL-acties](https://help.tableau.com/current/public/desktop/nl-nl/actions_url.htm) voor meer informatie.
    
    ![Voeg op het dashboard een URL-actie toe met een tekstvak voor het invoeren van de URL.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_dashboard_urlaction3.png)
8. Selecteer bij URL-doel de optie Webpaginaobject en selecteer het object dat u in stap 1 hebt gemaakt.
    
    Wanneer u de actie activeert, wordt automatisch een webpagina in het dashboard geladen in plaats van dat er een apart browservenster wordt geopend.
    
    ![Dashboard met een link naar een webpagina die u naar het Wikipedia-artikel over Brazilië brengt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard2.png)