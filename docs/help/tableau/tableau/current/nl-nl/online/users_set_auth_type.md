---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eaa4266bffead96034561db4be881b308644812987e149880ad3bb8ae74a0cd
title: Het type gebruikersverificatie instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/nl-nl/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 490fb4a910594cdd913ddb5b0c9a63fa488b0fef29d05994cb4d5d2015e9fe1f
description: Set the authentication method for users on a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het type gebruikersverificatie instellen

Op een site met Google, OIDC, Salesforce of SAMLof Tableau Cloud Manager (TCM)-tenant, -site of -cloud kunnen beheerders de verificatiemethode van gebruikers specificeren. Ze kunnen bijvoorbeeld bepalen welke gebruikers toegang hebben tot Tableau Cloud of TCM met hun referenties voor eenmalige aanmelding (SSO).

U kunt de verificatiemethode toewijzen op het moment dat u gebruikers toevoegt aan Tableau Cloud of op elk moment daarna.

**Voor Tableau Cloud**

1. Wanneer u bent aangemeld bij de site van Tableau Cloud, selecteert u **Gebruikers**.
2. Schakel op de pagina gebruikers de selectievakjes naast de gebruikers in aan wie u een verificatietype wilt toewijzen of voor wie u een verificatietype wilt wijzigen.
3. Selecteer Verificatie in het menu Acties.
    
    ![Een actiemenu met de optie voor verificatie.](/tableau/current/nl-nl/online/nl-nl/Img/users_set_authentication.png)
4. Selecteer in het dialoogvenster Verificatie de verificatiemethode of Tableau met meervoudige verificatie.

**Voor TCM**

1. Wanneer u bent aangemeld bij TCM, selecteert u **Gebruikers**.
2. Op de pagina Gebruikers selecteert u het filterpictogram aan de linkerkant van de pagina. Schakel vervolgens het selectievakje Alleen Cloudbeheerders weergeven in.
3. Schakel de selectievakjes in naast de gebruikers waarvan u het verificatietype wilt toewijzen of voor wie u het verificatietype wilt wijzigen.
4. Selecteer Sitelidmaatschap in het menu Acties.
5. In het dialoogvenster Sitelidmaatschap, onder het vervolgkeuzemenu Verificatie voor Tableau Cloud Manager, selecteert u de verificatiemethode of Tableau met MFA.

## Opmerkingen

- In Tableau Cloud, als de verificatie voor de site verandert, ziet u een waarschuwingssymbool in de kolom Verificatie op de pagina Gebruikers wanneer aan een gebruiker die verificatiemethode is toegewezen. Vanaf januari 2025 (Tableau 2024.3) ziet u 'Niet gedefinieerd' in de kolom Verificatie voor een gebruiker als die gebruiker is toegewezen aan een verificatiemethode waarvan de configuratie is verwijderd.
    
    **Opmerking:** Mogelijk ziet u ook 'Niet-gedefinieerd' als het kenmerk `authSetting` is gebruikt in plaats van het `idpConfigurationId` kenmerk bij het toewijzen van een verificatiemethode aan een gebruiker met behulp van de Tableau REST API. Zie de methoden [Gebruiker aan site toevoegen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) en [Gebruiker bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#update_user) in de Help voor Tableau REST API voor meer informatie.
- Als u de verificatie van gebruikers wijzigt van Tableau met meervoudige verificatie naar Google, worden ze de volgende keer dat ze zich aanmelden, doorgestuurd naar de site van uw identiteitsprovider om hun referenties op te geven.
- Als gebruikers zich aanmeldden met hun referenties van een externe identiteitsprovider en u hun verificatietype wijzigt in Tableau met MFA, ontvangen ze een e-mail van Tableau met instructies voor het maken van nieuwe Tableau-referenties als ze nog geen Tableau-referenties hebben.
- Tableau raadt u aan een speciaal sitebeheerders- op cloudbeheerdersaccount toe te wijzen dat altijd is geconfigureerd voor Tableau met meervoudige verificatie. Mochten er dan problemen optreden met uw identiteitsprovider, kunt u met een speciaal toegewezen Tableau-account altijd toegang krijgen tot uw site of tenant.
- Zie [Meervoudige verificatie (MFA) en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm) voor meer informatie over de verificatieoptie Tableau met meervoudige verificatie.