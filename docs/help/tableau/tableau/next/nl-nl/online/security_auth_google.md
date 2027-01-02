---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c4a85434f4fd3bb34adeea6e01b4353eafd3ed9bfe35c753fb77067752276f9
title: Google-verificatie
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/security_auth_google.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e3e35b03c35504e523eba581c3bd8b2c3a7600937a260121f9b2d0d727f48ea
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Google-verificatie

Als uw organisatie gebruikmaakt van Google, kunt u Tableau Cloud of TCM inschakelen om Google-accounts te gebruiken voor eenmalige aanmelding (SSO) met meervoudige verificatie via OpenID Connect. Tableau ondersteunt Google-verificatie als verificatietype. Wanneer u Google-verificatie inschakelt, worden gebruikers doorgestuurd naar de aanmeldingspagina van Google om hun referenties in te voeren, die door Google worden opgeslagen en beheerd.

## Verificatietypen configureren

Als uw organisatie al gebruikmaakt van Google, stelt u in Tableau Cloud of TCM het verificatietype in op Google Cloud Manager.

**Voor Tableau Cloud**

1. Meld u als sitebeheerder aan bij Tableau Cloud.
2. Selecteer Instellingen > Verificatie, klik op de knop Nieuwe configuratie en selecteer Google in de vervolgkeuzelijst Verificatie.
    
    **Opmerking:** als Google niet in de lijst met beschikbare opties staat, is Google-verificatie al ingeschakeld voor uw site.
3. Voer een naam voor de configuratie in en klik op Wijzigingen opslaan.
    
    ![](/tableau/next/nl-nl/online/nl-nl/Img/to_site_auth_google.png)
    
    **Opmerking:** Van configuraties die vóór januari 2025 zijn gemaakt (Tableau 2024.3), kan de naam niet worden gewijzigd.
4. voeg nieuwe gebruikers toe (of werk bestaande gebruikers bij), zodat ze Google als hun geconfigureerde verificatietype gebruiken.
    
    - Zie [Gebruikers aan een site toevoegen](https://help.tableau.com/v0.0/online/nl-nl/sites_addusers.htm) om gebruikers toe te voegen.
    - Zie [Het type gebruikersverificatie instellen](https://help.tableau.com/v0.0/online/nl-nl/users_set_auth_type.htm) om de verificatiemethode van een gebruiker bij te werken.

**Voor TCM**

1. Meld u als cloudbeheerder aan bij TCM.
2. Selecteer Instellingen > Verificatie en schakel het selectievakje Een extra verificatiemethode inschakelen in.
3. Selecteer in het vervolgkeuzemenu Verificatie de optie Google.
4. voeg nieuwe gebruikers toe (of werk bestaande gebruikers bij), zodat ze Google als hun geconfigureerde verificatietype gebruiken.
    
    - Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/v0.0/online/nl-nl/cloud_manager_users.htm) om gebruikers toe te voegen.
    - Zie [Het type gebruikersverificatie instellen](https://help.tableau.com/v0.0/online/nl-nl/users_set_auth_type.htm) om de verificatiemethode van een gebruiker bij te werken.