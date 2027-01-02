---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62dd86df7b77fa575b6dd3530bbeb885d9071d56c4eb35096867beda9aa9391
title: SCIM
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/scim_config_online.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7681793e26f33950ed0f7ab9a7fcf572f4ff2c53528fbd3729a5eb0e9ccd7331
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SCIM

SCIM (System for Cross-domain Identity Management) is een standaardiseringsprotocol voor het automatiseren van de inrichting van gebruikers en groepen voor integratie met cloudgebaseerde identiteitproviders (IdP's), zoals Microsoft Entra ID en Okta.

Tableau Server biedt vanaf versie 2025.3 ondersteuning voor SCIM, zodat IdP's (identiteitsproviders) gebruikersidentiteiten centraal kunnen beheren en tegelijkertijd het proces voor het beheren van gebruikers en groepslidmaatschappen in Tableau Server kunnen stroomlijnen. De IdP gebruikt SCIM om de levenscyclus van een gebruiker in Tableau te beheren, zodat Tableau Server gesynchroniseerd blijft met de inrichtingstoewijzingen in de IdP. Dit type integratie verbetert de beveiliging en verlaagt het aantal handmatige werkzaamheden voor serverbeheerders in Tableau Server.

De SCIM-functionaliteit van Tableau Server is ontworpen om op siteniveau te werken en ondersteunt de volgende verificatie:

- Sitespecifieke SAML-verificatie (vanaf Tableau Server 2025.3.0)
- Verificatie die in TSM is geconfigureerd tijdens de installatie van Tableau Server (geconfigureerd in TSM) en verificatie die is geconfigureerd met identiteitspools (vanaf Tableau Server 2025.3.1)

## SCIM-integratie configureren met Tableau Server

### Stap 1: Zorg dat u aan de vereisten voldoet

Voordat u SCIM-integratie met uw Tableau Server kunt inschakelen, dient u aan de volgende vereisten te voldoen:

- Zorg dat u beheerderstoegang hebt tot Tableau Server.
- U moet de SCIM instellingen van uw IdP kunnen wijzigen voor Tableau Server.
- (Optioneel) Als u extern(e) tokengeneratie en -beheer gebruikt, hebt u het volgende:
    1. Een met Tableau verbonden app gemaakt en geactiveerd. Zie [Met Tableau verbonden apps gebruiken voor toepassingsintegratie](https://help.tableau.com/current/server-linux/nl-nl/connected_apps.htm) als u dit nog niet hebt gedaan.
    2. Een geldige JWT met de volgende scopes: `tableau:users:*` en `tableau:groups:*`

**Opmerking:** Vanwege de firewall van Tableau Server moet u mogelijk een on-premises connector in uw IdP instellen om de SCIM-functionaliteit te laten werken. In Okta moet u bijvoorbeeld [on-premises provisioning (OPP](https://help.okta.com/nl-nl/content/topics/provisioning/opp/opp-architecture.htm)) instellen. In Microsoft Entra ID moet u een [provisioning-agent](https://learn.microsoft.com/nl-nl/entra/identity/hybrid/cloud-sync/what-is-provisioning-agent) instellen.

### Stap 2: SCIM op siteniveau configureren

De procedure die in deze sectie wordt beschreven, wordt uitgevoerd op de site.

U kunt een SCIM-token gebruiken dat door Tableau is gegenereerd. U kunt echter ook het SCIM-token dat door Tableau is gegenereerd omzeilen, en in plaats daarvan een extern gegenereerde JWT (met behulp van een met Tableau verbonden app) gebruiken om SCIM-aanvragen te ondersteunen.

#### SCIM inschakelen met een token dat door Tableau is gegenereerd

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Ga naar de site en klik op Instellingen.
3. Ga naar de kop System for Cross-domain Identity Management (SCIM) en schakel het selectievakje SCIM inschakelen in. Hiermee worden de Basis-URL, Nieuw geheim\-knop en het vervolgkeuzemenu Verificatie ingevuld.
4. Doe het volgende:
    
    1. Kopieer de Basis-URL die moet worden gebruikt in de SCIM-instellingen van uw IdP.
    2. Klik op de knop Nieuw geheim.
    3. Kopieer het geheim en sla het op een veilige locatie op, zodat u het kunt toevoegen aan de SCIM-instellingen van uw IdP.
        
        **Belangrijk:** het geheim wordt pas direct na het genereren weergegeven. Als u het token kwijtraakt voordat u het kunt toepassen op uw IdP, kunt u nogmaals klikken op Nieuw geheim.
    4. Selecteer in het vervolgkeuzemenu Verificatie het verificatietype die u aan SCIM wilt koppelen.
    5. Klik op de knop Opslaan boven- of onderaan de pagina Instellingen.
        
        ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/scim_server.png)

#### SCIM inschakelen met een extern token

Als u een extern token wilt gebruiken, moet u 1) de externe tokenmogelijkheid voor SCIM inschakelen en daarna 2) SCIM inschakelen.

**Stap 1: Extern token inschakelen**

Voordat u SCIM inschakelt, moet u de externe tokenmogelijkheid inschakelen met behulp van TSM.

1. Open als serverbeheerder een opdrachtprompt op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdrachten uit:
    
    1. `tsm configuration set -k features.JWTSupportForSCIM -v true`
    2. `tsm pending-changes apply`
        
        Zie [features.JWTSupportForSCIM](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#scim) voor meer informatie.

**Stap 2: SCIM inschakelen**

Wanneer u SCIM inschakelt, koppelt u een verificatietype dat ingerichte gebruikers zullen gebruiken om zich aan te melden bij Tableau Server. De beschikbare verificatietypen zijn afhankelijk van de verificatie die is geconfigureerd op Tableau Server of de site.

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Navigeer naar de site en klik op Instellingen.
3. Ga naar de kop System for Cross-domain Identity Management (SCIM) en schakel het selectievakje SCIM inschakelen in. Hiermee worden de Basis-URL, Nieuw geheim\-knop en het vervolgkeuzemenu Verificatie ingevuld.
4. Doe het volgende:
    
    1. Kopieer de Basis-URL die moet worden gebruikt in de SCIM-instellingen van uw IdP.
    2. Negeer de knop Nieuw geheim.
    3. Selecteer in het vervolgkeuzemenu **Verificatie** het verificatietype die u aan SCIM wilt koppelen.
    4. Klik op de knop Opslaan boven- of onderaan de pagina Instellingen.

### Stap 3: SCIM inschakelen met de IdP

Nadat u SCIM in Tableau Server hebt ingeschakeld, gebruikt u de stappen in de documentatie van uw IdP om SCIM-ondersteuning in te schakelen met uw identiteitsprovider (IdP).

### Stap 4: Gebruikers en groepen inrichten

Volg de documentatie van uw IdP om gebruikers en groepen in te richten nadat u SCIM-ondersteuning op de site hebt ingeschakeld.

Nadat gebruikers en groepen via SCIM zijn ingericht, mag u de gegevens van een gebruiker, zoals verificatie of siterol, niet rechtstreeks bijwerken via Tableau Server (of de Tableau REST API), met uitzondering van de gevallen die worden vermeld in stap 5 hieronder.

#### Ondersteunde gebruikerskenmerken

Wanneer u gebruikers en groepen inricht via SCIM, respecteert Tableau Server een set kenmerken die door de IdP worden verzonden.Andere kenmerken die de IdP verzendt, worden genegeerd en niet opgeslagen of bijgewerkt in Tableau.

| SCIM-actie | Kenmerken die Tableau respecteert |
| --- | --- |
| Gebruiker maken | `userName`, `siteRoles` |
| Gebruiker bijwerken | `siteRoles`, `active` (waar of onwaar) |
| Groep maken | `displayName` |
| Groep bijwerken | `displayName`, `members`, `minimumSiteRole` |

**Opmerking:** als `siteRoles` niet is opgenomen, wordt de gebruiker gemaakt met de siterol _Viewer_ in Tableau.

### Stap 5: Gebruikers bijwerken voor lokale of wederkerige SSL

Als u SCIM hebt gekoppeld aan verificatie die tijdens de installatie van Tableau Server in TSM is geconfigureerd (ook wel aangeduid als 'Standaardserver (TSM geconfigureerd)' in het verificatiemenu van de SCIM-instelling), volgt u de onderstaande aanvullende stappen om ervoor te zorgen dat gebruikers zich kunnen aanmelden bij Tableau Server.

- **Bij lokale verificatie:** U moet de wachtwoorden van de ingerichte gebruikers in Tableau Server bijwerken voordat deze zich kunnen aanmelden. Zie [Wachtwoorden wijzigen voor gebruikers van één site](https://help.tableau.com/current/server-linux/nl-nl/users_view.htm#ChangePasswords) voor meer informatie over het bijwerken van een gebruiker.

- **Bij wederzijdse SSL:** Zorg ervoor dat Tableau Server het clientcertificaat correct toewijst aan gebruikers. Zie [Een clientcertificaat toewijzen aan een gebruiker bij wederkerige verificatie](https://help.tableau.com/current/server-linux/nl-nl/ssl_mutual_mapping_username.htm) voor meer informatie.

## Over het wijzigen van de verificatie die is gekoppeld aan SCIM

Als het verificatietype dat aan SCIM is gekoppeld wordt gewijzigd, wordt het geheim onmiddellijk ingetrokken en verwijderd door Tableau Server. Hierdoor mislukt het inrichten en zijn gebruikers en groepen in Tableau Server mogelijk niet meer synchroon met de identiteitsprovider (IdP).

U voorkomt synchronisatieproblemen door ervoor te zorgen dat de volgende stappen in de exacte volgorde worden uitgevoerd: 1) selecteer het nieuwe verificatietype, 2) genereer een nieuw geheim en 3) voeg vervolgens het nieuwe geheim toe aan de SCIM-instellingen van de identiteitsprovider.

**Belangrijk:** wanneer het SCIM-verificatietype wordt gewijzigd, wordt het bijgewerkte verificatietype alleen gebruikt door nieuwe gebruikers die na de wijziging zijn ingericht. Bestaande gebruikers kunnen zich blijven verifiëren met de vorige verificatiemethode. Gebruikers die na de verificatiewijziging in SCIM niet meer in de IdP voorkomen, kunnen zich niet meer aanmelden.

## Aanvullende overwegingen

Afhankelijk van het verificatietype waaraan SCIM is gekoppeld, zijn er bepaalde gevolgen waarmee rekening moet worden gehouden na het inschakelen van SCIM.

### Sitespecifieke SAML-verificatie

Sitespecifieke SAML kan niet worden uitgeschakeld als hier een SCIM-configuratie aan is gekoppeld. Als u sitespecifieke SAML moet uitschakelen, moet u een ander verificatietype aan SCIM koppelen of SCIM uitschakelen.

### Verificatie die is geconfigureerd met identiteitspools

Geen aanvullende overwegingen.

**Opmerking:** Als een identiteitspool wordt uitgeschakeld of verwijderd, moet een ander verificatietype aan SCIM worden gekoppeld. Het eerder gegenereerde geheim is niet langer geldig, zodat het maken van gebruikers en groepen mislukt.

### Verificatie die is geconfigureerd in TSM

Als SCIM zo is geconfigureerd dat de verificatie wordt gebruikt die tijdens de installatie van Tableau Server in TSM is ingesteld, kan het wijzigen van de in TSM geconfigureerde verificatie synchronisatieproblemen en mislukte aanmeldingspogingen voor gebruikers veroorzaken.

Als u bijvoorbeeld de TSM-verificatie wijzigt van lokaal in SAML, moeten bestaande gebruikers aan de IdP worden toegevoegd en moet eenmalige aanmelding (SSO) voor Tableau Server worden ingeschakeld. Als de TSM-verificatie wordt gewijzigd van SAML in lokaal, moeten gebruikers worden bijgewerkt zodat hun wachtwoorden worden toegevoegd.