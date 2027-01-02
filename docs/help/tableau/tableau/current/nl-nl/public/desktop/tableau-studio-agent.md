---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48d1555d5c824f08878d7656a58dc6076b13a76d09ba416c29fb393684592485
title: Tableau Agent gebruiken voor Tableau Studio
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a44e90256c29b0ed9ff27502d6ef549d8ca6813ce28ff15f1a83b75a6a69fd6c
description: Tableau Agent is een AI-gestuurde authoring-assistent die is ingebouwd in Tableau Studio
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Agent gebruiken voor Tableau Studio

Tableau Agent is een AI-gestuurde authoring-assistent die is ingebouwd in Tableau Studio. Hiermee kunt u visualisaties maken en deze verfijnen via natuurlijke gesprekken.In plaats van diagrammen, berekende velden en werkbladen vanaf het begin handmatig te configureren, beschrijft u wat u wilt. Tableau Agent doet de rest en gebruikt uw verbonden databron om wijzigingen rechtstreeks in Tableau Studio voor te stellen, te bouwen en toe te passen.

## Algemene vereisten

Zorg ervoor dat u aan de volgende vereisten voldoet:

1. Download en installeer Tableau Desktop-versie 2026.3.1 en zorg ervoor dat uw productcode is ingericht voor Tableau Studio.
2. Controleer of u over Creator- of hogere sitemachtigingen beschikt.
3. Schakel Tableau Agent in voor uw site.
4. Meld u aan bij een Tableau-site met een geschikte licentie:
    
    **Tableau Cloud**: vereist Tableau Cloud+, Tableau+ of een Tableau Cloud-proefsite.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
    
    **Tableau Server** (versie 2026.3 en hoger): vereist Tableau Server+.Als u een aangepaste gateway met OAuth-verificatie gebruikt, is Tableau Agent in Dashboards niet beschikbaar.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

**Opmerking**: als u geen Tableau+, Tableau Cloud+ of Tableau Server+ hebt, kunt u een proefversie van een nieuwe Tableau Cloud-site gebruiken om Tableau Studio te verkennen.Met de proefversie wordt een nieuwe Tableau Cloud-site gemaakt die losstaat van een bestaande site.Om te beginnen [meldt u zich aan voor een proefversie](https://www.tableau.com/nl-nl/products/trial).Meld u vervolgens aan als sitebeheerder bij de proefsite en schakel Tableau Agent in.Zie [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial) voor meer informatie.  
  
Als u Tableau+, Tableau Cloud+ of Tableau Server+ gebruikt, hebt u geen proefversie nodig.Download de nieuwste versie van Tableau Desktop en meld u aan met uw inloggegevens.Sitebeheerders moeten de Tableau Agent-site-instelling inschakelen voor alle gebruikers.

## Tableau Agent instellen

Wanneer u Tableau Agent voor het eerst start, moet u de Anthropic-EULA accepteren en een projectdirectory kiezen om uw projectbestanden in op te slaan.

### Tableau Agent aanroepen

U kunt de agent op twee manieren openen:

- Menu Uitbreidingen: vouw het menu Uitbreidingen uit en selecteer Tableau Agent.
- Tableau Agent-pictogram: selecteer het Agent-pictogram aan de rechterkant van de werkbalk in Tableau Studio.

### De Anthropic-EULA accepteren

Accepteer de Anthropic-EULA wanneer u hierom wordt gevraagd voordat u Tableau Agent in Tableau Studio gebruikt.

1. Start Tableau Studio.
2. Roep Tableau Agent aan.
3. Bekijk en accepteer de Anthropic-EULA om door te gaan.
4. Controleer of er aanvullende beheerdersgoedkeuringen vereist zijn als uw organisatie het beleid centraal beheert.

### Hoe Tableau Agent uw data beveiligt

De manier waarop Tableau Agent uw data en interacties beveiligt is afhankelijk van of de Tableau-site waarmee u bent verbonden zich op Tableau Cloud of Tableau Server bevindt:

- **Tableau Cloud:** Tableau Agent wordt mogelijk gemaakt door de Einstein Vertrouwenslaag.Wanneer u met de agent communiceert, worden uw data en uw gesprekken niet door het LLM opgeslagen. Bovendien worden er nooit klantdata gebruikt om globale modellen te trainen.
- **Tableau Server**: Tableau Agent maakt rechtstreeks verbinding met de aangewezen LLM-provider van uw organisatie.Omdat deze aanvragen de Einstein Vertrouwenslaag omzeilen, vallen PII-bescherming, dataretentie en beveiliging strikt onder de ondernemingsovereenkomst van uw organisatie met de LLM-provider.

Als u de standaard Tableau Agent-configuratie gebruikt zonder verbinding te maken met een aangepaste Salesforce-organisatie, wordt u automatisch verbonden met een gedeelde, veilige Salesforce-organisatie.In deze standaard configuratie zijn de Einstein Vertrouwenslaag en generatieve AI vooraf ingeschakeld, wat zorgt voor directe, kant-en-klare databescherming.

Als u bent verbonden met een geconfigureerde Salesforce-organisatie, maakt de Einstein Vertrouwenslaag gebruik van op patronen gebaseerde datamaskering om persoonlijk identificeerbare informatie (PII) te beschermen voordat prompts naar de LLM worden verzonden.

De Einstein Vertrouwenslaag is een veilige AI-architectuur, die is ingebouwd in het Salesforce-platform.Het bestaat uit een reeks overeenkomsten, beveiligingstechnologie en data- en privacycontroles die worden gebruikt om uw bedrijf te beveiligen terwijl u experimenteert met generatieve AI-oplossingen.

Als extra beveiligingslaag zorgt de Einstein Vertrouwenslaag ervoor dat de LLM zowel de prompt als het antwoord onmiddellijk na verwerking vergeet.

Zie [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) voor meer informatie.

## Tableau Agent gebruiken om uw data te helpen visualiseren

Met ingebouwde diagramsjablonen, Tableau-skills en een nauwe integratie met het oppervlak voor het creëren in Tableau is Tableau Agent ontworpen om uw pad van ruwe data naar zinvol inzicht te versnellen.

Wanneer uw Tableau Agent-venster is geopend, kunt u natuurlijke taal gebruiken om visualisaties te maken, problemen met berekeningen op te lossen of te brainstormen over de beste manier om uw verhaal te vertellen.

Vraag om het diagram dat u wilt, zoals een staaf-, lijn- of watervaldiagram of een boxplot.De agent kiest een overeenkomende sjabloon (u ziet 'Overeenkomende sjabloon' in de chat) en bindt deze opnieuw aan uw databron en velden.Er is geen sjablonengalerij om door te bladeren, omdat alleen de agent de sjablonen kan gebruiken.Studio kan ook bladwijzers (.tbm-bestanden) uit uw map Bladwijzers als sjablonen gebruiken.

Tableau-skills zijn schriftelijke instructies voor een bepaald soort taak.U vindt ze in de bibliotheek Skills.De agent gebruikt een skill wanneer dit passend is, of u kunt er zelf een aanroepen met /skill-name.

### Toegang krijgen tot uw chatgeschiedenis

Gebruik de chatgeschiedenis om eerdere werkzaamheden voort te zetten, in plaats van bij elke nieuwe sessie opnieuw te beginnen.

1. Open Chatgeschiedenis in de rechterbovenhoek van het Agent-venster.
2. Zoek in eerdere chats op onderwerp.
3. Start een nieuwe chat wanneer u een schone context wilt.
4. Om dubbel werk te voorkomen, kunt u eerdere resultaten en assets hergebruiken waar van toepassing.

Tableau Agent kan details uit verschillende chats onthouden, zoals uw voorkeuren en context over uw werk, en gebruikt deze herinneringen om antwoorden op u af te stemmen.U kunt geen herinneringen bekijken of beheren in het Tableau Agent-venster.De agent schrijft ze naar een map in uw Mijn Tableau-opslagplaats: Mijn Tableau-opslagplaats/Tableau Agent/.memories.

### Agentmodi gebruiken

Tableau Studio ondersteunt verschillende manieren van werken, afhankelijk van de complexiteit en snelheid van de taak.

#### Planningsmodus

Gebruik de planningsmodus voor langere taken met intensieve bewerkingen voor redeneringen of tokens.

- Deze modus is het meest geschikt voor analyse in meerdere stappen en aanvragen met een hogere ambiguïteit.
- De planningsmodus moedigt de agent aan om weloverwogen te redeneren voordat deze actie onderneemt.
- Handig als u iteratieve planning en verfijning verwacht.

#### Automatische uitvoeringsmodus

De automatische uitvoeringsmodus gebruiken

- De agent werkt met minder onderbrekingen voor routineflows.
- Ideaal als u een snellere end-to-end-uitvoering wilt.
- Het best te combineren met een vertrouwde projectconfiguratie en duidelijke prompts.

### Skills gebruiken

Tableau Studio-skills zijn herbruikbare workflows en beheerde mogelijkheden die zijn ontworpen om Tableau Agent te helpen bij gespecialiseerde taken in Tableau Studio.In plaats van herhalende of complexe processen handmatig uit te voeren, zoals het controleren van de datakwaliteit, het oplossen van problemen met defecte berekeningen, het beoordelen van werkmappen of het wissen van dubbele werkbladen, kunt u uw doelen in begrijpelijke taal beschrijven.Tableau Agent identificeert en past vervolgens automatisch de juiste skills toe, rechtstreeks binnen uw authoring-workflow.

Er zijn twee primaire categorieën skills: ingebouwde skills en aangepaste skills.

#### Ingebouwde skills

Tableau Studio wordt geïnstalleerd met een groot aantal skills die door Tableau zijn gemaakt om u op weg te helpen.We voegen regelmatig meer ingebouwde skills toe.

#### Aangepaste skills

Als u Tableau Agent verder wilt uitbreiden dan de standaard mogelijkheden, kunt u uw eigen skill bouwen of in Tableau Exchange vooraf gebouwde skills vinden die passen bij uw specifieke werk.

### Een vorig bericht bewerken

Bewerk een vorig bericht om terug te gaan naar een eerder punt in de chat en een andere richting in te slaan.Gebruik dit wanneer het pad van een prompt afdwaalt of wanneer u alternatieve richtingen wilt vergelijken.

Als u een bericht bewerkt, verandert alleen het gesprek.Hiermee worden wijzigingen die de agent in uw werkmap heeft aangebracht niet ongedaan gemaakt, dus alle werkbladen, berekeningen of opmaak die de agent heeft gemaakt, blijven zoals ze zijn.Om wijzigingen in de werkmap terug te zetten, gebruikt u Ongedaan maken in Tableau.

1. Wijs in het Tableau Agent-venster met de muis het bericht aan dat u wilt wijzigen.
2. Selecteer het bewerkingspictogram (potlood).
3. Werk het bericht bij en selecteer vervolgens Verzenden.Om uw wijzigingen te negeren, selecteert u Annuleren.

**Opmerking**: u kunt het eerste bericht in een chat niet bewerken.Als u zo ver terug moet gaan, start dan in plaats daarvan een nieuwe chat.