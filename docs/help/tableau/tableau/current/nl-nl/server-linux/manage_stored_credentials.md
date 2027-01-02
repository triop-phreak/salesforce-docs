---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a06bbe835cd98666d76d04d8834904f89cfcca0185a96da076ddf08089ea018
title: Referenties beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 714256515d62648590b2286bc610e33aa3c50374c096bea07cacbb051b25df08
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opgeslagen referenties voor dataverbindingen beheren

Met opgeslagen referenties kunt u verbinding maken met een databron, zonder dat u om uw referenties wordt gevraagd. De voor uw verbinding opgeslagen referenties kunnen OAuth-toegangstokens zijn of andere inloggegevens, zoals gebruikersnaam en wachtwoord. U kunt opgeslagen referenties beheren op de pagina met accountinstellingen.

Als uw serverbeheerder u op Tableau Server toestemming heeft gegeven om referenties op te slaan, kunt u deze vinden en beheren in het gedeelte Opgeslagen referenties op de pagina Mijn accountinstellingen. Als u het gedeelte Opgeslagen referenties niet ziet, informeer dan bij uw beheerder over de mogelijkheid om referenties op te slaan. Zie [Opgeslagen toegangstokens toestaan](https://help.tableau.com/current/server/nl-nl/allow_saved_tokens.htm) voor meer informatie.

**Opmerking:** Wanneer u Tableau Prep-flows op het web bewerkt, wordt u mogelijk gevraagd om u opnieuw te verifiëren.

## Verbinding testen met gebruik van opgeslagen referenties

Als de connector testfunctionaliteit ondersteunt, kunt u de verbinding testen met behulp van opgeslagen referenties.

1. Open de pagina Accountinstellingen terwijl u bij Tableau Server of Tableau Cloud bent aangemeld.
2. Selecteer in het gedeelte Opgeslagen referenties de link Test naast de bestaande verbinding die u wilt testen.

Deze test bevestigt of Tableau Cloud of Tableau Server toegang heeft tot uw account met behulp van de overeenkomstige opgeslagen referenties. Als de test slaagt, maar u via deze beheerde verbinding geen toegang hebt tot uw data, controleer dan of de referenties die u voor deze verbinding hebt opgegeven juist zijn.

Als u bijvoorbeeld per ongeluk de verbinding met uw persoonlijke Gmail-account hebt gemaakt, maar u gebruikt een ander account om toegang te krijgen tot een Google Analytics-database, moet u de opgeslagen referenties verwijderen en u met het juiste Gmail-account aanmelden voor toegang tot de data.

## Opgeslagen referenties bijwerken

Om ervoor te zorgen dat u na het configureren van een aangepaste OAuth-client ononderbroken toegang hebt tot data uit bestaande Tableau-inhoud, raden we u aan uw opgeslagen referenties bij te werken. U kunt de eerder opgeslagen referenties voor een specifieke connector verwijderen en deze vervolgens opnieuw toevoegen om opgeslagen referenties bij te werken.

Wanneer u opgeslagen referenties opnieuw toevoegt, krijgen zowel nieuwe als bestaande Tableau-inhoud toegang tot de data via de aangepaste OAuth-client die door de serverbeheerder is geconfigureerd. Zie [Een aangepaste OAuth configureren voor een site](https://help.tableau.com/current/server-linux/nl-nl/protected_auth.htm#custom_oauth_server) voor meer informatie over aangepaste OAuth-clients.

1. Meld u aan bij Tableau Server en ga naar de pagina Mijn accountinstellingen.
2. Voer de volgende stappen uit onder Opgeslagen referenties voor databronnen:
    
    1. Klik op Verwijderen naast de opgeslagen referenties voor een connector.
    2. Klik naast dezelfde connector op Toevoegen en volg de prompts om 1) verbinding te maken met de aangepaste OAuth-client waarover uw sitebeheerder u heeft geïnformeerd en om 2) de meest recente inloggegevens op te slaan.

## Alle opgeslagen referenties wissen

Wanneer u Alle opgeslagen referenties wissen selecteert, worden de volgende items uit uw gebruikersaccount verwijderd:

- alle opgeslagen referenties voor verbindingen die in uw account zijn opgeslagen.
    
    **Let op:** Als een van deze opgeslagen referenties is opgeslagen bij gepubliceerde werkmappen of databronnen, wordt met het verwijderen ervan ook de toegang tot de databron vanaf die locaties verwijderd. Dit komt erop neer dat u de "sloten vervangt", ongeacht waar de opgeslagen referenties worden gebruikt.
- Wachtwoorden die u hebt gebruikt om toegang te krijgen tot gepubliceerde data-extracten of werkmappen die ermee zijn verbonden.

## Opgeslagen referenties verwijderen

Als u de toegang van Tableau tot data wilt intrekken, verwijdert u de bijbehorende opgeslagen referenties voor die data uit uw account. Nadat u de referenties hebt verwijderd, moet u zich de volgende keer dat u de data opent, opnieuw voor de data aanmelden. Hierdoor worden nieuwe opgeslagen referenties aangemaakt.

Uw beheerder kan ervoor kiezen dat alle gebruikers dezelfde gedeelde referenties gebruiken om verbinding te maken met een databron. Als dit het geval is, worden de opgeslagen referentie gekoppeld aan de dataverbinding voor alle gebruikers en verschijnt deze niet in het gedeelte Opgeslagen referenties van de pagina Accountinstellingen.

**Opmerking:** Als u een Tableau Server-gebruiker bent en opgeslagen referenties niet kunt verwijderen, vraag dan uw beheerder of de optie Gebruikers mogen toegangstokens opslaan voor databronnen in de serverinstellingen is uitgeschakeld.