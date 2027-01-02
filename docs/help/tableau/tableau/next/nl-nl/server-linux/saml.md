---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af7d1b14f6b1ff17eb73bb29a593f760638850e73c5415a54628f7ef8eac17e0
title: SAML
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/saml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfea2656ac5cafc5086174e186c31ef8f12e76d9ca59bae2d1f257db571d820b
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML

SAML (Security Assertion Markup Language) is een XML-standaard waarmee beveiligde webdomeinen gebruikersverificatie- en autorisatiedata kunnen uitwisselen. U kunt Tableau Server configureren om een externe identiteitsprovider (IdP) te gebruiken om gebruikers te verifiëren via SAML 2.0. Er worden geen gebruikersdata opgeslagen bij Tableau. En door SAML te gebruiken kunt u Tableau toevoegen aan de omgeving voor eenmalige aanmelding van uw organisatie.

U kunt SAML serverbreed gebruiken, of u kunt sites afzonderlijk configureren. Hier is een overzicht van die opties:

- **Serverbrede SAML-verificatie.** Eén SAML IdP-toepassing voert de verificatie voor alle Tableau Server-gebruikers uit. Gebruik deze optie als uw server alleen de standaardsite heeft. In dat geval is het namelijk niet nodig om SAML specifiek voor sites te configureren. U kunt serverbrede SAML ook gebruiken in omgevingen met meerdere sites. Maar gebruikers zijn beperkt tot één IdP voor alle sites.
- **Serverbrede lokale verificatie en sitespecifieke SAML-verificatie.** In een omgeving met meerdere sites kunnen gebruikers voor wie SAML-verificatie op siteniveau niet is ingeschakeld, aanmelden met lokale verificatie.
- **Serverbrede SAML-verificatie en sitespecifieke SAML-verificatie.** In een omgeving met meerdere sites verifiëren alle gebruikers zich via een SAML IdP die is geconfigureerd op siteniveau. U specificeert een serverbrede standaard SAML IdP voor gebruikers die tot meerdere sites behoren.

Als u sitespecifieke SAML wilt gebruiken, moet u serverbrede SAML configureren voordat u afzonderlijke sites configureert. SAML bij de server hoeft niet te zijn ingeschakeld om de sitespecifieke SAML te laten functioneren, maar dit moet wel worden geconfigureerd.

Gebruikersverificatie via SAML is niet van toepassing op machtigingen en autorisatie voor Tableau Server\-inhoud, zoals databronnen en werkmappen. Het beheert ook niet de toegang tot onderliggende data waarmee werkmappen en databronnen verbinding maken.

**Opmerkingen:**

- Tableau Server ondersteunt zowel door de serviceprovider geïnitieerde als door IdP geïnitieerde SAML in browsers en in de Tableau Mobile app. SAML-verbindingen vanuit Tableau Desktop moeten door de serviceprovider worden geïnitieerd.
- Identiteitspools zijn een methode die is ontworpen ter aanvulling en ondersteuning van aanvullende opties voor gebruikersinrichting en verificatie die u mogelijk nodig hebt in uw organisatie. Deze methode ondersteunt alleen OpenID Connect (OIDC)-verificatie. Zie [Gebruikers inrichten en verifiëren met identiteitspools](https://help.tableau.com/v0.0/server-linux/nl-nl/identity_pools.htm) voor meer informatie.

## Verificatieoverzicht

De volgende afbeelding toont de stappen voor het verifiëren van een gebruiker met eenmalige aanmelding in een typische, door een serviceprovider geïnitieerde flow:

![Eenmalige aanmelding via SAML](/tableau/next/nl-nl/server-linux/nl-nl/Img/saml_about.png)

1. De gebruiker gaat naar de aanmeldpagina van Tableau Server of klikt op de URL van een gepubliceerde werkmap.
2. Tableau start het verificatieproces door de client om te leiden naar de geconfigureerde IdP.
3. De IdP vraagt de gebruikersnaam en het wachtwoord van de gebruiker op. Nadat de gebruiker geldige referenties heeft ingediend, verifieert de IdP de gebruiker.
4. De IdP stuurt de succesvolle verificatie terug in de vorm van een SAML-reactie naar de client. De client geeft de SAML-reactie door aan Tableau Server.
5. Tableau Server verifieert of de gebruikersnaam in de SAML-reactie overeenkomt met een gebruiker met een licentie die is opgeslagen in de Tableau Server-opslagplaats. Als er een overeenkomst wordt geverifieerd, dan reageert Tableau Server op de client met de gevraagde inhoud.

## Andere artikelen in deze sectie