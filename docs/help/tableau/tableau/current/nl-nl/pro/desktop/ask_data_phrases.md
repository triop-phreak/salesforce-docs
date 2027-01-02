---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed18de8d17dc9ff3eb8abe9f9eee10adaec75f1f9d967b94f1265950aecaf577
title: Ondersteunde analytische functies voor Data opvragen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0ec5073a42577d10e3341fa68aac0a3c7f9aa8ba2adb944709acab7a99b8ffa
description: Belangrijke wijzigingen voor Data opvragen en Statistieken
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ondersteunde analytische functies voor Data opvragen

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

Data opvragen ondersteunt de belangrijkste analytische functies van Tableau, waaronder aggregaties, groepering, sortering en numerieke en categorische filtering.

**Opmerking:** Data opvragen vereist analytische zinnen in het Engels, maar werkt uitstekend met niet-Engelstalige data. U kunt bijvoorbeeld vragen "how many pedidos where fruta is manzanas" als u Spaanse data hebt over de bestellingen van fruit voor een supermarkt.

### Aggregaties

Wanneer u Data opvragen gebruikt, dan zijn dit voorbeelden van aggregatiezinnen: 'Som van verkopen', 'Gemiddelde winst' of 'Aantal klanten'. U kunt ook veelgebruikte synoniemen voor deze termen gebruiken, zoals 'mean' voor gemiddelde of 'cnt' (count) voor aantal.

- Som
- Gemiddeld
- Mediaan
- Aantal
- Aantal unieke waarden
- Minimum
- Maximum

### Groepering

Groeperingszinnen bevatten het woord 'per', zoals bijvoorbeeld 'per regio' en 'per verkoop'.

Deze expressie komt overeen met het plaatsen van een dimensie of niet-geaggregeerde meetwaarde op de Kolommen- of Rijen-container tijdens het autoriseren van een standaard Tableau-visualisatie.

### Sorteren

Voorbeelden van sorteringszinnen zijn 'sort Products in ascending order by sum of Profit' of 'sort Customer Name in alphabetical order'. U kunt ook synoniemen gebruiken zoals 'from smallest' voor een oplopende volgorde en 'from largest' voor aflopend.

- Oplopend
- Aflopend
- Alfabetisch

### Numerieke filters

Met Data opvragen kunt u data filteren op het numerieke bereik waarin u geïnteresseerd bent, en vervolgens [dat bereik verfijnen indien nodig](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data.htm#Customize_fields). Een voorbeeld van een zin is 'sum of Sales at least $2,000' of 'prices between $10 and $20'.

- Minstens
- Hoogstens
- Tussen

### Numerieke limieten (bovenste en onderste waarden)

U kunt snel de bovenste en onderste waarden van een veld bekijken met zinnen als 'top 10 cars sold last year' of 'bottom Region by average Profit'.

- Boven
- Onder

Data opvragen ondersteunt ook algemene termen die mensen vaak gebruiken bij hun data, zoals 'low', 'high', 'lowest', en 'highest'. Met op valuta gebaseerde velden kunt u synoniemen voor deze termen gebruiken, zoals 'cheap' voor 'low' en 'expensive' voor 'high' (bijvoorbeeld 'show me the cheapest houses in Ballard').

### Categorische filters voor tekstwaarden

Met categorische filters kunt u de data beperken tot de specifieke tekstwaarden waarin u geïnteresseerd bent. Hieronder vindt u voorbeelden voor elk type filter:

- Is (bijvoorbeeld: 'State is "Ohio"')
- Is not ('State is not "Ohio"')
- Starts with ('State starts with "O"')
- Ends with ('State ends with "O"')
- Contains ('State contains "O"')
- Does not contain ('State does not contain "hi"')

### Tijdfiltering

Data opvragen ondersteunt filteren op tijd met zinnen als 'Sales in the last 10 years' of 'Profit between 2012 and 2014'. U kunt ook synoniemen van onderstaande zinnen gebruiken, zoals 'start in' in plaats van 'start op'.

- In (gevolgd door specifieke datum)
- Vorige
- Laatste
- Volgen
- Volgende
- Tussen
- Start op
- Eindigt op

**Tip:** U kunt ook [verschillen vergelijken in de tijd](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data.htm#Compare) met tabelberekeningen.