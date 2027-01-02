---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21819ddd10ada9cf87a2ea104eea7cfe0080b86be0822daa2b362ff7aca1b2b6
title: "Stap 6: Verbinding maken, en data transformeren en harmoniseren in Data Cloud"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a448aeb91b1b1bd373e822ed6eca84680741a887fbeba74ba76b18eadce553d
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 6: Verbinding maken, en data transformeren en harmoniseren in Data Cloud

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Elke gebruiker met de machtiging Data Cloud-architect.

**Over deze stap:** Tableau Next is afhankelijk van data in Data Cloud. Voordat u alle functionaliteiten van Tableau Next kunt gebruiken, hebt u data nodig om mee te werken. Deze stappen hoeven echter niet tijdens de installatie te worden uitgevoerd.

**Opmerking:** Data Cloud op zichzelf is al een complex en krachtig product. Omdat Data Cloud en Tableau Next niet kunnen functioneren zonder data in Data Cloud, vindt u hier de algemene stappen voor het toevoegen van data aan Data Cloud. De informatie op deze pagina is van algemene aard en is niet bedoeld om toereikend te zijn voor implementatie. Raadpleeg de meer gedetailleerde documentatie voor alle details en stappen.

### Data invoeren in Data Cloud

**Waarom:** Om aan de slag te gaan met Data Cloud, maakt u verbinding met een databron. Tijdens het verwerken van data worden de data in de oorspronkelijke vorm naar Data Cloud overgebracht en opgeslagen in een data lake-object (DLO).

Hoe u dit doet

1. [Uw Data Cloud-strategie plannen](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Verbinding maken met data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

Meer informatie: [Salesforce-datatermen begrijpen](https://help.tableau.com/current/online/nl-nl/tableau_next_sf_datacloud_terms.htm)

### Datamodelobjecten (DMO's) instellen

**Waarom:** Maak, bekijk en beheer datamodelobjecten (DMO's). DMO's zijn essentieel voor Data Cloud. Maak uzelf vertrouwd met de definities, concepten en bronnen met betrekking tot DMO's voordat u ze aanmaakt of ermee gaat werken.

Hoe u dit doet

1. [Data voorbereiden en modelleren](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [DMO's maken, bekijken en beheren](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Een semantisch model maken

**Waarom:** Tableau Semantics is een nieuwe Data Cloud-laag waarin u al uw bedrijfsstatistieken definieert, beheert en opvraagt. Tableau Semantics werkt op basis van de databronnen van Data Cloud en is de stuwende kracht achter alle verbruikservaringen die data uit Data Cloud halen. Tableau Semantics wordt toegepast op alle databronnen waarmee u verbinding maakt of die u invoert in Data Cloud. Dit programma dient als de enkele bron van waarheid voor al uw verbruikslagen.

Hoe u dit doet

1. Ga in Data Cloud naar het tabblad Semantische laag en klik op **Nieuw model**.
2. Selecteer **Starten met een nieuw model** en klik dan op **Volgende**.
3. Selecteer de data-objecten voor uw semantisch model.
4. Deselecteer alle velden die u niet in het semantische model wilt opnemen.
5. Klik op **Volgende** en voer hierna de modelinformatie in.
6. Geef het model een beschrijvende naam en een API-naam en voer optioneel een beschrijving in. U kunt de API-naam niet meer wijzigen nadat het model is gemaakt.
7. Klik op **Maken**.
8. Nadat u uw model hebt gemaakt, kunt u data-objecten toevoegen en de definities wijzigen.

Meer informatie: [Een semantisch model maken in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Analytics Agent Readiness inschakelen

**Waarom:** Optioneel, maar vereist voor Concierge. Voer deze taak uit om te controleren of uw model gereed is en markeer het als gereed voor gebruik door de Analytics Agent.

Hoe u dit doet

1. Ga in Data Cloud naar het tabblad Semantische laag en selecteer het relevante semantische model door op de naam te klikken.
2. Klik in de semantische modelbouwer op het klembordpictogram ![Een klembordpictogram.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/TabNext_Analytics_Agent_Readiness.png). Het scherm Analytics Agent Readiness wordt geopend.
3. Bekijk elk item op de checklist. Vink op basis van uw eigen oordeel het vakje voor elk item aan om te bevestigen dat het semantische model aan de aanbevolen criteria voldoet.
4. Pas nadat alle vakjes zijn aangevinkt wordt de knop Inschakelen geactiveerd.
5. De knopinfo van de semantische modelbouwer geeft aan dat een Analytics Agent vragen mag beantwoorden op basis van dit semantische model.

Meer informatie: [Analytics Agent Readiness inschakelen](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## U bent klaar!

Gefeliciteerd! U hebt data geïmporteerd in Data Cloud, een datamodelobject ingesteld en een semantisch model gemaakt om zakelijke context aan uw data toe te voegen.

_Ga door naar_ [Stap 7: Tableau Next uitbouwen](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_build.htm)

## Bronnen

- [Verbinding maken met data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) in Data Cloud
- Video: [Snelle startgids voor Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Data Cloud-installatie voor systeembeheerders](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Aan de slag met Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Limieten en richtlijnen voor Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navigeer naar Setup](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Werkblad: [Checklist en overwegingen voor Data Cloud](https://resources.docs.salesforce.com/rel1/doc/nl-nl/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud: Connectoren en integraties](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (volledige lijst met native beschikbare connectoren, connectorservices, integraties en bedrijfsdata)
- [Data Cloud instellen en onderhouden](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)