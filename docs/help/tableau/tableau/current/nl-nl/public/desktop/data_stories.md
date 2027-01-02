---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3d46fdc53abd516a5aafd74ebab136e963349bb6d469f79645ddbbce3e8251c
title: Een Tableau-dataverhaal maken (alleen Engels)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bcd70ce4f45dc5b8f60fe8bfc419aa3364bb450b24e280af3421549487d5984
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Tableau-dataverhaal maken (alleen Engels)

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Als u ooit een uitvoerige samenvatting van uw Tableau-dashboard hebt geschreven, weet u dat dit tijdrovend kan zijn. Het kost tijd om te kiezen welke inzichten u wilt delen, en u moet uw samenvattingen herschrijven telkens wanneer de data worden bijgewerkt. Tableau-dataverhalen genereert automatisch verhalende inzichten binnen uw dashboard, waardoor u tijd bespaart en relevante inzichten naar boven haalt. Terwijl u de visualisaties in uw dashboard verkent, worden de verhalen geschreven door Dataverhalen aangepast, zodat u dieper in de data kunt duiken en sneller belangrijke inzichten kunt identificeren.

Van waar u al in Tableau werkt, kunt u snel het Dataverhaal\-object toevoegen aan uw dashboard. En u kunt de termen en statistieken aanpassen die in uw verhaal worden gebruikt, zodat Dataverhalen de taal spreekt die uw bedrijf gebruikt.

Tegenwoordig kunt u overal waar u Tableau gebruikt een Tableau-dataverhaal schrijven en bekijken. Nadat u uw verhaal hebt gemaakt, kunt u uw Dataverhaal ook bekijken in Tableau Mobile. Dataverhalen worden echter niet meegenomen als u uw dashboard exporteert, bijvoorbeeld naar een PDF.

## Begrijpen hoe Dataverhalen met data omgaat

Voor het schrijven van Dataverhalen maakt Tableau gebruik van een service die wordt gehost in uw Tableau Cloud- of Tableau Server-omgeving. Wanneer u [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm) of een Dataverhaal vanaf een dashboard bekijkt, stuurt Tableau de bijbehorende werkbladdata naar de omgeving waarbij u bent ingelogd (dat wil zeggen uw Tableau Cloud-site of uw Tableau Server-instantie), met behulp van de beveiligingsstandaarden die worden beschreven in [Beveiliging in de Cloud](https://help.tableau.com/current/online/nl-nl/to_security.htm) en [Beveiliging in Tableau Server](https://help.tableau.com/current/server/nl-nl/security.htm). Dataverhalen kunnen worden geschreven en bekeken vanaf elke plek waar u Tableau gebruikt.

## Meer informatie over het schrijven van Dataverhalen

Tableau-dataverhalen wordt aangestuurd door op regels gebaseerde natuurlijke taalgeneratie (NLG). Dataverhalen voert geautomatiseerde analyses uit om relevante en nauwkeurige feiten over de onderliggende data te bepalen, van basisberekeningen tot meer geavanceerde statistieken. Om een verhaal te schrijven, gebruikt Dataverhalen een bibliotheek met vooraf gedefinieerde taalsjablonen om deze feiten te synthetiseren tot inzichten in natuurlijke taal. Dataverhalen verwerkt deze sjablonen tijdens de looptijd, waarbij gebruik wordt gemaakt van de meest up-to-date beknopte data van het Tableau-werkblad waarmee het is verbonden. U kunt gebruik maken van de [aangepaste taalfunctie](https://help.tableau.com/current/pro/desktop/nl-nl/data_stories_customize.htm) om uw eigen taalsjablonen te genereren, functies toe te voegen en bedrijfsregels te definiëren, zodat u een Dataverhaal kunt opbouwen dat relevanter is en meer context heeft.

**Opmerking:** Dataverhalen maakt geen gebruik van generatieve AI, large language models (LLM's) of machine learning om inzichten en verhalen te schrijven.

## Dataverhalen beheren voor uw site

Tableau-beheerders kunnen kiezen of Tableau-dataverhalen beschikbaar zijn voor hun site. Dataverhalen zijn standaard ingeschakeld.

1. Meld u aan bij uw Tableau-site.
2. Kies **Instellingen** in het linkerdeelvenster.
3. Scrol vanuit het tabblad **Algemeen** naar de sectie **Beschikbaarheid van Dataverhalen**.
4. Kies of u Dataverhalen wilt **Inschakelen** of **Uitschakelen**.

**Opmerking:** Als Dataverhalen zijn uitgeschakeld, worden de Dataverhalen hersteld die al in de dashboards aanwezig waren als u de functie weer inschakelt.

## Andere artikelen in deze sectie