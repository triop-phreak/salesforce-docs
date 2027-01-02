---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3431ddc61f13595169baa296e5ab86c8716ca2f3c996f9193014cd7315bb600
title: Aan de slag met Tableau+ Bundle
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b1edca584445b1151c2fe2e0a0e623ec1e2f9df4dc7333cfd3dd545262db776
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Tableau+ Bundle

Tableau+ Bundle is een uitgebreid pakket dat speciaal is ontworpen voor de integrale implementatie van selfservice, op agent gebaseerde analyses in Tableau Cloud en Tableau Next. De bundel omvat premium functies die zijn afgestemd op grotere of complexere implementaties, zoals releasepreviews en een limiet van 50 sites, premium AI-functionaliteit zoals Tableau Agent en Premier Success voor Tableau Cloud. Met Tableau+ Bundle krijgen klanten ook toegang tot 's werelds eerste platform voor analyse op basis van agents: Tableau Next

Tableau+ Bundle bevat een aantal functies die configuratie vereisen. In dit onderwerp wordt beschreven wat u voor elke functie moet doen. Sommige functies zijn uniek voor Tableau+ Bundle, terwijl andere functies ook worden gebruikt in andere versies van Tableau Cloud. Enkele functies vereisen configuratie in Salesforce.

De eerste stappen zijn afhankelijk van het type klant dat u bent:

- Nieuwe Tableau-klanten
    
    Als nieuwe Tableau Cloud-klant is het verstandig om eerst vertrouwd te raken met Tableau Cloud voordat u de unieke functies van Tableau+ Bundle gaat verkennen. Raadpleeg om te beginnen [Aan de slag](https://help.tableau.com/current/online/nl-nl/to_get_started.htm) en [Over Tableau+ Bundle](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm) en voer daarna de onderstaande configuratiestappen uit.
- Bestaande Tableau Cloud-klanten
    
    Bestaande Tableau Cloud-klanten die een upgrade uitvoeren naar Tableau+ Bundle hoeven weinige migratietaken uit te voeren. Uw bestaande sites blijven behouden (u hoeft ze dus niet te 'migreren'), maar voor de unieke Tableau+ Bundle-functies is enige configuratie vereist.

## Tableau Cloud en Salesforce voor Tableau+ Bundle-functies configureren

De volgende Tableau+ Bundle-functies moeten worden geconfigureerd voordat u ze kunt gebruiken:

- **Tableau Pulse**: [Uw site instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm) (**opmerking**: zorg ervoor dat u Tableau Pulse-samenvattingen van belangrijke statistieken inschakelt; dit komt aan de orde in hetzelfde onderwerp: [AI in Tableau voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai)).
- **Tableau Agent** in Prep, Catalog en Webauthoring: [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) om Tableau Agent in te schakelen.
    
    Hiervoor is configuratie vereist op elke Tableau Cloud-site _en_ in een Salesforce-organisatie waarvoor generatieve Einstein AI is geconfigureerd. Er is ook een Data 360-instantie vereist.
    
    - Er wordt een Data 360-instantie verstrekt aan Tableau+ Bundle-klanten die er nog geen hebben.
    - Gebruikers die geen Salesforce-organisatie op Enterprise Edition-niveau of hoger hebben, ontvangen deze als onderdeel van Tableau+ Bundle.
- **Data 360** Configureer Data 360 door een gebruiker met beheerdersmachtigingen in te stellen en Data 360 in te schakelen: [Stap 2: een Data Cloud-architect-gebruiker instellen](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#setup_dc_permissions).

De volgende functies zijn geen unieke Tableau+ Bundle-functies, maar voegen belangrijke extra functionaliteit toe aan uw Tableau Cloud-instantie:

- **Databeheer**: [Over Databeheer](https://help.tableau.com/current/online/nl-nl/dm_overview.htm) (wordt geleverd met één resourceblok. Zie [Resourceblokken](https://help.tableau.com/current/online/nl-nl/to_resource_blocks.htm) voor meer informatie).
- **Advanced Management**: [Over Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/nl-nl/itm_intro.htm).
- **Tableau Cloud Manager (TCM)**: beheer meerdere Tableau Cloud-sites met TCM. Tableau+ Bundle-klanten krijgen maximaal 50 sites. Zie [Tableau Cloud Manager gebruiken](https://help.tableau.com/current/online/nl-nl/cloud_manager_intro.htm) voor meer informatie over het gebruik van TCM.
- [Premier Succes](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): haal het maximale uit Tableau met deskundige begeleiding en snelle ondersteuning.
- [eLearning](https://www.tableau.com/nl-nl/learn/training/elearning): leer werken met Tableau in uw eigen tempo met behulp van online cursussen die u als zelfstudie kunt volgen.