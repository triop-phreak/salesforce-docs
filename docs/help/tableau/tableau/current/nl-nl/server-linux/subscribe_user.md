---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 587e33e844e2c2c80399af11980e4954eec035103a100f02b05def867f591f9d
title: Een abonnement voor een weergave of werkmap maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/subscribe_user.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3504af391b714284ff61486451df8139d27c8e351217b66be1ab8b6b3edde255
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een abonnement voor een weergave of werkmap maken

Bij abonnementen ontvangt u per e-mail met regelmatige tussenpozen een afbeelding of PDF-momentopname van een weergave of werkmap, zonder dat u zich hoeft aan te melden bij Tableau Server.

**Opmerking**: beheerders bepalen of abonnementen voor een site zijn ingeschakeld.

Als Tableau Catalog is ingeschakeld voor een site, kunnen beheerders ook bepalen of e-mails voor abonnementen relevante upstream-datakwaliteitswaarschuwingen bevatten. Tableau Catalog is beschikbaar als onderdeel van het aanbod van Databeheer. Zie [Over Tableau Catalog](https://help.tableau.com/current/server-linux/nl-nl/dm_catalog_overview.htm) voor meer informatie.

## Een abonnement voor uzelf of anderen instellen

Wanneer u een weergave opent in Tableau Server, en u een abonnementspictogram ziet (![Het pictogram Abonneren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_icon.png)) in de werkbalk, kunt u zich abonneren op die weergave of op de hele werkmap. U kunt andere gebruikers abonneren die een machtiging hebben om de inhoud te bekijken, als u de eigenaar bent van een werkmap, als u een projectleider bent met een geschikte siterol of als u een beheerder bent.

1. Selecteer in het gedeelte Verkennen van uw site Alle werkmappen of Alle weergaven of open het project met de weergave waarop u zich wilt abonneren.
    
    ![Menu Inhoudstype](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_content_1a.png)
2. Open een weergave rechtstreeks of nadat u de werkmap hebt geopend. Filters die u op de weergave toepast, worden niet in het abonnement weerspiegeld. Als u gebruikers wilt abonneren op een gefilterde weergave, slaat u een aangepaste weergave met die filters op en abonneert u vervolgens gebruikers op die weergave. Zie [Aangepaste weergaven gebruiken](https://help.tableau.com/current/server-linux/nl-nl/customview.htm) voor informatie over het maken van aangepaste weergaven.
3. Selecteer in de weergavewerkbalk Bekijken > Abonnementen.
    
    ![Abonnementspad op de Tableau Cloud-werkbalk.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_toolbar.png)
4. Voeg de Tableau-gebruikers of -groepen toe die het abonnement moeten ontvangen. Om een abonnement te kunnen ontvangen, moeten gebruikers de machtigingen 'Afbeeldingen/PDF' bekijken en downloaden' hebben. Bovendien moeten hun accounts een e-mailadres bevatten.
    
    Als u de werkmap bezit, selecteert u Me abonneren.
    
    Opmerkingen: 
    
    - Wanneer u een groep abonneert, wordt elke gebruiker afzonderlijk toegevoegd op het moment dat het abonnement wordt gemaakt. Als er later meer gebruikers aan de groep worden toegevoegd, moet u de groep opnieuw abonneren, zodat deze nieuwe gebruikers het abonnement kunnen ontvangen. Ook worden de abonnementen van gebruikers die later uit de groep worden verwijderd, niet automatisch verwijderd, tenzij hun machtigingen worden verwijderd voor de weergave waarop ze zijn geabonneerd.
    - U kunt geen groepsabonnement afsluiten.
5. Kies of e-mails voor abonnementen de huidige weergave of de volledige werkmap bevatten. Als de weergave alleen data bevat wanneer er informatie met hoge prioriteit bestaat, selecteert u Niet verzenden als weergave leeg is.
6. Kies de indeling voor uw momentopname: als PNG-afbeelding, als PDF-bijlage of beide. Houd er rekening mee dat Pulse-gegevens wel in PNG-afbeeldingen, maar niet in PDF's worden opgenomen.
    
    - Als u PDF's wilt ontvangen, kiest u het papierformaat en de afdrukstand die u wilt ontvangen.
        
        ![Een menu voor de PDF-indeling met vervolgkeuzelijsten voor papierformaat en -oriëntatie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscription_paper.png)
7. Om e-mails voor abonnementen duidelijker te maken, kunt u de onderwerpregel aanpassen en een bericht toevoegen.
    
    **Opmerking:** om het abonnementsbericht bij te werken, moet u zich afmelden voor het bestaande abonnement en een nieuw abonnement aanmaken met een ander bericht. Zie [Een abonnement bijwerken of beëindigen](#Unsubscribe) voor meer informatie.
8. Wanneer de werkmap één dataextract op een gepubliceerde verbinding gebruikt, kunt u een frequentie kiezen:
    
    - Bij vernieuwing van data: wordt alleen verzonden wanneer data in de weergave of werkmap worden vernieuwd door het uitvoeren van vernieuwingsschema's.
    - Volgens geselecteerde planning: kies een planning voor het abonnement.
9. Als de frequentie niet is ingesteld op Bij vernieuwing van data, kiest u een planning:
    
    - Kies uit de abonnementsplanningen die uw beheerder heeft opgesteld.
    - Klik voor sites met [Aangepaste planningen ingeschakeld](https://help.tableau.com/current/server-linux/nl-nl/schedule_enable_custom.htm) op de vervolgkeuzepijl links van de huidige instellingen.
        
        ![De planning is vijf dagen per week om 8:00 uur.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_options_online_sched.png)
        
        Geef vervolgens een aangepaste planning op waarmee u e-mails voor abonnementen kunt versturen wanneer u dat wilt. (De exacte aflevertijd kan variëren als de serverbelasting hoog is.)
        
        ![Een planner die is geconfigureerd om elk uur te worden herhaald, van maandag tot en met vrijdag, van 9:00 tot 17:00 uur.](/tableau/current/nl-nl/server-linux/nl-nl/Img/self_subscribe_topic.png)
        
        Om de tijdzone te wijzigen, klikt u op de link Tijdzone om naar uw pagina Accountinstellingen te gaan.
10. Klik op Abonneren.

Wanneer u een e-mail met een abonnement ontvangt, kunt u de afbeelding (of de koppeling in de berichttekst voor PDF-abonnementen) selecteren die naar de weergave of werkmap moet worden geleid in Tableau Server.

## Een abonnement bijwerken of beëindigen

U kunt zich afmelden voor een bestaand abonnement of wijzigingen aanbrengen in de opmaak, planning, het onderwerp of de lege-weergavemodus van een abonnement.

1. Open uw Tableau Server\-accountinstellingen door een van de volgende handelingen uit te voeren:
    
    - Klik op Mijn abonnementen beheren onderaan een e-mail met een abonnement.
        
        ![Link om uw abonnement te beheren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_remove.png)
    - Meld u aan bij Tableau Server. Selecteer bovenaan de pagina uw gebruikerspictogram en selecteer vervolgens Mijn inhoud.
        
        ![Het menu Abonnement met opties voor Mijn Inhoud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_remove2.png)
2. Klik op Abonnementen.
3. Selecteer het selectievakje naast de weergave waarvoor u het abonnement wilt beëindigen en klik op Acties, vervolgens op Beëindigen of selecteer de abonnementsoptie die u wilt wijzigen.

## Opgeschorte abonnementen hervatten of verwijderen

Soms mislukken abonnementen vanwege een probleem met de werkmap of een probleem bij het laden van de weergave. Als een abonnement meer dan vijf maal mislukt, ontvangt u een e-mailmelding dat uw abonnement is opgeschort. Er zijn een aantal manieren waarop u een opgeschort abonnement kunt hervatten als u eigenaar of beheerder van het abonnement bent:

- Vanuit het gebied Mijn inhoud van Tableau-webpagina's verschijnt een pictogram in de kolom Laatste update om aan te geven dat het abonnement is opgeschort. Selecteer ... > Abonnement hervatten om te hervatten.
- Vanuit het tabblad Abonnementen van Tableau-webpagina's verschijnt een pictogram in de kolom Laatste update om aan te geven dat het abonnement is opgeschort. Selecteer ... > Abonnement hervatten om te hervatten.

U ontvangt een melding per e-mail wanneer het abonnement weer werkt.

## Zie ook

[Abonnementsinstellingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm#change-subscription-settings) in de Help bij Tableau Desktop en Webauthoring.

[Beheer op projectniveau](https://help.tableau.com/current/online/nl-nl/projects.htm#project-admin "Met deze link wordt het artikel geopend in een nieuw browsertabblad") in de Help bij Tableau Cloud om te zien welke siterollen volledige projectleidermogelijkheden bieden.