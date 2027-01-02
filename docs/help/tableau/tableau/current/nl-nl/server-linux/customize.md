---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 666bea80a39551e27e65010711cb8ee814c0cf297458a13de90a61c7e7493f35
title: Uw server aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9356c07b6ac05b91509cbf5f405b027a7831cf86e3e11c204e23c46ac3f91130
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw server aanpassen

U kunt de webpagina's van Tableau Server aanpassen om ze voor uw bedrijf of groep te personaliseren. De volgende aanpassingen zijn mogelijk:

- De servernaam wijzigen die op het browsertabblad, de knopinfo en de berichten wordt weergegeven.
- De logo’s wijzigen die in de webomgeving aanwezig zijn.
    
    Zie [tsm customize](https://help.tableau.com/current/server-linux/nl-nl/cli_customize.htm) voor meer informatie.
- De taal instellen die wordt gebruikt voor de webomgeving en de landinstelling kiezen die voor weergaven wordt gebruikt. Zie [Taal en landinstelling voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/lang_intro.htm).
- Installeer aangepaste lettertypen op Tableau Server en op clientcomputers die met Tableau Server verbinden. Zie [Aangepaste lettertypen gebruiken in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/customize_fonts.htm).
- Voeg een aangepaste opmerking toe op de aanmeldingspagina voor de server. Met de instelling Aanmelden kunt u tekst toevoegen. U kunt eventueel een URL toevoegen om van de tekst een link te maken. Deze opmerking wordt ook weergegeven als een gebruiker een aanmeldingsfout krijgt.
    
    Aangepaste notities worden niet weergegeven op Tableau Mobile. Als Tableau Server is geconfigureerd met [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm), wordt de opmerking over aanpassing voor aanmelding weergegeven op de startpagina van Tableau Server onder alle aanmeldingsopties, en op de pagina waar gebruikers van uw initiële pool (TSM geconfigureerd) hun gebruikersnaam en wachtwoord invoeren.
    
    Om een aangepaste opmerking in te stellen meldt u zich aan bij een site op Tableau Server. Selecteer in het navigatiedeelvenster aan de linkerkant Alle sites beheren uit de vervolgkeuzelijst met sites. Selecteer Instellingen en voeg een bericht toe aan Aanmelden aanmelden aanpassen.
    
    Zie [Serverinstellingen (algemeen en aanpassing)](https://help.tableau.com/current/server-linux/nl-nl/maintenance_set.htm#SignInCustom) voor meer informatie.
- Voeg een aangepast bericht toe aan de welkomstbanner op de startpagina, zodat alle servergebruikers deze kunnen zien. Het aangepaste bericht kan maximaal 240 tekens aan tekst en hyperlinks bevatten, plus één alinea-einde. Beheerders kunnen ook de standaard Tableau-welkomstbanner voor de server uitschakelen.
    
    Om een aangepaste welkomstbanner in te stellen, meldt u zich eerst aan bij een site op Tableau Server. Selecteer in het navigatiedeelvenster aan de linkerkant Alle sites beheren uit de vervolgkeuzelijst met sites. Selecteer Instellingen en navigeer vervolgens naar de pagina Aangepast.

Beheerders en projectleiders kunnen ook afbeeldingen voor projecten in miniatuurweergave toevoegen. Zie [Een projectafbeelding toevoegen](https://help.tableau.com/current/server-linux/nl-nl/custom_projectimage.htm) voor meer informatie.

## Andere artikelen in deze sectie