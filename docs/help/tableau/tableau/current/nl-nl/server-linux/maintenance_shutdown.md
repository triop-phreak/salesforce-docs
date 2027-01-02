---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6ea2a36d2cddb6335a22df4f11bbc90b9a766d8a1f29a7645fa7d2308246472
title: De Tableau Server-computer stoppen of opnieuw opstarten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 639d2e6a67083d116a03fca47896b00f4d839ac01b5389baf1733a5b7462e929
description: Stop or restart the computer running Tableau Server safely.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Tableau Server-computer stoppen of opnieuw opstarten

Als best practice zou u het volgende moeten doen: sluit Tableau Server _altijd_ af voordat u de computer waarop Tableau Server wordt uitgevoerd, afsluit of opnieuw opstart. Het maakt hierbij niet uit of u Tableau op virtuele machines (VM's) of op speciale hardware uitvoert. U mag nooit een computer uitschakelen zonder eerst Tableau Server af te sluiten. Als u de computer afsluit terwijl Tableau actief is, kunnen er problemen ontstaan bij het opnieuw opstarten van Tableau Server. Dit kan leiden tot onverwachte resultaten.

Volg voor de zekerheid deze stappen, ongeacht of u een gescript proces hebt om uw systemen uit te schakelen of uw computers handmatig afsluit:

1. Stop Tableau Server.
    
    U kunt dit doen via de opdrachtregel, met behulp van de opdracht `[tsm stop](https://help.tableau.com/current/server-linux/nl-nl/cli_stop_tsm.htm)` of vanuit de TSM-webinterface, door op Tableau Server wordt uitgevoerd te klikken en Tableau-server stoppen te selecteren.
    
    **Opmerking:** Sommige TSM-processen blijven actief, zelfs nadat u Tableau Server afsluit. Dit is normaal en u kunt uw computer gewoon uitzetten. De actieve services zijn zo ontworpen dat ze zichzelf uitschakelen wanneer de computer wordt afgesloten.
2. Zodra Tableau is afgesloten, schakelt u uw computer uit.
3. Start uw computer opnieuw op als u er klaar voor bent. Dit kan gebeuren nadat u gepland onderhoud hebt uitgevoerd, of nadat u de computer voor een langere periode hebt uitgeschakeld.
4. Start Tableau Server.
    
    U kunt dit doen via de opdrachtregel met behulp van de opdracht `[tsm start](https://help.tableau.com/current/server-linux/nl-nl/cli_start_tsm.htm)`, of via de TSM-webinterface, door op Tableau Server is gestopt te klikken en Tableau-server starten te selecteren.
    
    TSM wordt automatisch gestart wanneer de computer wordt opgestart. U kunt dus tsm-opdrachten uitvoeren, zelfs wanneer Tableau Server is gestopt.