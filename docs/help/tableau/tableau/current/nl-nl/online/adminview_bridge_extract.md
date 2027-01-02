---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd31cb7efca81868f5196b36eaf27d1ab6ded15089cb0bd3aad13349401137a7
title: Bridge-extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f0a9e0ea9dc20997345e3df1afaa4bf24be5247bc8d9c8691dad4d99128d43
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bridge-extracten

De beheerweergave Bridge-extracten legt de vernieuwingsactiviteiten van de afgelopen 30 dagen door Tableau Bridge vast.

![Een lijndiagram toont de extractvernieuwingen in de loop van de tijd, vergezeld door een tweede diagram waarin het aantal mislukte extracties op basis van de reden wordt weergegeven.](/tableau/current/nl-nl/online/nl-nl/Img/adminview_bridge_extracts.png)

Deze vooraf gebouwde beheerweergave kan helpen bij het beantwoorden van de volgende vragen die de sitebeheerder kan hebben over vernieuwingen die worden uitgevoerd door een of alle Bridge-clients die bij de site zijn geregistreerd:

- **Foutpercentage:** Hoe vaak slagen en mislukken vernieuwingen? Als vernieuwingen mislukken, waarom?
- **Verzoeken gedaan:** Hoeveel vernieuwingen zijn er gepland?
- **Verstreken tijd:** Hoe lang duren vernieuwingen?
- **Verzadiging:** Hoe druk is elke client?

U kunt de weergave filteren op de clientnaam, het tijdstip waarop de extractdatabron is gemaakt, de naam van de extractdatabron en de duur van de vernieuwing.

### Opmerkingen over deze weergave

- Als u geen data ziet in de beheerweergave, controleer dan of er een Bridge-client aan uw site is gekoppeld. U kunt ook de waarde voor het filter Extract gemaakt in de rechterbovenhoek van de weergave wijzigen.
- Als u in de weergave niet de op duur gebaseerde data ziet die u verwacht, wist u het selectievakje Gem. Duur van vernieuwing (seconden) door te klikken op het pictogram Alle waarden tonen (![Een filterpictogram met een rode X-markering.](/tableau/current/nl-nl/online/nl-nl/Img/adminview_show_all_values.png)).
- Beweeg in de tabel Veelvoorkomende mislukte extractvernieuwingen de muisaanwijzer over elke balk om de fout en de foutdetails te zien. Als er meer dan één databron aan de fout is gekoppeld, wordt in plaats daarvan een sterretje (\*) weergegeven.
- In sommige gevallen ontbreken data over de tabel _Bridge-taken voor extracten_ of zijn deze onvolledig. Dit komt omdat de weergave bepaalde jobs niet bevat, zoals geannuleerde of mislukte jobs. Gebruik _Achtergrondtaken voor extracten_ om extractspecifieke taken te bekijken.