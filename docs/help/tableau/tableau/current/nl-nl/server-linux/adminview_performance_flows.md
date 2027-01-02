---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce9367abc0514f58a4eba9e4f083b6caddd34b008b28a0bb5af96445af17beb7
title: Prestaties van flowuitvoeringen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f503fd22274087e4eb66fba04260e348774ee453a6998c906fac454e3339bfa9
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestaties van flowuitvoeringen

Gebruik deze weergave om de prestatiegeschiedenis voor alle flows op een site te bekijken. U kunt filteren op de naam van de flow, de naam van de uitvoerstap, de eigenaar van de flow, het uitvoeringstype (gepland of ad hoc) en het tijdstip waarop de flowuitvoeringen zijn gestart. Zie [Flowstatus en -prestaties monitoren](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_monitor_flow.htm) voor informatie over andere beheerweergaven die beschikbaar zijn voor flows.

![Een beheerweergave van de flowprestaties in de loop van de tijd. Elk punt in de grafiek komt overeen met een specifieke flowrun, waarbij de flownaam, uitvoerstap, floweigenaar, het runtype en de begin- en eindtijden worden weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_admin_views_flow_performance.png)

Hier zijn enkele vragen die u kunt beantwoorden met behulp van deze weergave:

- **Welke flowtaken zijn momenteel gepland?** - Gebruik hiervoor het filter Starttijd en selecteer het tijdsbereik waarnaar u wilt kijken. Als u bijvoorbeeld flowtaken wilt zien die in de komende drie uur zijn gepland, selecteert u **Uur** -> **Volgende** -> en voert u **3** in.
- **Wat is de duur van flowtaken?** - Voor het antwoord op deze vraag, klikt u op een markering in de weergave om informatie zoals de taakduur te bekijken.

**Hoeveel flows werden ad hoc uitgevoerd en hoeveel waren geplande uitvoeringen?** - Voor het antwoord op deze vraag gebruikt u het filter **Uitvoeringstype** en selecteert u **Ad hoc** of **Gepland**.

**Opmerking**: dit is niet functioneel in deze release en filtert de data dus niet.

Naast de hierboven beschreven vragen volgen hier enkele voorbeelden van inzichten die u mogelijk kunt krijgen:

- De flows die het vaakst worden uitgevoerd, krijgen de meeste markeringen.
- Om te zien hoeveel flows er momenteel tegelijkertijd worden uitgevoerd, wijst u met de muis een markering aan met **Wordt uitgevoerd** of **In behandeling en selecteer** **Alleen deze behouden** om alle flowuitvoeringen te filteren die momenteel worden uitgevoerd.
- Als u wilt zien hoeveel flows er tegelijkertijd worden uitgevoerd gedurende een specifiek tijdsbereik, selecteert u een bereik in het filter **Starttijd**. U kunt bijvoorbeeld kiezen voor **Volgende drie uur** om te zien welke flows de komende drie uur worden uitgevoerd.