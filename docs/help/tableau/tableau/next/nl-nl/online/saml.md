---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeb0dc1e1f02f574f506e3114ce613dea1417b91f0142ca24d77223da6b9189c
title: SAML
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/saml.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8aaafe950fa678d316748bde4daa6fc59c9f74ac5771ef78e74dcf98f7ed526
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML

SAML (Security Assertion Markup Language) is een XML-standaard waarmee beveiligde webdomeinen gebruikersverificatie- en autorisatiedata kunnen uitwisselen. U kunt Tableau Cloud of Tableau Cloud Manager (TCM) configureren om een externe identiteitsprovider (IdP) te gebruiken om gebruikers te verifiëren via SAML 2.0. Er worden geen gebruikersdata opgeslagen bij Tableau. En door SAML te gebruiken kunt u Tableau toevoegen aan de omgeving voor eenmalige aanmelding van uw organisatie.

Gebruikersverificatie via SAML is niet van toepassing op machtigingen en autorisatie voor Tableau Cloud\-inhoud, zoals databronnen en werkmappen. Het beheert ook niet de toegang tot onderliggende data waarmee werkmappen en databronnen verbinding maken.

**Opmerking:** Tableau Cloud ondersteunt door de serviceprovider geïnitieerde en door IdP geïnitieerde SAML in browsers en in de Tableau Mobile app. SAML-verbindingen vanuit Tableau Desktop moeten door de serviceprovider worden geïnitieerd.

## Verificatieoverzicht

De volgende afbeelding toont de stappen voor het verifiëren van een gebruiker met eenmalige aanmelding in een typische, door een serviceprovider geïnitieerde flow:

![](/tableau/next/nl-nl/online/nl-nl/Img/saml_about_cloud.png)

1. De gebruiker gaat naar de aanmeldpagina van Tableau Cloud of TCM, of klikt op de URL van een gepubliceerde werkmap.
2. Tableau start het verificatieproces door de client om te leiden naar de geconfigureerde IdP.
3. De IdP vraagt de gebruikersnaam en het wachtwoord van de gebruiker op. Nadat de gebruiker geldige referenties heeft ingediend, verifieert de IdP de gebruiker.
4. De IdP stuurt de succesvolle verificatie terug in de vorm van een SAML-reactie naar de client. De client geeft de SAML-reactie door aan Tableau Cloud of TCM.
5. Tableau Cloud of TCM verifieert of de gebruikersnaam in de SAML-reactie overeenkomt met een gebruiker met een licentie die is opgeslagen in de Tableau Cloud-opslagplaats. Als er een overeenkomst wordt geverifieerd, dan reageert Tableau Cloud of TCM op de client met de gevraagde inhoud of informatie.

## Andere artikelen in deze sectie