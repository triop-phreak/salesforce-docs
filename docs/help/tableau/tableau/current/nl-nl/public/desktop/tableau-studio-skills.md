---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13a15d1c9491a77bcac56291d004f7b21c7050c1b71d482017fdc015a656f9cf
title: Tableau Studio-skills toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4427cbd012ddaff29d2a27fff182f5019d64ed44274532d7a899f58b519f3ebd
description: Tableau Studio-skills zijn beheerde mogelijkheden en herbruikbare analyseworkflows waarmee Tableau Agent gespecialiseerde taken in Tableau Studio kan uitvoeren
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Studio-skills toevoegen

Tableau Studio-skills zijn beheerde mogelijkheden en herbruikbare analyseworkflows waarmee Tableau Agent gespecialiseerde taken in Tableau Studio kan uitvoeren.

Met elke skill kan Tableau Agent een specifieke taak effectiever uitvoeren, of het nu gaat om het beoordelen van een werkmap, het oplossen van problemen met een foutieve berekening, het controleren van de datakwaliteit of het opschonen van dubbele werkbladen. U beschrijft uw doelen eenvoudig in begrijpelijke taal en Tableau Agent detecteert automatisch de juiste skill en roept deze direct binnen uw authoring-workflow aan.

Tableau Studio bevat standaard enkele ingebouwde skills. U kunt meer skills vinden en installeren op Tableau Exchange of uw eigen aangepaste skills maken.

## Hoe skills werken

Elke skill heeft een korte lijst met activeringszinnen. Wanneer u Tableau Agent iets vraagt dat overeenkomt met een van die zinnen, selecteert de agent automatisch de overeenkomende skill. U hoeft de skill niet zelf te openen of uit te voeren. Daarnaast heeft elke skill een eigen slash-opdracht voor directe toegang.

Zonder een skill beantwoordt de agent uw aanvraag op basis van algemene kennis. Als de juiste skill is geïnstalleerd, volgt de agent een geteste, stapsgewijze workflow voor die taak. Hierna controleert de agent het resultaat en vertelt u duidelijk wat de agent wel en niet kon doen.

## Welke soorten skills zijn beschikbaar?

Skills zijn gegroepeerd in zeven categorieën zodat u altijd de juiste voor de taak kunt vinden:

| Categorie | Waar ze bij helpen |
| --- | --- |
| Ondersteuning voor analyse | Bredere analysetaken: zich oriënteren op een overgenomen werkmap, wat-als-analyses maken, walk-throughs voor presentatoren schrijven en dashboards uitleggen aan niet-technische belanghebbenden. |
| Bouwen en ontwerpen | Een dashboard plannen of evalueren: lay-out, kleur, knopinfo, annotatie, visualisatiekritiek en telefoonlay-outs. |
| Berekeningen | Berekende velden lezen, schrijven, herschikken, vertalen (bijvoorbeeld vanuit SQL of DAX), documenteren, uitleggen, debuggen en optimaliseren. |
| Inhoudskwaliteit | Hygiënecontroles: spelling, gereedheid voor lokalisatie, geschiktheid van diagramtype, consistentie van opmaak, bijschriften en herschreven knopinfo. |
| Data en model | Databronnen, joins, relaties, schema, extracten en geografische rollen. |
| Publiceren en implementeren | Een werkmap gereedmaken voor overdracht: preflight-controles, gereedheid voor publicatie, prestaties, opschonen en detectie van dubbele bladen. |
| Meta (alleen voor Tableau-beheerders) | Skills over Studio zelf: aan de slag gaan, de basisprincipes van Tableau leren, tips voor prompts en uw eigen skills maken of beoordelen. |

## Waar u de skills kunt vinden

Skills zijn onderverdeeld in twee hoofdtypen: ingebouwde skills en aangepaste skills.

### Ingebouwde skills

Tableau Studio wordt geïnstalleerd met een groot aantal skills die door Tableau zijn gemaakt om u op weg te helpen. We voegen regelmatig meer ingebouwde skills toe.

1. Om de lijst met ingebouwde skills te bekijken, navigeert u naar Tableau Agent.
2. In het chatvak selecteert u de slash-opdracht om de skills te zien die al zijn ingebouwd, samen met een korte beschrijving van wat ze doen.
3. Scrol door de lijst met skills of typ een query in het zoekvak om specifieke skills te vinden.

### Aangepaste skills

Als u Tableau Agent verder wilt uitbreiden dan de standaard mogelijkheden, kunt u uw eigen skill bouwen of in Tableau Exchange vooraf gebouwde skills vinden die passen bij uw specifieke werk.

Op Tableau Exchange kunt u:

- Zoeken op trefwoord
- Bladeren per categorie
- Filteren op tag

Waarom installeert u niet alles? Elke geïnstalleerde skill concurreert om de aandacht van de agent wanneer deze beslist hoe te reageren. Als u alleen de skills installeert die u nodig hebt, blijft de agent gefocust en is de kans groter dat de juiste skill wordt geactiveerd.

### Skills openen en gebruiken

#### Een ingebouwde skill gebruiken

Typ een aanvraag in de Studio-agent in natuurlijke taal waarin u uitlegt wat u wilt doen. Bijvoorbeeld:

Met 'Ik ben nieuw hier' of 'Waar moet ik beginnen?' start u de Onboarding Concierge. 'Leer mij Tableau' of 'Wat is de kaart Markeringen?' start Studio Primer. Met 'Waarom heeft de agent dit niet gedaan?' of 'Welke skill moet ik gebruiken voor…?' start u de Prompt Coach.

#### Een skill uit Tableau Exchange installeren

1. Ga in het chatvenster van Tableau Agent naar Meer acties in de werkbalk rechtsboven en selecteer Skills.
2. Selecteer \+ Skill toevoegen
    
    Het dialoogvenster Skills Exchange wordt in een nieuw venster geopend.
    
    \[screenshot invoegen\]
3. Zoek naar wat u nodig hebt of blader per categorie.
4. Selecteer de skill voor meer informatie over wat deze doet en de bijbehorende voorbeeldtriggerzinnen.
5. Selecteer Downloaden.

De skill wordt gedownload naar uw Tableau Agent-instantie en verschijnt onderaan de lijst met skills, klaar voor gebruik.

#### Een aangepaste skill maken

1. Vraag Tableau Agent om een skill te maken of selecteer /skill-creator.
2. Volg de stapsgewijze instructies van de Skill Creator.
3. Als dat klaar is, vraagt u Tableau Agent om het resultaat te beoordelen met de Skill Grader-skill (/skill-grader-studio).

### Een skill uitvoeren

Er zijn twee manieren om een skill te starten nadat deze is geïnstalleerd:

- **Beschrijf wat u wilt**. Bijvoorbeeld: 'Controleer de datakwaliteit van deze databron'. Tableau Agent koppelt uw aanvraag aan de juiste skill.
- **Een slash-opdracht gebruiken**. Sommige skills reageren ook op een slash-opdracht, zoals /datareview. \[Bevestig welke slash-opdrachten worden ondersteund en waar gebruikers deze lijst kunnen bekijken\]

## Tips voor het verkrijgen van de juiste skill

- Wees specifiek over de taak: 'Controleer deze werkmap voor publicatie' werkt beter dan 'Controleer dit'.
- Open de werkmap waaraan u wilt werken voordat u een vraag stelt, zodat Tableau Agent deze kan lezen.
- Als de verkeerde skill wordt uitgevoerd of als er geen skill wordt uitgevoerd, vraagt u de Prompt Coach: 'Help me om dit te formuleren'. U krijgt een regel die u kunt plakken en die de exacte trigger van de skill gebruikt.
- Skills laten u weten wanneer ze een deel van een taak niet kunnen uitvoeren en wat ze in plaats daarvan hebben gedaan. Lees de samenvatting aan het einde van elk antwoord.

### Zie ook

Handleiding voor Tableau Studio-ontwikkelaars \[Nog invullen: link\]

Skills op Tableau Exchange \[Nog invullen: link\]