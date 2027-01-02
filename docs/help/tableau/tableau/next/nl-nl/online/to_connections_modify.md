---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd75bc0062558ad85e016d7eaf9c340623a6a0f432edc635dbdd13902c747a1d
title: Verbindingen bewerken op Tableau Cloud
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/to_connections_modify.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3969f4248421fc02c81ee3e8d64f4d510f1ba46267d757f316379b3f30a074f
description: Edit published data source connection information on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbindingen bewerken op Tableau Cloud

Beheerders en eigenaren van databronnen kunnen de verbindingsdata van een gepubliceerde databron beheren. De verbindingsinformatie beschrijft de databron, de eigenaar ervan en hoe u toegang tot de data krijgt. U kunt databasereferenties in de verbinding insluiten, zodat gebruikers rechtstreeks toegang hebben tot de data of geplande vernieuwingen voor extracten kunnen inschakelen. U kunt de verbinding ook zodanig instellen dat gebruikers wordt gevraagd zich aan te melden. U kunt ook de servernaam voor cloudgebaseerde data wijzigen.

De eigenaar van de databron of een sitebeheerder kan deze informatie rechtstreeks op de site beheren. U kunt bijvoorbeeld tags bijwerken of de eigenaar van de databron wijzigen, zonder dat u de databron opnieuw hoeft te publiceren.

1. Open op de site met de databron die u wilt wijzigen de pagina Verkennen en filter vervolgens om Alle databronnen weer te geven.
    
    ![Verken de databronnen nadat u op databronnen hebt gefilterd](/tableau/next/nl-nl/online/nl-nl/Img/connections1.png)
    
    Als er een groot aantal databronnen is, kunt u de lijst met filters verder beperken.
    
    ![Filteropties](/tableau/next/nl-nl/online/nl-nl/Img/connection_filter.png)
2. Schakel het selectievakje naast de databron die u wilt bijwerken in en klik op het menu Acties en selecteer Verbinding bewerken.
    
    **Opmerking:** zie [Het verbindingstype van een vernieuwing wijzigen om Tableau Cloud te gebruiken](https://help.tableau.com/v0.0/online/nl-nl/to_sync_signout_unlink.htm#use_cloud) als u het verbindingstype van extractvernieuwingen wilt bewerken voor online planningen om Tableau Cloud te gebruiken in plaats van Bridge.
3. Werk de verbindingsdata bij en klik op Opslaan.
    
    Zie [Data vernieuwen met behulp van opgeslagen referenties](https://help.tableau.com/v0.0/online/nl-nl/to_fresh_data_saved_credentials.htm) voor verbindingen die het gebruik van opgeslagen referenties ondersteunen om de data te vernieuwen.
    
    **Opmerking**: de knop Verbinding testen ondersteunt geen Bridge-verbindingen. In plaats van uw verbinding met deze knop te testen, kunt u ook handmatig de verbinding vernieuwen om de verbinding te testen. Zie [Een vernieuwingstaak handmatig starten](https://help.tableau.com/v0.0/online/nl-nl/to_refresh_extract_manual.htm) voor meer informatie over het uitvoeren van een handmatige vernieuwing.
4. Vernieuw de pagina Dataverbindingen (druk op F5 of Ctrl+R), zodat de wijzigingen van kracht worden.