---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d033c6d9d7d20f8098b16567f7ee36ffb075163a6ffb37e5f7e093ea92af9b5f
title: SAML configureren met Salesforce
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bab4c35176b9592c219c391789dd3f5375f8bac208c77e558194d0e711211731
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML configureren met Salesforce

Als u Salesforce hebt geconfigureerd als uw SAML-identiteitsprovider (IdP), kunt u de informatie in dit onderwerp samen met de Salesforce-documentatie gebruiken om Tableau Cloud of Tableau Cloud Manager (TCM) toe te voegen aan toepassingen met eenmalige aanmelding.

**Opmerkingen:** 

- Deze stappen weerspiegelen de Salesforce-toepassing en kunnen zonder onze medeweten worden gewijzigd. Als de hier beschreven stappen niet overeenkomen met de schermen die u in Salesforce ziet, kunt u de algemene [SAML-configuratiestappen](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#SAML), , samen met de documentatie van Salesforce.
- Vanaf februari 2022 is meervoudige verificatie (MFA) met Salesforce een vereiste voor Tableau Cloud en Salesforce.
- De configuratiestappen in de IdP staan mogelijk in een andere volgorde dan wat u ziet in Tableau Cloud of TCM.

## Stap 1: SAML configureren in Tableau Cloud of TCM

Als u de Salesforce-toepassing wilt configureren, hebt u informatie uit de SAML-instellingen van Tableau Cloud of TCM nodig.

1. Meld u aan bij uw Tableau Cloud\-site als sitebeheerder en selecteer Instellingen > Verificatie.
2. Klik op het tabblad Verificatie op de knop Nieuwe configuratie, selecteer SAML in de vervolgkeuzelijst Verificatie en voer vervolgens een naam in voor de configuratie.
    
    ![Schermafbeelding van de verificatie-instellingen voor de Tableau Cloud-site -- nieuwe configuratiepagina](/tableau/next/nl-nl/online/nl-nl/Img/saml_config_site3.png)
    
    **Opmerking:** Van configuraties die vóór januari 2025 zijn gemaakt (Tableau 2024.3), kan de naam niet worden gewijzigd.

Of ga als volgt te werk in TCM:

1. Meld u als cloudbeheerder aan bij TCM en selecteer Instellingen > Verificatie.
2. Schakel het selectievakje Een extra verificatiemethode inschakelen in en selecteer SAML in de vervolgkeuzelijst Verificatie.
3. Klik op de vervolgkeuzepijl Configuratie (verplicht).

## Stap 2: Tableau Cloud\-toepassing configureren in uw IdP

Gebruik een externe clienttoepassing die SAML 2.0 implementeert om een serviceprovider te integreren met uw Salesforce-organisatie. Zie [SAML 2.0-instellingen en -beleid configureren voor de externe clientapp](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) in de Help van Salesforce voor meer informatie.

Als alternatief kunt u de stappen volgen die worden beschreven in [SSO van Salesforce naar Tableau Cloud configureren](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (verouderd) als u nog steeds kunt beschikken over verbonden Salesforce apps.

## Stap 3: Gebruikers toevoegen aan de site voor Tableau Cloud of TCM waarvoor SAML is ingeschakeld

1. Nadat u de Salesforce-configuratiestappen hebt voltooid, keert u terug naar uw Tableau Cloud\-site of TCM.
2. Voltooi de SAML-configuratie door het toevoegen van de gebruikers die u hebt toegewezen op de pagina Toewijzing Salesforce-toepassingsprofiel aan Tableau Cloud of TCM door bestaande gebruikers van Tableau Cloud of TCM te selecteren, of nieuwe gebruikers toe te voegen die u wilt goedkeuren voor SAML.
    
    Wanneer u gebruikers toevoegt of importeert, geeft u ook hun verificatietype op. Op de pagina Gebruikers kunt u het verificatietype van gebruikers op elk gewenst moment wijzigen nadat u ze hebt toegevoegd. Raadpleeg voor meer informatie een van de volgende bronnen:
    
    - Het onderwerp [Gebruikers aan een site toevoegen](https://help.tableau.com/v0.0/online/nl-nl/sites_addusers.htm) of [Gebruikers importeren](https://help.tableau.com/v0.0/online/nl-nl/users_import.htm) voor Tableau Cloud
    - [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/v0.0/online/nl-nl/cloud_manager_users.htm) voor meer informatie over TCM