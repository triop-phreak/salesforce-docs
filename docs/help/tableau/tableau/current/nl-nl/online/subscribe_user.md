---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 456c2cbb85fc5cce787d35af663509ef477df32f42f89c314690b45d639f4525
title: Een abonnement voor een weergave of werkmap maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/subscribe_user.md
canonical_url: https://help.tableau.com/current/online/nl-nl/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b2b007e08419c9ba11d5fba59e7fb26ce9f177e2ba6cc1ae76d9e80182613d7
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een abonnement voor een weergave of werkmap maken

Bij abonnementen ontvangt u per e-mail met regelmatige tussenpozen een afbeelding of PDF-momentopname van een weergave of werkmap, zonder dat u zich hoeft aan te melden bij Tableau Cloud.

**Opmerking**: als Tableau Catalog is ingeschakeld voor een site, kunnen beheerders bepalen of e-mails voor abonnementen relevante upstream-datakwaliteitswaarschuwingen bevatten. Tableau Catalog is beschikbaar als onderdeel van het aanbod van Databeheer. Zie [Over Tableau Catalog](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie.

## Tableau Cloud SMTP-adressen

Om te zorgen dat e-mails voor abonnementen succesvol worden afgeleverd, moet u controleren of e-mails van het domein `@cloudmail.tableau.com` en de IP-adressen 54.240.86.205, 54.240.86.204, 54.240.119.142 en 54.240.119.141 worden toegestaan door de beveiligingssoftware en het beveiligingsbeleid van uw bedrijf. Abonnementen die niet kunnen worden afgeleverd, kunnen ertoe leiden dat de ontvanger tijdelijk wordt geblokkeerd.

Als uw Tableau-site gebruikmaakt van een aangepaste SMTP-server, moet u uw sitebeheerder laten bevestigen dat uw bedrijf e-mails toestaat van de opgegeven e-mailadressen en domeinwaarden in de site-instellingen, alsook de IP-adressen 155.226.128.24/32, 155.226.128.25/32 en 155.226.128.26/32.

## Een abonnement voor uzelf of anderen instellen

Wanneer u een weergave opent in Tableau Cloud, en u een abonnementspictogram ziet (![Het pictogram Abonneren.](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_icon.png)) in de werkbalk, kunt u zich abonneren op die weergave of op de hele werkmap. U kunt andere gebruikers abonneren die een machtiging hebben om de inhoud te bekijken, als u de eigenaar bent van een werkmap, als u een projectleider bent met een geschikte siterol of als u een beheerder bent.

**Opmerking:** e-mails met het verzoek om data te vernieuwen, worden niet ondersteund voor weergaven of werkmappen die afhankelijk zijn van databronnen die Bridge gebruiken om data actueel te houden.

1. Selecteer in het gedeelte Verkennen van uw site Alle werkmappen of Alle weergaven of open het project met de weergave waarop u zich wilt abonneren.
    
    ![Menu Inhoudstype](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_content_1a.png)
2. Open een weergave rechtstreeks of nadat u de werkmap hebt geopend. Filters die u op de weergave toepast, worden niet in het abonnement weerspiegeld. Als u gebruikers wilt abonneren op een gefilterde weergave, slaat u een aangepaste weergave met die filters op en abonneert u vervolgens gebruikers op die weergave. Zie [Aangepaste weergaven gebruiken](https://help.tableau.com/current/online/nl-nl/customview.htm) voor informatie over het maken van aangepaste weergaven.
3. Selecteer in de weergavewerkbalk Bekijken > Abonnementen.
    
    ![Abonnementspad op de Tableau Cloud-werkbalk.](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_toolbar.png)
4. Voeg de Tableau-gebruikers of -groepen toe die het abonnement moeten ontvangen. Om een abonnement te kunnen ontvangen, moeten gebruikers de machtiging Afbeeldingen/PDF's bekijken en downloaden hebben.
    
    Als u de werkmap bezit, selecteert u Me abonneren.
    
    Opmerkingen: 
    
    - Wanneer u een groep abonneert, wordt elke gebruiker afzonderlijk toegevoegd op het moment dat het abonnement wordt gemaakt. Als er later meer gebruikers aan de groep worden toegevoegd, moet u de groep opnieuw abonneren, zodat deze nieuwe gebruikers het abonnement kunnen ontvangen. Ook worden de abonnementen van gebruikers die later uit de groep worden verwijderd, niet automatisch verwijderd, tenzij hun machtigingen worden verwijderd voor de weergave waarop ze zijn geabonneerd.
    - U kunt geen groepsabonnement afsluiten.
5. Kies of e-mails voor abonnementen de huidige weergave of de volledige werkmap bevatten. Als de weergave alleen data bevat wanneer er informatie met hoge prioriteit bestaat, selecteert u Niet verzenden als weergave leeg is.
6. Kies de indeling voor uw momentopname: als PNG-afbeelding, als PDF-bijlage of beide. Houd er rekening mee dat Pulse-gegevens wel in PNG-afbeeldingen, maar niet in PDF's worden opgenomen.
    
    - Als u PDF's wilt ontvangen, kiest u het papierformaat en de afdrukstand die u wilt ontvangen.
        
        ![Een menu voor de PDF-indeling met vervolgkeuzelijsten voor papierformaat en -oriëntatie.](/tableau/current/nl-nl/online/nl-nl/Img/subscription_paper.png)
7. Om e-mails voor abonnementen duidelijker te maken, kunt u de onderwerpregel aanpassen en een bericht toevoegen.
    
    **Opmerking:** om het abonnementsbericht bij te werken, moet u zich afmelden voor het bestaande abonnement en een nieuw abonnement aanmaken met een ander bericht. Zie [Een abonnement bijwerken of beëindigen](#Unsubscribe) voor meer informatie.
8. Wanneer de werkmap één dataextract op een gepubliceerde verbinding gebruikt, kunt u een frequentie kiezen:
    
    - Bij vernieuwing van data: wordt alleen verzonden wanneer data in de weergave of werkmap worden vernieuwd door het uitvoeren van vernieuwingsschema's.
    - Volgens geselecteerde planning: kies een planning voor het abonnement.
9. Als de frequentie niet is ingesteld op Bij vernieuwing van data, klikt u op de vervolgkeuzepijl links van de huidige instellingen om een schema te kiezen:
    
    ![De planning is vijf dagen per week om 8:00 uur.](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_options_online_sched.png)
    
    Geef vervolgens een aangepaste planning op waarmee u e-mails voor abonnementen kunt versturen wanneer u dat wilt. (De exacte aflevertijd kan variëren als de serverbelasting hoog is.)
    
    ![Een planner die is geconfigureerd om elk uur te worden herhaald, van maandag tot en met vrijdag, van 9:00 tot 17:00 uur.](/tableau/current/nl-nl/online/nl-nl/Img/self_subscribe_topic.png)
    
    Om de tijdzone te wijzigen, klikt u op de link Tijdzone om naar uw pagina Accountinstellingen te gaan.
10. Klik op Abonneren.

Wanneer u een e-mail met een abonnement ontvangt, kunt u de afbeelding (of de koppeling in de berichttekst voor PDF-abonnementen) selecteren die naar de weergave of werkmap moet worden geleid in Tableau Cloud.

## Een abonnement bijwerken of beëindigen

U kunt zich afmelden voor een bestaand abonnement of wijzigingen aanbrengen in de opmaak, planning, het onderwerp of de lege-weergavemodus van een abonnement.

1. Open uw Tableau Cloud\-accountinstellingen door een van de volgende handelingen uit te voeren:
    
    - Klik op Mijn abonnementen beheren onderaan een e-mail met een abonnement.
        
        ![Link om uw abonnement te beheren.](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_remove.png)
    - Meld u aan bij Tableau Cloud. Selecteer bovenaan de pagina uw gebruikerspictogram en selecteer vervolgens Mijn inhoud.
        
        ![Het menu Abonnement met opties voor Mijn Inhoud.](/tableau/current/nl-nl/online/nl-nl/Img/subscribe_remove2.png)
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