---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42a87877bdfd54a8f9906bc74d62cdbba146a4cf6f74e17f61fc2e72f6558c36
title: Gebruikers bekijken, beheren of verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b82519db70a0c9dcbb7c876f18f2965cc84dd3c5d376ec3b522f0c711563aea4
description: View, manage, or remove users on a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers bekijken, beheren of verwijderen

Serverbeheerders kunnen de gebruikers van een site beheren, zoals gebruikers toevoegen en verwijderen, de groepen instellen waarvan ze lid zijn, hun siterollen instellen, enzovoort. Serverbeheerders kunnen gebruikers op meerdere sites tegelijkertijd beheren op de pagina Alle sites.

> [!TIP]
> 
>  [Beheerdersprofielen](https://help.tableau.com/current/server-linux/nl-nl/admin_profiles.htm) bieden gebruikers zonder beheerdersmachtigingen specifieke mogelijkheden op het gebied van gebruikers- en groepsbeheer zonder hun toegang tot inhoud uit te breiden.

Gebruikers op een site bekijken en beheren

Meld u aan bij de site als een serverbeheerder, of als een gebruiker met een beheerdersprofiel met voldoende mogelijkheden, en selecteer vervolgens Gebruikers. Op deze pagina kunt u de volgende handelingen uitvoeren om gebruikers te beheren:

- Het groepslidmaatschap instellen, een siterol instellen of de gebruiker van de site verwijderen. Als u de site hebt geconfigureerd voor eenmalige aanmelding met SAML, kunt u het verificatietype van de geselecteerde gebruikers instellen. Als uw server is geconfigureerd voor wachtwoordbeleid en vergrendeling van accounttoegang, kunt u de toegang tot het vergrendelde account van een gebruiker ontgrendelen. Als uw server is geconfigureerd voor een of meer [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm), kunt u gebruikers toevoegen of verwijderen.
    
    ![De lijst Sitegebruikers met het actiemenu.](/tableau/current/nl-nl/server-linux/nl-nl/Img/user_site_remove_server.png)
- Selecteer een gebruikersnaam om details over die persoon te bekijken, zoals de inhoud die de gebruiker heeft, de weergaven waarop deze is geabonneerd en zijn of haar accountinstellingen.
    
    De pagina Instellingen voor de gebruiker is beschikbaar wanneer aan de volgende voorwaarden wordt voldaan:
    
    - De gebruiker is alleen lid van sites die door de sitebeheerder worden beheerd
    - Sitebeheerders kunnen standaard gebruikers beheren. Tableau Server\-beheerders kunnen deze toegang voor sitebeheerders wijzigen.
    
    ![Het gebruikersprofiel met Acties gemarkeerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/user_site_view_settings2.png)
    
    Als de server is geconfigureerd om het interne gebruikersbeheersysteem (lokale verificatie) te gebruiken, kunt u de **Weergavenaam**, E-mail en **Wachtwoord** voor gebruikers bewerken nadat ze zijn toegevoegd. Als u veel wijzigingen moet aanbrengen, vindt u het misschien eenvoudiger om de wijzigingen vanuit een CSV-bestand te importeren. Zie [Gebruikers importeren](https://help.tableau.com/current/server-linux/nl-nl/users_import.htm) en [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server-linux/nl-nl/csvguidelines.htm).

Servergebruikers bekijken en bewerken

Meld u aan bij Tableau Server als serverbeheerder. Selecteer in het sitemenu de optie Alle sites beheren en selecteer vervolgens Gebruikers.

Het sitelidmaatschap van gebruikers beheren

Standaard kunnen server- en sitebeheerdersof gebruikers met een beheerdersprofiel met voldoende mogelijkheden gebruikers op het afzonderlijke siteniveau beheren. Serverbeheerders kunnen ook gebruikers en hun siterollen op meerdere sites beheren. Dit doe u op het niveau Alle sites (op serverniveau).

1. Selecteer in het sitemenu de optie **Alle sites beheren** en selecteer vervolgens Gebruikers.
2. Selecteer op de pagina Servergebruikers de selectievakjes naast de gebruikers en selecteer vervolgens Acties > Sitelidmaatschap.
3. Selecteer een of meer sites en een siterol voor elke site en klik vervolgens op Opslaan.

Zoeken naar gebruikers (of groepen of sites)

Als u naar een specifieke gebruiker (of groep of site) zoekt, gebruikt u de schakelfunctie voor filteren rechtsboven om het zoekvak en het siterolfilter weer te geven. Gebruik vervolgens het zoekvak of de filters om de gewenste gebruikers (of groep of site) te vinden. Bij de zoekopdracht wordt gecontroleerd op de weergavenaam en de gebruikersnaam.

U kunt in het zoekvak het jokerteken (\*) gebruiken. Als u bijvoorbeeld naar `John*` zoekt, worden alle namen geretourneerd die beginnen met _John_.

Bovendien:

- Vanaf Tableau Server 2021.4.1 kunt u het jokerteken (\*) gebruiken met een speciaal teken om te zoeken naar namen die speciale tekens bevatten. Bijvoorbeeld: `sync-*` of `*sync-*`.
- Vanaf Tableau Server 2022.1.13 moet u bij het zoeken naar namen met diakritische tekens de exacte diakritische tekens invoeren om ervoor te zorgen dat relevante resultaten worden geretourneerd. Als u bijvoorbeeld zoekt naar _José_, voert u `José` in. Als u zoekt naar `Jose`, levert dat geen resultaten op.
- Vanaf Tableau Server 2022.3.5 kunt u het jokerteken (\*) gebruiken met AND- of OR-voorwaarden bij het filteren van gebruikersnamen. Als u bijvoorbeeld zoekt naar `*aw* AND John*`, worden alle gebruikers geretourneerd van wie de gebruikersnamen _aw_ bevatten en beginnen met _John_.
    - Houd er rekening mee dat het jokerteken met AND of OR alleen beschikbaar is bij het filteren van gebruikersnamen, niet bij het filteren van weergavenamen.

![Een zoekbalk en vervolgkeuzemenu's voor het filteren op siterol.](/tableau/current/nl-nl/server-linux/nl-nl/Img/user_view_search.png)

Gebruikers van een site verwijderen

U kunt een gebruiker alleen verwijderen als de gebruiker geen eigenaar is van inhoud (bijvoorbeeld projecten, werkmappen, weergaven, databronnen, verzamelingen of datameldingen). Als u een gebruiker probeert te verwijderen die eigenaar is van inhoud, wordt de siterol van de gebruiker ingesteld op **Zonder licentie**, maar wordt de gebruiker niet verwijderd.

Als voor de standaardgroep Alle gebruikers de optie Siterol toekennen bij aanmelding is ingeschakeld, moet de inhoud van die gebruiker opnieuw worden toegewezen aan een andere gebruiker of worden verwijderd voordat de licentie voor de gebruiker kan worden ingetrokken of de gebruiker kan worden verwijderd. Zie [Gebruikers verwijderen die zijn beïnvloed door Rol verlenen bij aanmelding](https://help.tableau.com/current/server-linux/nl-nl/grant_role.htm#remove) voor meer informatie over Rol toekennen bij aanmelding. Zie [Het eigendom van inhoud beheren](https://help.tableau.com/current/server-linux/nl-nl/owner.htm) voor meer informatie over het wijzigen van het eigendom van de inhoud.[Het eigendom van inhoud beheren](https://help.tableau.com/current/server-linux/nl-nl/owner.htm)

**Opmerking:** wanneer een beheerder in Tableau Server een gebruiker van een site verwijdert (en de gebruiker alleen tot die ene site behoort), wordt de gebruiker ook van de server verwijderd.

1. Meld u bij een site aan als beheerder of als gebruiker met een beheerdersprofiel met voldoende mogelijkheden en ga naar de pagina Gebruikers. Selecteer een of meer gebruikers die u wilt verwijderen en selecteer vervolgens Acties > Verwijderen uit site.
    
    ![De lijst Sitegebruikers met het actiemenu.](/tableau/current/nl-nl/server-linux/nl-nl/Img/user_site_remove_server.png)
2. Klik op **Gebruikers verwijderen** in het bevestigingsdialoogvenster.

Gebruikers van de server verwijderen

U kunt een gebruiker alleen verwijderen als de gebruiker geen eigenaar is van inhoud (projecten, werkmappen, weergaven of databronnen). Als u een gebruiker probeert te verwijderen die eigenaar is van inhoud, wordt de siterol van de gebruiker ingesteld op Zonder licentie, maar wordt de gebruiker niet verwijderd.

Als een gebruiker lid is van meerdere sites en eigenaar is van inhoud op een van die sites, wordt de gebruiker verwijderd van de sites waarop deze geen inhoud heeft. De gebruiker blijft lid op sites waarop deze inhoud heeft, maar wordt gedegradeerd naar de siterol Zonder licentie.

1. Klik in het sitemenu op Alle sites beheren en klik vervolgens op Gebruikers. Klik in een omgeving met één site op Gebruikers.
    
    Selecteer een of meer gebruikers die u wilt verwijderen en klik vervolgens op Acties > Verwijderen.
    
    ![Formulier om gebruikers op Tableau Server te verwijderen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/user_srvr_delete.png)
2. Klik op **Verwijderen** in het bevestigingsdialoogvenster.

Wachtwoorden wijzigen voor gebruikers van één site

Als u het wachtwoord wilt wijzigen voor een gebruiker met lidmaatschap van één site, meldt u zich aan bij Tableau Server als sitebeheerder of serverbeheerder, of als gebruiker met een beheerdersprofiel met voldoende mogelijkheden.

1. Zorg ervoor dat de juiste site is geselecteerd in het menu.
2. Klik op Gebruikers.
3. Klik op de weergavenaam van een gebruiker.
4. Klik op Instellingen.
5. Klik op de link Wachtwoord wijzigen, bewerk het wachtwoord en klik vervolgens op Wachtwoord opslaan.
    
    ![Klik op de link Wachtwoord wijzigen in Gebruikersinstellingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users_change_password.png)

Wachtwoorden wijzigen voor gebruikers van meerdere sites

Als u het wachtwoord van een gebruiker met lidmaatschap van meerdere sites wilt wijzigen, meldt u zich aan bij Tableau Server als serverbeheerder.

1. Klik in het sitemenu op Alle sites beheren.
2. Klik op Gebruikers.
3. Klik op de weergavenaam van een gebruiker.
4. Klik op de link Wachtwoord wijzigen, bewerk het wachtwoord en klik vervolgens op Wachtwoord opslaan.
    
    ![Een formulier om uw wachtwoord te wijzigen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users_change_password2.png)