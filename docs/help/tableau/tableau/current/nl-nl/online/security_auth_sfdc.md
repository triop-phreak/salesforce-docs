---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30ea3aba597d50714c55ab096dbcbb2a0d03c8bb3dc7bc9751fc7d2a134fb642
title: Salesforce-verificatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/nl-nl/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00d38c7c142e6621b3078c7fa1783f968df4762a7d41fc903948477b37cff6eb
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Salesforce-verificatie

Als uw organisatie gebruikmaakt van Salesforce, kunt u Tableau Cloud of Tableau Cloud Manager (TCM) inschakelen om Salesforce-accounts te gebruiken voor eenmalige aanmelding (SSO) met meervoudige verificatie via OpenID Connect. Sinds het voorjaar van 2021 biedt Tableau ondersteuning voor een nieuw verificatietype, namelijk Salesforce-verificatie. Sinds oktober 2024 ondersteunt TCM Salesforce-verificatie.

Wanneer u Salesforce-verificatie inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van Salesforce om hun inloggegevens in te voeren, die door Salesforce worden beheerd en daarin zijn opgeslagen. Dit scenario ondersteunt ook scenario's waarin Salesforce voor verificatie samenwerkt met een andere IdP.

## Gebruikersnaam als vereiste

De gebruikersnaam die binnen uw Salesforce-organisatie wordt gebruikt, moet overeenkomen met het gebruikersnaamveld in Tableau Cloud of TCM. Beide gebruikersnamen hebben de vorm van een e-mailadres, maar kunnen niet als e-mailadressen worden gebruikt. Controleer of deze kenmerken overeenkomen. Als dat niet het geval is, configureert het Salesforce-verificatietype dan en raadpleeg vervolgens het onderstaande gedeelte: [Niet-overeenkomende gebruikersnamen](#mismatch).

## Verificatietype wijzigen en configureren

Als uw organisatie al Salesforce gebruikt, Cloud Manager is het in Tableau Cloud of TCM instellen van het verificatietype op Salesforce een proces in drie stappen.

**Voor Tableau Cloud**

1. Ga naar Salesforce en installeer het [Tableau Cloud-verbonden app-pakket](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Om gebruikers toe te staan zich vanuit uw organisatie aan te melden bij Tableau Cloud, moet u de toegang tot uw verbonden app beheren door de juiste profielen of machtigingen toe te wijzen. Stel daarnaast de verbonden app in op Vooraf goedgekeurd door beheerder. Zie [Overige toegangsinstellingen beheren voor een verbonden app](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=nl_NL) voor meer informatie.
2. In Tableau Cloud kunt u als volgt overschakelen naar Salesforce-verificatie:
    
    1. Meld u in Tableau Cloud aan als sitebeheerder.
    2. Selecteer Instellingen > Verificatie, klik op de knop Nieuwe configuratie en selecteer Salesforce in het vervolgkeuzemenu Verificatie.
    3. Voer een naam in voor de configuratie.  
        
        **Opmerking:** Van configuraties die vóór januari 2025 zijn gemaakt (Tableau 2024.3), kan de naam niet worden gewijzigd.
    4. (Optioneel) Als u uw Salesforce-organisatie hebt geconfigureerd om een aangepast domein te gebruiken voor het aanmelden van gebruikers, moet u Tableau Cloud configureren om gebruikers om te leiden naar de aanmeldingspagina. Klik op Mijn domein bewerken om uw Mijn Domein van Salesforce in te voeren. Tableau Cloud verifieert het domein en voegt dit vervolgens als aanmeldings-URL toe.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/to_site_auth_salesforce.png)
3. Voeg nieuwe gebruikers toe (of werk bestaande gebruikers bij), zodat ze Salesforce als hun geconfigureerde verificatietype gebruiken.
    
    - Zie [Gebruikers aan een site toevoegen](https://help.tableau.com/current/online/nl-nl/sites_addusers.htm) om gebruikers toe te voegen.
    - Zie [Het type gebruikersverificatie instellen](https://help.tableau.com/current/online/nl-nl/users_set_auth_type.htm) om de verificatiemethode van een gebruiker bij te werken.

**Voor TCM**

1. Installeer het [Tableau Cloud-verbonden app-pakket](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) in Salesforce. Om gebruikers toe te staan zich vanuit uw organisatie aan te melden bij TCM, moet u de toegang tot uw verbonden app beheren door de juiste profielen of machtigingen toe te wijzen. Stel daarnaast de verbonden app in op Vooraf goedgekeurd door beheerder. Zie [Overige toegangsinstellingen beheren voor een verbonden app](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=nl_NL) voor meer informatie.
2. In TCM kunt u als volgt overschakelen naar Salesforce-verificatie:
    
    1. Meld u als cloudbeheerder aan in TCM.
    2. Selecteer Instellingen > Verificatie en schakel het selectievakje Een extra verificatiemethode inschakelen in.
    3. Selecteer in het vervolgkeuzemenu Verificatie de optie Salesforce.
    4. (Optioneel) Als u uw Salesforce-organisatie hebt geconfigureerd om een aangepast domein te gebruiken voor het aanmelden van gebruikers, moet u TCM configureren om gebruikers om te leiden naar de aanmeldingspagina. Klik op Mijn domein bewerken om uw Mijn Domein van Salesforce in te voeren. TCM verifieert het domein en voegt dit vervolgens als aanmeldings-URL toe.
3. Voeg nieuwe gebruikers toe (of werk bestaande gebruikers bij), zodat ze Salesforce als hun geconfigureerde verificatietype gebruiken.
    
    - Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) om gebruikers toe te voegen.
    - Zie [Het type gebruikersverificatie instellen](https://help.tableau.com/current/online/nl-nl/users_set_auth_type.htm) om de verificatiemethode van een gebruiker bij te werken.

## Problemen oplossen

### Niet-overeenkomende gebruikersnamen

Als bestaande gebruikers in Tableau Cloud gebruikersnamen hebben die niet overeenkomen met hun gebruikersnamen in Salesforce, volgt u deze procedure:

1. Wijzig de bestaande Tableau Cloud-gebruiker naar een siterol zonder licentie om licentieverbruik te voorkomen.
2. Voeg de nieuwe Tableau Cloud-gebruiker toe aan Salesforce-verificatie en zorg ervoor dat de gebruikersnaam overeenkomt met de gebruikersnaam in uw Salesforce-organisatie.
3. Migreer indien nodig eerdere inhoud die eigendom was van de oude gebruikersnaam in Tableau Cloud naar de nieuwe gebruiker.

### Mislukte aanmelding met OAUTH\_APP\_BLOCKED in retour-URL

Dit probleem doet zich voor wanneer een gebruiker die is geconfigureerd met Salesforce-verificatie, zich probeert aan te melden en niet wordt omgeleid. Tableau Cloud geeft het volgende bericht weer:

Aanmelden mislukt. Probeer het opnieuw.

Als u dit bericht blijft ontvangen, leg de statusinformatie hieronder dan vast en stuur deze naar klantondersteuning.

Bovendien staat in de retour-URL in de browser van de gebruiker de volgende tekenreeks:

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Dit geeft aan dat de verbonden toepassing binnen Salesforce door uw organisatie wordt geblokkeerd. Sommige Salesforce-klanten die de nadruk op beveiliging leggen, blokkeren alle verbonden toepassingen en implementeren een API-toelatingslijst die voorkomt dat de verbonden toepassing werkt.

Om dit te verhelpen, moet u ervoor zorgen dat de verbonden [Tableau Cloud - Salesforce-gebruikersaanmelding via OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB)\-toepassing is geïnstalleerd en over de juiste gebruikersprofielen en machtigingen beschikt.  
Zie voor meer informatie:

- [Toegang tot een verbonden app beheren](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Overige toegangsinstellingen beheren voor een verbonden app](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### Kan de configuratienaam niet bewerken

Van configuraties die vóór januari 2025 zijn gemaakt (Tableau 2024.3), kan de naam niet worden gewijzigd..