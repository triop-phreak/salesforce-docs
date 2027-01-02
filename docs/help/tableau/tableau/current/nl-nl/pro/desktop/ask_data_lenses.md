---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd1a7cf6f8fdcfc169fe63b0ed65cc2039c48a38c3d8fd56737944e255e062c7
title: Concrete lenzen maken voor Data opvragen voor specifieke doelgroepen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/ask_data_lenses.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_lenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d162a7d45010b336ee8c40939905da77de44fbb984ba3a636a24ab8ec479eca7
description: Belangrijke wijzigingen voor Data opvragen en Statistieken
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Concrete lenzen maken voor Data opvragen voor specifieke doelgroepen

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

De meeste mensen hebben niet alle informatie uit een databron nodig, maar willen in plaats daarvan datavisualisaties die relevant zijn voor hun functie, zoals verkoop, marketing of ondersteuning. Om Data opvragen voor verschillende doelgroepen zoals deze te optimaliseren, maken Tableau-auteurs afzonderlijke Data opvragen-_lenzen_, die een geselecteerde subset van velden doorzoeken. Voor de geselecteerde velden kunnen auteurs synoniemen opgeven voor veldnamen en waarden, die termen weerspiegelen uit het gewone taalgebruik van de lensdoelgroep (bijvoorbeeld 'SF' voor 'San Francisco'). Lensauteurs passen vervolgens de aanbevolen visualisaties aan die verschijnen onder de querybox Data opvragen, waarmee gebruikers met één klik antwoorden kunnen krijgen.

**Opmerking:** Data opvragen-lenzen kunnen alleen worden gemaakt voor databronnen die afzonderlijk op een Tableau-site zijn gepubliceerd. Er kunnen geen lenzen worden gemaakt voor databronnen die zijn ingesloten in werkmappen of databronnen met een virtuele verbinding.

## Een lenspagina op uw Tableau-site maken of configureren

Op uw Tableau-site heeft elke lens een aparte pagina waar gebruikers vragen kunnen stellen over Data opvragen en waar auteurs lensvelden, synoniemen en voorgestelde vragen kunnen configureren.

![Een Data opvragen-lens](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_lens_page.png)

Een lenspagina op een Tableau-site

1. Om een lenspagina op uw Tableau-site te maken, ga u naar een databronpagina en kiest u Nieuw > Data opvragen-lens.
    
    Om een bestaande lens te configureren, gaat u naar de lenspagina op uw site. (Vanuit een Data opvragen-object in een dashboard kunt u op het pop-upmenu in de bovenhoek klikken en kiezen Naar Lens-pagina.)
2. Als u een nieuwe lens maakt, voert u een naam, beschrijving en projectlocatie in en klikt u vervolgens op Lens publiceren.
3. Klik bovenaan het deelvenster Velden links op het potloodpictogram. Selecteer vervolgens de relevante velden voor lensgebruikers en klik op Opslaan.
    
    ![Een Data opvragen-lens waarbij het aantal velden is gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_lens_fields.png)
4. Plaats de muis aan de linkerkant op afzonderlijke tabellen of velden en klik op het potloodpictogram:
    
    ![Een lijst met velden met het bewerkingspictogram naast één waarde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_synonyms.png)
    
    Voer vervolgens een van de volgende handelingen uit:
    
    - Geef een meer representatieve naam op door op het potloodpictogram aan de rechterkant te klikken.
        
        ![Velddetails met het pictogram Bewerken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_rename.png)
    - Voeg algemene synoniemen toe voor veldnamen en waarden die lensgebruikers in hun query's kunnen invoeren. Voor gedetailleerde instructies, zie [Synoniemen toevoegen voor Data opvragen](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_synonyms.htm).
    - Bewerk beschrijvingen die verschijnen wanneer gebruikers velden aanwijzen met de muis.

## De lijst met aanbevolen visualisaties wijzigen

Om veelvoorkomende vragen van lensgebruikers te beantwoorden, kunt u de aanbevolen visualisaties aanpassen die onder de querybox verschijnen.

### Een aanbevolen visualisatie toevoegen of vervangen

1. Voer een query in het tekstvak in en druk op Enter of Terugkeren.
2. Nadat de visualisatie verschijnt, kiest u via het speldpictogram in de werkbalk Vastzetten in Aanbevolen visualisaties of Aanbeveling vervangen.
    
    ![Keuzemenu met twee opties: 'Vastmaken aan aanbevolen visualisaties' en 'Aanbeveling vervangen'.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_pin_recommended.png)
3. Voor een nieuwe aanbeveling voert u een naam in en kiest u het gedeelte waarin u deze wilt laten verschijnen. Voor een nieuwe aanbeveling kiest u de bestaande aanbeveling die u wilt overschrijven.

### Sectietitels en aanbevelingsnamen bewerken, of aanbevelingen verwijderen

- Om een sectietitel te bewerken, klikt u op het potloodpictogram ![Potloodpictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_edit_pencil.png) rechts van de titel.
- Om de naam van een aanbeveling te wijzigen, wijst u deze aan met de muis en klikt u op het potloodpictogram ![Potloodpictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_edit_pencil.png). Om een aanbeveling te verwijderen, klikt u op de X.
    
    ![Aanbevolen visualisaties](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_lens_questions.png)

## Een Data opvragen-lens toevoegen aan een dashboard

Op een dashboard kun u een Data opvragen-object toevoegen waarmee gebruikers een gepubliceerde databron kunnen doorzoeken via een lens op uw Tableau-site.

1. Sleep het Data opvragen-object naar het canvas wanneer u een dashboard in Tableau Cloud of Tableau Server bewerkt.
    
    **Opmerking:** In Tableau Desktop kunt u ook een Data opvragen-object naar het canvas slepen voor plaatsingsdoeleinden. Maar om een lens te selecteren, moet u naar Tableau Cloud of Tableau Server publiceren en het object daar bewerken.
2. ![Het objectgebied met Data opvragen gemarkeerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_extension_to_canvas.png)
3. Selecteer een gepubliceerde databron die eerder verbonden was aan de werkmap.
4. Om een bestaande lens te gebruiken, selecteert u deze en klikt u op Lens gebruiken.
    
    Of voer een van de volgende handelingen uit om een nieuwe lens te maken:
    
    - Als er geen lenzen voor de databron zijn, klikt u op Naar databronpagina.
    - Als er al lenzen bestaan, klikt u op de naam van de databron onder aan het dialoogvenster.
5. (Alleen voor nieuwe lenzen) Voer de stappen uit in [Een lenspagina op uw Tableau-site maken of configureren](#Create).
6. Onder Werkbalkopties voor lensgebruikers, selecteert u de knoppen die u beschikbaar wilt hebben voor gebruikers.
    - Met Visualisaties toevoegen aan pinnen kunnen gebruikers [iets toevoegen aan de lijst Aanbevolen visualisaties](#Change), die net onder de querybox verschijnt.
    - Met Publiceren als werkmap kunnen gebruikers [visualisaties opslaan als werkmapbladen](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_share.htm#Save) op hun Tableau-site.
    - Met Visualisatie delen kunnen gebruikers [delen via e-mail, Slack of een link](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data.htm#Share).
        
        In de lens verschijnen de opties publiceren (opslaanpictogram), vastzetten en delen in de rechterbovenhoek:
        
        ![De opties Opslaan, Vastzetten en Delen zijn gehighlight in de werkbalk Data opvragen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_toolbar_options.png)
7. (Alleen voor nieuwe lenzen) Nadat u klaar bent met het maken van de lens, keert u terug naar het Lens-object in uw dashboard en klikt u op Vernieuwen. Selecteer vervolgens de nieuwe lens en klik op Lens gebruiken.

## Een andere lens toepassen op een Data opvragen-dashboardobject

1. Kies Configureer uit het pop-upmenu bovenaan het object.
    
    ![Gedeelte van een visualisatie waarbij de configuratieoptie voor Data opvragen is gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_dashboard_configure.png)
2. Ga naar [Een Data opvragen-lens toevoegen aan een dashboard](#Add) en herhaal stap 2 en verder.

## De naam, beschrijving of projectlocatie van een lens wijzigen

1. Navigeer naar de lenspagina op Tableau Cloud of Tableau Server.
2. Klik rechts van de lensnaam bovenaan de pagina op de drie stippen (...) en kies Werkmap bewerken.
3. Klik op Lensdetails bewerken.

## Bekijken hoe mensen Data opvragen gebruiken met een lens

Voor eigenaren van databronnen en lensauteurs is er in Data opvragen een dashboard beschikbaar waarop de populairste query's en velden staan, het aantal visualisatieresultaten waarop gebruikers hebben geklikt en andere nuttige informatie. Met filters kunt u data beperken tot specifieke gebruikers en tijdsbereiken. Deze statistieken helpen u een lens verder te optimaliseren om uw gebruikers te helpen er meer uit te halen.

**Opmerking:** Als u Tableau Server gebruikt, kunt u in de Tableau Server-opslagplaats deze data gebruiken om aangepaste dashboards te maken.

1. Navigeer in Tableau Server of Tableau Cloud naar een lenspagina.
2. Klik links van het Data opvragen-tekstvak op het pictogram Tips voor Data opvragen.
    
    ![Muis geplaatst op het informatiepictogram zodat de knopinfo voor Data opvragen wordt weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_tips_button.png)
3. Klik in de linkerbenedenhoek van het tipsdialoogvenster op Gebruiksanalyse.

## Gebruikers u laten e-mailen met vragen over een lens

Als eigenaar van een lens kunt u gebruikers toestaan u te e-mailen met vragen over de datastructuur, verwachte resultaten en meer. Deze optie is standaard ingeschakeld, maar u kunt deze uitschakelen met behulp van de onderstaande stappen.

1. Navigeer in Tableau Server of Tableau Cloud naar een lenspagina.
2. Klik links van het Data opvragen-tekstvak op de i die hierboven wordt weergegeven in [Bekijken hoe mensen Data opvragen gebruiken met een lens](#See).
3. Klik onderaan het tipsdialoogvenster op het oogpictogram naast 'Contact opnemen met de auteur van de lens' om feedback in of uit te schakelen.
    
    ![Dialoogvenster Optimaliseren voor Data 'opvragen', met het oogpictogram gehighlight zodat de optie wordt weergegeven om contact op te nemen met de auteur van de lens.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_disable_feedback.png)

## Machtigingen voor het publiceren en bekijken van lenzen

Voor Data opvragen-objecten in dashboards zou geen wijziging van de machtigingen vereist moeten zijn: bestaande auteurs van werkmappen kunnen standaard lenzen maken en bestaande dashboarddoelgroepen kunnen deze bekijken. Maar ter referentie vindt u hier een gedetailleerd overzicht van de vereiste lensrechten voor beide dashboards en directe toegang via een databronpagina.

Om een lens te maken en te publiceren heeft een gebruiker het volgende nodig:

- De gebruikersrol Creator of Explorer
- Machtiging voor het maken van lenzen voor de databron (standaard overgenomen van de Connect-machtiging)
- Schrijfmachtiging voor het bovenliggende project waarin de lens wordt gepubliceerd

Voor toegang tot en interactie met een gepubliceerde lens heeft een gebruiker het volgende nodig:

- De rol Viewer of daarboven
- Connect-machtiging voor de databron
- Weergavemachtiging voor de lens

**Opmerking:** Standaard weerspiegelen lensmachtigingen zoals Weergave de machtigingen van een project voor werkmappen. Als Tableau-beheerders de standaardlensmachtigingen willen wijzigen, kunnen ze dit voor elk project afzonderlijk doen, of in bulk met behulp van de machtigingen-API.