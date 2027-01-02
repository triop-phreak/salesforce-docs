---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51ad6aeab0182c18414fe1b405af7f3d519577d853b8a732d94205cf1c83347c
title: Gebruikers toevoegen aan Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04c2844c98724e3c7e8f8a0bbf741b7135975cbbcceb6bf0882fa917f7d5b514
description: Add users to Tableau Server one at a time or in batches.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers toevoegen aan Tableau Server

U kunt gebruikers één voor één of in batches toevoegen aan Tableau Server. U kunt ze als niet-gelicentieerde gebruikers aan de server toevoegen en ze vervolgens aan sites toevoegen en siterollen toewijzen terwijl u onboarding bij Tableau Server uitvoert. U kunt ook gebruikers aan sites toevoegen en tegelijkertijd hun siterollen opgeven. Op dat moment kunnen ze zich aanmelden.

## Voordat u begint

- Als uw Tableau Server is geconfigureerd met een extern identiteitenarchief van Active Directory, leest u [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server-linux/nl-nl/users_manage_ad.htm) om na te gaan hoe meerdere domeinen, domeinnamen, NetBIOS en Active Directory-gebruikersnaamnotatie het gebruikersbeheer van Tableau beïnvloeden.
    
    **Opmerking:** in de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.
- Controleer of u voldoende gebruikerslicenties en rollicenties hebt voor uw gebruikersbestand. Als u probeert een gebruiker toe te voegen voor een siterol waarvoor u geen licentie hebt, ontvangt u een foutmelding.
- Om gebruikerslicenties toe te voegen aan uw Tableau Server-implementatie, gaat u naar het [Tableau-klantenportaal](http://customer.tableausoftware.com/) om licenties en de bijbehorende productcode(s) aan te schaffen. Nadat u licenties hebt gekocht, raadpleegt u [Capaciteit toevoegen aan Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/capacity_add.htm) om de server bij te werken met de nieuwe code(s).
- In dit onderwerp wordt beschreven hoe u een individuele gebruiker toevoegt en zijn of haar siterol toewijst. Zie voor het toevoegen van gebruikers in batches [Gebruikers importeren](https://help.tableau.com/current/server-linux/nl-nl/users_import.htm).

## Gebruikers op serverniveau toevoegen versus op siteniveau

In een omgeving met één site kunnen serverbeheerders gebruikers toevoegen op de pagina Gebruikers.

![Optie om gebruikers toe te voegen aan Tableau Cloud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_add_user_ss_list.png)

Nadat u een site aan Tableau Server hebt toegevoegd, wordt het een server met meerdere sites met een pagina Servergebruikers (alle servergebruikers van elke site verschijnen hier) en een pagina Sitegebruikers. Alleen serverbeheerders hebben toegang tot de pagina Servergebruikers, en zowel sitebeheerders als serverbeheerders hebben toegang tot de pagina Sitegebruikers.

![Sitegebruikers op Tableau Cloud.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_add_user_siteusers.png)

De pagina Servergebruikers is de enige plek waar u gebruikers aan meerdere sites kunt toewijzen, gebruikers van de server kunt verwijderen en, als de server lokale verificatie gebruikt, gebruikerswachtwoorden opnieuw kunt instellen.

![Een lijst met gebruikers van Tableau Server met de optie om gebruikers toe te voegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_addusers1.png)

## Een gebruiker toevoegen aan de server

Bij het toevoegen van een gebruiker verandert de workflow afhankelijk van of er ten minste één [identiteitspool](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm) is geconfigureerd voor Tableau Server.

### Geen identiteitspools geconfigureerd

Als er geen identiteitspools zijn geconfigureerd, dat wil zeggen dat Tableau Server alleen de gebruikersinrichting en -verificatie gebruikt die zijn geconfigureerd tijdens de installatie van Tableau Server (ook wel de initiële pool genoemd (TSM geconfigureerd)), volgt u de onderstaande stappen om een gebruiker toe te voegen.

1. Selecteer in het sitemenu de optie Alle sites beheren > Gebruikers en klik vervolgens op Gebruikers toevoegen.
    
    Als u een gebruiker aan een site wilt toevoegen, selecteert u de site en gaat u naar de pagina Gebruikers.
    
    ![Een optie om gebruikers toe te voegen aan Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_srv.png)
2. Voer een van de volgende handelingen uit:
    
    - Als de server is geconfigureerd voor **lokale verificatie**, klikt u op Nieuwe gebruiker en voert u een gebruikersnaam in. De beste manier om conflicten tussen gebruikersnaam bij lokale verificatie te voorkomen, is door een e-mailadres voor de gebruikersnaam op te geven. Bijvoorbeeld, _jsmith@voorbeeld.com_ in plaats van _jsmith_.
        
        Gebruikersnamen zijn niet hoofdlettergevoelig. Tekens die niet zijn toegestaan in gebruikersnamen zijn onder andere de puntkomma (;) en komma (,).
    - Als de server is geconfigureerd voor **Active Directory-verificatie**, klikt u op Active Directory-gebruiker. Als u een gebruiker toevoegt vanuit hetzelfde Active Directory-domein waarop Tableau Server draait, wordt de serverdomeinnaam aangenomen en kunt u de AD-groepsnaam typen zonder het domein.
        
        **Opmerking:** voer niet de volledige naam van de gebruiker in. Dit kan fouten veroorzaken tijdens het importproces.
3. Als de server lokale verificatie gebruikt, geeft u het volgende op:
    
    - Weergavenaam: typ een weergavenaam voor de gebruiker (bijv. _John Smith_).
    - Wachtwoord: typ een wachtwoord voor de gebruiker.
    - Wachtwoord bevestigen: typ het wachtwoord opnieuw.
    - E-mail: dit is optioneel en kan later worden toegevoegd in de instellingen van het gebruikersprofiel.
    - Geselecteerde gebruikers zijn serverbeheerders: geef aan of de gebruiker een serverbeheerder moet zijn.
    - Naam (sitelidmaatschap) / siterol: als de gebruiker geen serverbeheerder is, kunt u een gebruiker aan nul of meer sites toewijzen, samen met een siterol voor elke site. U hoeft op dit moment nog geen sitelidmaatschap en siterol te kiezen. Als u geen sitelidmaatschap en siterol opgeeft voor een nieuwe servergebruiker, wordt de gebruiker alleen toegevoegd als servergebruiker, met de siterol Niet-gelicentieerd. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie.
4. Klik op Create (Maken).
    
    ![Voeg een nieuwe gebruiker toe op het Tableau Server-formulier.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_srv2.png)

### Eén of meer identiteitspools geconfigureerd

Wanneer u een gebruiker toevoegt en er zijn een of meer identiteitspools geconfigureerd, moet u eerst een identiteitspool of de initiële pool (TSM geconfigureerd) selecteren, dit is de gebruikersinrichting en -verificatie die in TSM is geconfigureerd tijdens de installatie van Tableau Server.

1. Selecteer in het sitemenu Alle sites beheren > Gebruikers, en klik vervolgens op Gebruikers toevoegen > Nieuwe gebruiker maken.
    
    Als u een gebruiker aan een site wilt toevoegen, selecteert u de site en gaat u naar de pagina Gebruikers.
    
    ![Een optie om gebruikers toe te voegen aan Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_srv_create_new_user.png)
2. Selecteer in het dialoogvenster Nieuwe gebruikers toevoegen de identiteitspool waaraan u de gebruiker wilt toevoegen.
    
    ![Voeg nieuwe gebruikers toe vanuit een initiële pool.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_idpool_select.png)
3. Voer een van de volgende handelingen uit:
    
    - Als de identiteitspool die u in stap 2 hebt geselecteerd, is geconfigureerd voor LOKAAL identiteitenarchief en LOKALE verificatie:
        
        1. Voer in het dialoogvenster Nieuwe gebruiker, in het tekstvak Gebruikersnaam een gebruikersnaam in. De beste manier om conflicten tussen gebruikersnaam bij lokale verificatie te voorkomen, is door een e-mailadres voor de gebruikersnaam op te geven. Bijvoorbeeld, _jsmith@voorbeeld.com_ in plaats van _jsmith_.
            
            Gebruikersnamen zijn niet hoofdlettergevoelig. Tekens die niet zijn toegestaan in gebruikersnamen zijn onder andere de puntkomma (;) en komma (,).
            
            ![Het dialoogvenster Nieuwe gebruiker toevoegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_idpool_local_newuser.png)
        2. Voer de volgende informatie in:
            
            - Weergavenaam: typ een weergavenaam voor de gebruiker (bijv. _John Smith_).
            - Wachtwoord: typ een wachtwoord voor de gebruiker.
            - Wachtwoord bevestigen: typ het wachtwoord opnieuw.
            - E-mail (optioneel): dit is optioneel en kan later worden toegevoegd in de instellingen van het gebruikersprofiel.
            - Geselecteerde gebruikers zijn serverbeheerders: geef aan of de gebruiker een serverbeheerder moet zijn.
            - Siterol: als de gebruiker geen serverbeheerder is, kunt u een siterol toewijzen. U hoeft op dit moment nog geen siterol te kiezen. Als u geen siterol opgeeft voor een nieuwe gebruiker, wordt de gebruiker alleen toegevoegd als servergebruiker, met de siterol Niet-gelicentieerd. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie.
        3. Wanneer u klaar bent, klikt u op Gebruiker maken.
    - Als de identiteitspool die u in stap 2 hebt geselecteerd, is geconfigureerd voor LOKAAL identiteitenarchief met OIDC\-verificatie:
        
        1. Voer in het dialoogvenster Nieuwe gebruiker, in het tekstvak Gebruikersnaam een gebruikersnaam in. De beste manier om conflicten tussen gebruikersnaam bij lokale verificatie te voorkomen, is door een e-mailadres voor de gebruikersnaam op te geven. Bijvoorbeeld, _jsmith@voorbeeld.com_ in plaats van _jsmith_.
            
            Gebruikersnamen zijn niet hoofdlettergevoelig. Tekens die niet zijn toegestaan in gebruikersnamen zijn onder andere de puntkomma (;) en komma (,).
            
            ![Het dialoogvenster Nieuwe gebruiker toevoegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Voer de volgende informatie in:
            
            - Weergavenaam: typ een weergavenaam voor de gebruiker (bijv. _John Smith_).
            - Wachtwoord: typ een wachtwoord voor de gebruiker.
            - Identificatie (optioneel): typ de identificatie die u aan de gebruiker wilt koppelen. Identificatiegegevens worden gebruikt om identiteiten te matchen. Zie [Gebruikersnamen en identificatiedata in Tableau](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm#usernames_identifiers) voor meer informatie.
            - E-mail (optioneel): dit is optioneel en kan later worden toegevoegd in de instellingen van het gebruikersprofiel.
            - Site en Siterol: als de gebruiker geen serverbeheerder is, kunt u een gebruiker aan nul of meer sites toewijzen, samen met een siterol voor elke site. U hoeft op dit moment nog geen sitelidmaatschap en siterol te kiezen. Als u geen sitelidmaatschap en siterol opgeeft voor een nieuwe servergebruiker, wordt de gebruiker alleen toegevoegd als servergebruiker, met de siterol Niet-gelicentieerd. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie.
            - Geselecteerde gebruikers serverbeheerders maken: geef aan of de gebruiker een serverbeheerder moet zijn.
        3. Wanneer u klaar bent, klikt u op Gebruiker maken.
    - Als de identiteitspool die u in stap 2 hebt geselecteerd, is geconfigureerd voor ACTIVE\_DIRECTORY of LDAP identiteitenarchief:
        
        1. Typ de AD- of LDAP-gebruikersnaam zonder het domein. In deze workflow voegt u een gebruiker toe uit hetzelfde Active Directory-domein dat Tableau Server werd geconfigureerd in TSM tijdens de installatie van Tableau Server. Daarom wordt het serverdomein aangenomen en kunt u de AD- of LDAP-gebruikersnaam typen zonder het domein.
            
            **Opmerking:** voer niet de volledige naam van de gebruiker in. Dit kan fouten veroorzaken tijdens het importproces.
            
            ![Gebruikers importeren vanuit Active Directory.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_adduser_idpool_ad.png)
        2. Wanneer u klaar bent, klikt u op Gebruikers importeren.