---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dc069b31fea9cfab8370c10f3f1e148152a6a1a30d0671cc1030cc812bff2f0
title: Gebruik van AI in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18a9aab91ff4da794f833b2f0bf7aeb5deacbea4a70817231cfd5228c99101f7
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruik van AI in Tableau

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Opmerking:** sinds oktober 2025 verbruikt AI in Tableau geen credits voor Einstein-aanvragen meer voor AI-gebruik. Andere services, zoals Data 360-services, kunnen nog wel andere soorten credits verbruiken. Zie [Veelgestelde vragen over Einstein-aanvragen en Flex Creditcard-updates](https://help.salesforce.com/s/articleView?id=005197697&type=1) en [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) (beide in het Engels) voor meer informatie.

AI in Tableau wordt aangestuurd door generatieve Einstein AI. Om optimaal te profiteren van generatieve AI in Tableau en toegang te krijgen tot de Einstein Vertrouwenslaag, moet u verschillende stappen doorlopen in zowel uw Salesforce-organisatie als uw Tableau Cloud-site.

Tijdens de configuratie van uw Salesforce-organisatie kunt u Einstein-dataverzameling en -opslag (ook wel Audittrail genoemd) inschakelen om uw Einstein generatieve AI-audit- en feedbackdata op te slaan in Data 360. Met deze optionele functie kunt u het gebruik van generatieve AI in uw Tableau-sites en Salesforce-organisatie volgen. Als u deze functie inschakelt, worden er Data 360-credits verbruikt. Het type en de hoeveelheid verbruikte credits zijn afhankelijk van de licentie die uw organisatie heeft aangeschaft.

## Data 360-credits

Data 360-credits worden niet rechtstreeks verbruikt door het gebruik van functies van AI in Tableau. In plaats daarvan worden deze credits verbruikt door de Einstein Vertrouwenslaag, waarop AI in Tableau is gebouwd, via een auditdatafunctie voor generatieve AI (ook wel audittrail genoemd).

Met Audittrail kunnen uw informatiebeveiligingsteams de functies van Einstein Vertrouwenslaag monitoren, zoals op patronen gebaseerde datamaskering en detectie van toxiciteit. Deze functie maakt gebruik van Data 360-credits (toegewezen bij de aankoop van AI in Tableau) voor het opnemen, opslaan en verwerken van AI-gebruiksdata.

Audittrail zorgt dat de gegenereerde AI-responsen veilig en nauwkeurig blijven. De functie zorgt ervoor dat de prompt en de respons voor elke LLM API-aanroep samen met andere auditdata maximaal 30 dagen worden opgeslagen in uw Salesforce Data 360-instantie. Raadpleeg [Generatieve AI-audit- en feedbackdata](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) in de Help van Salesforce voor meer informatie over de soorten data die worden verzameld door de functie Generatieve AI-audit en feedbackdata.

Er worden Dataservices-credits verbruikt wanneer Audittrail data opneemt tijdens een LLM API-aanroep. Eén LLM API-aanroep neemt 24 rijen met Audittrail-data op in Data 360 en gebruikt het gebruikstype Batchdata-pipeline.

**Opmerking**: ook verbruikte Data 360-credits zijn afkomstig uit een pool van toegewezen credits. Als u bijvoorbeeld een rapport voor Einstein generatieve AI-audit- en feedbackdata genereert, wordt het gebruikstype Dataquery's gebruikt en worden Data 360-credits verbruikt. Ook het gebruik van andere Salesforce Cloud-functies die Data 360-credits verbruiken, kan van invloed zijn op de beschikbare credits in uw pool. Zie [Factureerbare gebruikstypen voor Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) en [Toegang tot Einstein generatieve AI audit- en feedbackdatarapporten en dashboards](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) in de Help van Salesforce voor meer informatie.

Zie [Data Cloud-vermenigvuldigingsfactoren](https://www.salesforce.com/data/rates/multipliers/) om het aantal Data 360-credits te schatten. Zie [Factureringsoverwegingen voor controle en feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in de Help van Salesforce voor meer informatie over gebruikstypen voor audit en feedback.

U kunt Tableau ook gebruiken om query's uit te voeren op Data 360 en visualisaties te maken over uw AI-audit- en feedbackdata. Zie [Creditverbruik weergeven](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm) voor meer informatie.

## Factureringsoverwegingen voor AI in Tableau

**Opmerking**: Als u op zoek bent naar details over het gebruik van AI in Tableau Next, zie [Factureringsoverwegingen voor Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) in het Salesforce Help Center.

AI in Tableau maakt gebruik van de volgende verbruikstypen. U kunt uw verbruik bijhouden met de Digital Wallet, een gratis tool voor accountbeheer in Salesforce Data 360 die u vrijwel realtime data biedt over het verbruik van ingeschakelde producten.

U ziet het totale aantal verbruikte Data 360-credits, evenals uw resterende saldo. Mogelijk ziet u nog steeds een saldo voor Einstein-aanvragen in uw Digital Wallet. Vanaf oktober 2025 worden Einstein-aanvragen echter niet meer door AI in Tableau-functies verwerkt.

Digital Wallet biedt ook kant-en-klare dashboards waarop het aantal gebruikers, het aantal aanvragen en andere details worden weergegeven. U kunt ook verbinding maken met de Digital Wallet-tabellen in Data 360 vanuit Tableau en visualisaties van uw verbruiksdata maken. Zie [Creditverbruik weergeven](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_usage_view.htm) voor meer informatie.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Digital Wallet-kaart</b></td><td><b>Gebruikstype </b></td><td><b>Beschrijving van gebruikstype</b></td><td><b>Opmerkingen</b></td></tr><tr><td>Dataservices</td><td>Batchdata-pipeline</td><td><p>Het gebruik wordt berekend op basis van het aantal rijen batchdata dat wordt verwerkt door Data 360-datastreams via alle connectors, met uitzondering van gestructureerde data die worden opgenomen via de interne datapipeline.</p><p>Zie <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Factureringsoverwegingen voor controle en feedback</a> in de Help van Salesforce voor meer informatie.</p></td><td><p>Audit- en feedbackdata worden opgenomen in Data 360-datastreams en het gebruik is gebaseerd op de hoeveelheid opgenomen data.</p><p>Gemiddeld worden bij elk retourtraject naar het LLM 24 records in Data 360 opgenomen.</p><p>Voor de drie gebruikstypen is de hoeveelheid verbruikte data de belangrijkste factor voor het bepalen van het verbruik van credits.</p></td></tr></tbody></table>

## Andere artikelen in deze sectie