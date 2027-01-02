---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59d737bfa74292ec0a917b1ec06a959c8de8a96fea24bad47eee409416cf6738
title: Gebruikers bekijken, beheren of verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/users_view.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a21f67adc55afb5fe7b26c175f9de6209faceaf23f87c25b7fa97e5545a8a7d3
description: View, manage, or remove users on a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers bekijken, beheren of verwijderen

Sitebeheerders kunnen de gebruikers van een site beheren, zoals gebruikers toevoegen en verwijderen, de groepen instellen waarvan ze lid zijn, hun siterollen instellen, enzovoort.

Gebruikers op een site bekijken en beheren

Meld u aan bij de site als een sitebeheerder en selecteer vervolgens Gebruikers. Op deze pagina kunt u de volgende handelingen uitvoeren om gebruikers te beheren:

- Het groepslidmaatschap instellen, een siterol instellen of de gebruiker van de site verwijderen. Als u de site hebt geconfigureerd voor eenmalige aanmelding (SSO), kunt u de verificatiemethode van de geselecteerde gebruikers instellen.
    
    ![De lijst Sitegebruikers met de siterol gemarkeerd in het actiemenu.](/tableau/next/nl-nl/online/nl-nl/Img/user_site_view_settings_cloud.png)
- Selecteer een gebruikersnaam om details over die persoon te bekijken, zoals de inhoud die de gebruiker heeft, de weergaven waarop deze is geabonneerd en zijn of haar accountinstellingen.
    
    De pagina Instellingen van de gebruiker is alleen voor u beschikbaar als een gebruiker lid is van de sites waarvan u sitebeheerder bent. Onder Account kunt u het e-mailadres bijwerken waarop de gebruiker meldingen ontvangt. Het e-mailadres wordt alleen gebruikt voor meldingen en niet voor aanmelding. Om veiligheidsredenen kunt u alleen het e-mailadres bijwerken van een gebruiker die lid is van slechts één site.

Zoeken naar gebruikers (of groepen)

Als u naar een specifieke gebruiker (of groep) zoekt, gebruikt u de schakelfunctie voor filteren rechtsboven om het zoekvak en het siterolfilter weer te geven. Gebruik vervolgens het zoekvak of de filters om de gewenste gebruikers (of groep ) te vinden. Bij de zoekopdracht wordt gecontroleerd op de weergavenaam en de gebruikersnaam.

U kunt in het zoekvak het jokerteken (\*) gebruiken. Als u bijvoorbeeld naar `John*` zoekt, worden alle namen geretourneerd die beginnen met _John_.

Daarnaast kunt u het volgende doen:

- Het jokerteken (\*) gebruiken met een speciaal teken om te zoeken naar namen die speciale tekens bevatten. Bijvoorbeeld: `sync-*` of `*sync-*`.
- Gebruik het jokerteken (\*) met AND- of OR-voorwaarden bij het filteren van gebruikersnamen. Als u bijvoorbeeld zoekt naar `*aw* AND John*`, worden alle gebruikers geretourneerd van wie de gebruikersnamen _aw_ bevatten en beginnen met _John_.
    - Houd er rekening mee dat het jokerteken met AND of OR alleen beschikbaar is bij het filteren van gebruikersnamen, niet bij het filteren van weergavenamen.
- Wanneer u zoekt naar namen met diakritische tekens, moeten de namen worden ingevoerd met exacte diakritische tekens om ervoor te zorgen dat relevante resultaten worden geretourneerd. Als u bijvoorbeeld zoekt naar _José_, voert u `José` in. Als u zoekt naar `Jose`, levert dat geen resultaten op.

![Een zoekbalk en vervolgkeuzemenu's voor het filteren op siterol.](/tableau/next/nl-nl/online/nl-nl/Img/user_view_search.png)

Gebruikers van een site verwijderen

U kunt een gebruiker alleen verwijderen als de gebruiker geen eigenaar is van inhoud (bijvoorbeeld projecten, werkmappen, weergaven, databronnen, verzamelingen of datameldingen). Als u een gebruiker probeert te verwijderen die eigenaar is van inhoud, wordt de siterol van de gebruiker ingesteld op **Zonder licentie**, maar wordt de gebruiker niet verwijderd.

Als voor de standaardgroep Alle gebruikers de optie Siterol toekennen bij aanmelding is ingeschakeld, moet de inhoud van die gebruiker opnieuw worden toegewezen aan een andere gebruiker of worden verwijderd voordat de licentie voor de gebruiker kan worden ingetrokken of de gebruiker kan worden verwijderd. Zie [Gebruikers verwijderen die zijn beïnvloed door Rol verlenen bij aanmelding](https://help.tableau.com/v0.0/online/nl-nl/grant_role.htm#remove) voor meer informatie over Rol toekennen bij aanmelding. Zie [Het eigendom van inhoud beheren](https://help.tableau.com/v0.0/online/nl-nl/owner.htm) voor meer informatie over het wijzigen van het eigendom van de inhoud.[Het eigendom van inhoud beheren](https://help.tableau.com/v0.0/online/nl-nl/owner.htm)

**Opmerking:** wanneer een beheerder in Tableau Server een gebruiker van een site verwijdert (en de gebruiker alleen tot die ene site behoort), wordt de gebruiker ook van de server verwijderd.

1. Meld u bij een site aan als beheerder en ga naar de pagina Gebruikers. Selecteer een of meer gebruikers die u wilt verwijderen en selecteer vervolgens Acties > Verwijderen uit site.
    
    ![De lijst Sitegebruikers met het actiemenu.](/tableau/next/nl-nl/online/nl-nl/Img/user_site_remove_server.png)
2. Klik op **Gebruikers verwijderen** in het bevestigingsdialoogvenster.