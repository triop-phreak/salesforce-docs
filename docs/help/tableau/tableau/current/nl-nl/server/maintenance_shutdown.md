---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15e27c1b0e0491344a720cd8d754596ce6396bba2335ad21be1ed23050e11c4d
title: De Tableau Server-computer stoppen of opnieuw opstarten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server/nl-nl/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9577031f81a275d83e05abdc574ef957cbe3674aed3d597d8dd88e0415b88254
description: Stop or restart the computer running Tableau Server safely.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Tableau Server-computer stoppen of opnieuw opstarten

Als best practice zou u het volgende moeten doen: sluit Tableau Server _altijd_ af voordat u de computer waarop Tableau Server wordt uitgevoerd, afsluit of opnieuw opstart. Het maakt hierbij niet uit of u Tableau op virtuele machines (VM's) of op speciale hardware uitvoert. U mag nooit een computer uitschakelen zonder eerst Tableau Server af te sluiten. Als u de computer afsluit terwijl Tableau actief is, kunnen er problemen ontstaan bij het opnieuw opstarten van Tableau Server. Dit kan leiden tot onverwachte resultaten.

Volg voor de zekerheid deze stappen, ongeacht of u een gescript proces hebt om uw systemen uit te schakelen of uw computers handmatig afsluit:

1. Stop Tableau Server.
    
    U kunt dit doen via de opdrachtregel, met behulp van de opdracht `[tsm stop](https://help.tableau.com/current/server/nl-nl/cli_stop_tsm.htm)` of vanuit de TSM-webinterface, door op Tableau Server wordt uitgevoerd te klikken en Tableau-server stoppen te selecteren.
    
    **Opmerking:** Sommige TSM-processen blijven actief, zelfs nadat u Tableau Server afsluit. Dit is normaal en u kunt uw computer gewoon uitzetten. De actieve services zijn zo ontworpen dat ze zichzelf uitschakelen wanneer de computer wordt afgesloten.
2. Zodra Tableau is afgesloten, schakelt u uw computer uit.
3. Start uw computer opnieuw op als u er klaar voor bent. Dit kan gebeuren nadat u gepland onderhoud hebt uitgevoerd, of nadat u de computer voor een langere periode hebt uitgeschakeld.
4. Start Tableau Server.
    
    U kunt dit doen via de opdrachtregel met behulp van de opdracht `[tsm start](https://help.tableau.com/current/server/nl-nl/cli_start_tsm.htm)`, of via de TSM-webinterface, door op Tableau Server is gestopt te klikken en Tableau-server starten te selecteren.
    
    TSM wordt automatisch gestart wanneer de computer wordt opgestart. U kunt dus tsm-opdrachten uitvoeren, zelfs wanneer Tableau Server is gestopt.