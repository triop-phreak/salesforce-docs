---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08e542bab3f6d18710ed7da67d694c238dfc0cef521c410148421979bdbb234
title: Verbinding maken met privéclouddata
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d9c77ec804af463f5f6523dffdeaf7d2d5317063ec6837f94b61428eb06a0ff
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbinding maken met privéclouddata

In dit onderwerp wordt beschreven hoe een eigenaar van een databron een databron kan publiceren die verbinding maakt met clouddata, zoals Amazon Redshift en Snowflake, die alleen toegankelijk zijn via een privénetwerk.

Databronnen die verbinding maken met privéclouddata, maken gebruik van Tableau Bridge om de data actueel te houden. In de meeste gevallen detecteert Tableau Cloud automatisch dat Bridge is vereist als onderdeel van het publicatieproces. In sommige gevallen moet u uw verbinding echter handmatig configureren om ervoor te zorgen dat Bridge wordt gebruikt.

Er zijn geen extra stappen nodig om Bridge te gebruiken bij het publiceren van [virtuele verbindingen](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_conn.htm) die verbinding maken met clouddata.

Bij de taken die in dit onderwerp worden beschreven, wordt ervan uitgegaan dat Bridge al is ingesteld en door de beheerder van uw site wordt onderhouden.

Bridge ondersteunt het actueel houden van data voor databronnen die in werkmappen zijn ingesloten. Zie [Ingesloten databronnen gebruiken](https://help.tableau.com/current/online/nl-nl/to_bridge_eds.htm).

## Beperkingen

Bridge ondersteunt geen liveverbindingen voor sommige privécloudgebaseerde databronnen. Voorbeelden hiervan zijn Google Drive, Box, OneDrive, Dropbox en Azure Data Lake Storage Gen2. Gebruik extractverbindingen om data actueel te houden. Gebruik Bridge-clientversie 20224.23.0209.1653 of hoger wanneer u verbinding maakt met deze privécloudgebaseerde databronnen. Publiceer uw databronnen opnieuw nadat u een upgrade van de client hebt uitgevoerd.

## Stel planningen in voor privécloudgebaseerde databronnen

Volg de volgende procedure om ervoor te zorgen dat Bridge-planningen worden gebruikt om extracten van uw privécloudgebaseerde databronnen up-to-date te houden.

1. Volg stap 1 t/m 7 in het onderwerp [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) in Tableau Help.
2. Als u nog niet bent aangemeld bij Tableau Cloud, meld u dan nu aan en navigeer naar uw databron.
3. Klik op de pagina Databron op het tabblad Verbindingen en schakel het selectievakje naast de verbinding in.
4. SelecteerVerbinding bewerken in het vervolgkeuzemenu Acties naast de verbinding.
5. Selecteer in het dialoogvenster naast Netwerktype het keuzerondje Privénetwerk en klik op Opslaan.
    
    ![Het dialoogvenster Verbinding bewerken met de netwerktypeselecties gemarkeerd, met twee opties: Tableau Online of Privénetwerk.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_site_editconnection_private.png)
    
    **Over het wisselen van netwerktype**
    
    Wanneer u het netwerktype wijzigt, verandert het netwerktype dat door bestaande planningen voor de databron wordt gebruikt, niet.
    
    Als u het netwerktype wijzigt voor een databron waaraan een bestaand planning is gekoppeld, moet u een nieuwe planning maken. Dit betekent ook dat als u een vernieuwingsschema hebt gemaakt voordat u het netwerktype wijzigde, u dit moet verwijderen voordat u de optie Nu uitvoeren gebruikt. Zie [Een vernieuwingsschema verwijderen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#schedule_delete) voor meer informatie over het verwijderen van een vernieuwingsschema.
    
    U kunt doorgaan naar de volgende stap, zodat een eerdere Bridge-vernieuwingsplanning automatisch wordt verwijderd wanneer u een nieuwe Bridge-afhankelijke vernieuwingsplanning maakt.
6. Volg een van de onderstaande stappen, afhankelijk van de planning die u wilt configureren:
    
    - Voor een verouderde Bridge-planning volgt u de hier beschreven stappen: [Een bestaande planning toevoegen of bijwerken](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#new_change_after_publish).
    - Voor een verouderde Bridge-planning volgt u de hier beschreven stappen: [Een nieuwe verouderde Bridge-planning toevoegen of een bestaande bijwerken](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#Add).
    
    **Opmerking:** als u eerder een vernieuwingsschema voor Tableau Cloud had ingesteld, wordt dit automatisch verwijderd wanneer u de Bridge-afhankelijke planning opslaat.
7. Klik op de knop Vernieuwing inplannen.

## Privécloudgebaseerde databronnen publiceren die gebruikmaken van liveverbindingen

Volg de volgende procedure om ervoor te zorgen dat live query's aan Bridge worden gebruikt om privécloudgebaseerde databronnen up-to-date te houden.

Bridge ondersteunt geen vernieuwing van liveverbindingen met pools voor sommige privécloudgebaseerde databronnen. Zie [Beperkingen](#limitations) voor meer informatie.[Beperkingen](#limitations)

1. Maak uw databron in Tableau Desktop.
2. Selecteer Server > Databron publiceren om het publicatieproces te starten. Als u nog niet bij Tableau Cloud bent aangemeld, wordt u gevraagd dit alsnog te doen.
3. Configureer in het dialoogvenster Databron publiceren in Tableau Cloud de verschillende opties voor uw databron en zorg ervoor dat u het volgende doet:
    
    - Klik onder Verificatie op Bewerken en selecteer Ingesloten wachtwoord.
    - Afhankelijk van de data waarmee de databron is verbonden of van hoe u de databron hebt geconfigureerd, kan het dialoogvenster standaard een liveverbinding publiceren of u de optie geven om een liveverbinding of extract te publiceren. Als u opties krijgt aangeboden, selecteert u Een liveverbinding onderhouden.
4. Klik op de knop Publiceren. Hierdoor wordt er een dialoogvenster geopend.
5. Klik in het dialoogvenster op de knop Publiceren met Bridge. Hiermee wordt een browservenster naar Tableau Cloud geopend.
    
    ![In een foutmelding van Tableau Cloud kan het zijn dat u wordt geadviseerd Tableau Cloud toe te voegen aan de lijst met geautoriseerde dataleveranciers.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_publish_vpc_live.png)
6. Klik in het dialoogvenster Publiceren voltooid op de knop Gereed.
7. Klik op de pagina Databron op het tabblad Verbindingen en schakel het selectievakje naast de verbinding in.
8. Selecteer in het dialoogvenster naast Netwerktype, als dit niet automatisch is geselecteerd, het keuzerondje Privénetwerk en klik op Opslaan.
    
    ![Het dialoogvenster Verbinding bewerken met de netwerktypeselecties gemarkeerd, met twee opties: Tableau Online of Privénetwerk.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_site_editconnection_private.png)

## OAuth-compatibele privécloudgebaseerde databronnen publiceren

Tableau Bridge ondersteunt OAuth bij het maken van verbindingen met privédata die OAuth gebruiken en openbare data die OAuth gebruiken wanneer deze zijn gekoppeld aan privédata. Voor de meeste databronnen worden liveverbindingen en geëxtraheerde data ondersteund. In [Verificatie](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm#Authenti) vindt u een lijst met door OAuth ondersteunde Bridge-connectors.

**Opmerking**: voor Azure-databronnen moet de databron worden gepubliceerd vanuit Tableau Cloud in plaats vanaf Tableau Desktop wanneer OAuth als verificatietype wordt gebruikt.

Zowel opgeslagen referenties als beheerde keychain connectors worden ondersteund door OAuth. Het type functionaliteit is afhankelijk van de connector die u gebruikt.

1. Maak in Tableau Desktop verbinding met uw data in een privéclouddatabase.
2. Afhankelijk van de connector wordt u mogelijk gevraagd het verificatietype te kiezen. Als u opties krijgt aangeboden, selecteert u Aanmelden met OAuth.
3. De pagina Databron wordt geopend, zodat u de data kunt voorbereiden voor analyse en kunt beginnen met het opbouwen van de weergave.
4. Kies of u wilt publiceren als liveverbinding of als extract. Sommige databronnen, zoals Salesforce, ondersteunen geen liveverbindingen.
5. Klik voor extracten op het tabblad Blad om het extract te maken en op te slaan.
6. Selecteer Server > Databron publiceren om het publicatieproces te starten. Als u nog niet bent aangemeld bij Tableau Cloud, wordt u daarnaar gevraagd.
7. Selecteer het verificatietype onder Verificatie. Welke opties er worden weergegeven, is afhankelijk van de databron. In de meeste gevallen worden opgeslagen referenties aanbevolen. Zie [Data vernieuwen met behulp van opgeslagen referenties](https://help.tableau.com/current/online/nl-nl/to_fresh_data_saved_credentials.htm) voor meer informatie.

- Als u de databron voor referenties hebt opgeslagen in Mijn accountinstellingen, selecteert u <_naam van databron_\> insluiten.
- Kies bij geëxtraheerde data of u toegang voor vernieuwing wilt toestaan. Wanneer u toegang voor extractvernieuwing toestaat, wordt u gevraagd een planning in te stellen. Om een vernieuwing te plannen, moet u ingesloten referenties gebruiken.

9. Wanneer Bridge is vereist, wordt uw verbinding tijdens de publicatiebewerking als Privé gedetecteerd. Om de status van uw netwerkverbinding te wijzigen, klikt u op het menu Acties en selecteert u Verbinding bewerken.