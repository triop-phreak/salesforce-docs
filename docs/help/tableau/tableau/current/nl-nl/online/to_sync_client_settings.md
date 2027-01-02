---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9c908b78476e4bd2fd656c6a97b6e33001118c2f18057b1974a71494317f162
title: Bridge-verbindingsinformatie bijwerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dcf8079f745e72fa4f7d802cc766069742bc8d182c9b3810b4d8832c60366cf
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bridge-verbindingsinformatie bijwerken

In dit onderwerp wordt beschreven hoe de eigenaar van een databron de verbindingsdata kan bijwerken voor een databron die verbinding maakt met data in een privénetwerk.

**Opmerking:** voor informatie over verbindingsinformatie voor virtuele verbindingen raadpleegt u [Een virtuele verbinding tot stand brengen](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_conn.htm).

## Databasereferenties insluiten of bijwerken

Om live query's en geplande vernieuwingen naar verwachting te laten verlopen moeten databronnen waarvoor gebruikersverificatie vereist is, de databasereferenties in de databron insluiten.

U kunt databasereferenties voor uw databron op een van de volgende twee manieren insluiten: 1) tijdens het publiceren vanuit Tableau Desktop of 2) na het publiceren via het tabblad Verbinding van de databron in Tableau Cloud. In de onderstaande procedure wordt beschreven hoe u databasereferenties in Tableau Cloud kunt insluiten. Voor meer informatie over het insluiten van databasereferenties in Tableau Desktop raadpleegt u [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm).

1. Meld u aan bij Tableau Cloud en ga naar uw databron.
2. Klik op de pagina Databron op het tabblad Verbindingen.
3. Schakel het selectievakje naast de verbinding in, klik op het menu Acties en selecteer Verbinding bewerken.
4. Voer in het dialoogvenster Verbinding bewerken de databasereferenties in die vereist zijn voor toegang tot de data en klik op Opslaan.

### Databasereferenties voor verouderde Bridge-planningen insluiten of bijwerken

Als u **verouderde Bridge**\-planningen gebruikt om uw databronnen te vernieuwen, moet u de databasereferenties insluiten in de verbindingsdata in de Bridge-client. Deze taak moet ook worden uitgevoerd als u de databasereferenties al had ingesloten tijdens de publicatie op Tableau Desktop.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Verwijs naar de databron aan en klik vervolgens op het pictogram **Bewerken** (![](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_edit_icon.png)) dat verschijnt.
3. Voer in het dialoogvenster de databasereferenties in die vereist zijn voor toegang tot de data en klik vervolgens op **Opslaan**.

## Het bestandspad van een databron wijzigen

In sommige gevallen moet u mogelijk de bestandslocatie bijwerken waarnaar de client verwijst, onder de volgende omstandigheden:

- **Bronbestandlocatie is gewijzigd**
- **Databron is gepubliceerd vanaf een toegewezen station:** Als een client die voor vernieuwen wordt gebruikt, in de servicemodus wordt uitgevoerd en de databron gepubliceerd is vanaf een toegewezen station, moet het bestandspad waarnaar door de client wordt verwezen, worden bijgewerkt naar het volledige UNC-pad. Het Windows-servicesaccount waaronder de client wordt uitgevoerd, heeft ook toegang nodig tot de UNC-padlocatie van het bestand. Wij raden klanten die in de toepassingsmodus werken, sterk aan om ook naar het UNC-pad voor de op bestanden gebaseerde databronnen te verwijzen.

Als u Bridge-vernieuwingsplanningen gebruikt, kunt u het pad naar het databronbestand wijzigen in het volledige UNC-pad (Universal Naming Convention) door de volgende stappen uit te voeren:

1. Download de databron vanuit Tableau Cloud.
2. Start Tableau Desktop.
3. Open de gepubliceerde databron of werkmap.
4. Ga naar het tabblad Databronnen.
5. Klik met de rechtermuisknop op de naam van de databron en selecteer Verbinding bewerken.
6. Typ in het bestandsnavigatorvenster en in het veld Bestandspad het UNC-pad naar het bestand. Bijvoorbeeld: \\\\server\_name\\datasource.xls.
7. Selecteer Server > Databron publiceren en publiceer de databron.

U kunt in Tableau Desktop controleren of het UNC-pad voor de databron wordt herkend door met de rechtermuisknop op de databron te klikken en Eigenschappen te selecteren.

### Het bestandspad voor (verouderd) wijzigen

Als er een verouderde **Bridge-**planning wordt gebruikt om te vernieuwen, is de locatie van het bestand met de databron opgeslagen.

U kunt de onderstaande procedure gebruiken om het bestandspad voor de databron te wijzigen.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Verwijs naar de databron aan en klik vervolgens op het pictogram **Bewerken** (![](/tableau/current/nl-nl/online/nl-nl/Img/to_sync_edit_icon.png)) dat verschijnt.
    
    ![Bibliotheekdata met bewerkings- en kalenderpictogrammen.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_client_editpath.png)
3. Voer in het dialoogvenster de padlocatiedata in en klik op Opslaan.
    
    ![Een dialoogvenster met een invoerveld voor het bestandspad en opties om op te slaan of te annuleren.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_client_filepath.png)

## TDC-bestanden gebruiken voor generieke JDBC- of ODBC-verbindingen

U kunt de hieronder beschreven stappen uitvoeren zodat aanpassingen voor algemene JDBC- of ODBC-verbindingen die via een Tableau Datasource Customization (TDC)-bestand zijn ingeschakeld, ook door Bridge worden gebruikt.

Stap 1: De generieke JDBC- of ODBC-verbinding aanpassen

Als u nog niet weet welk type aanpassingen u kunt aanbrengen in uw JDBC- en ODBC-verbindingen en hoe u een TDC-bestand maakt, raadpleegt u [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) in de Tableau Help.

Stap 2: Het TDC-bestand opslaan in de Mijn Tableau Bridge-opslagplaats

Als u wilt dat Bridge de aanpassingen gebruikt die voor algemene ODBC- of JDBC-verbindingen zijn opgegeven, moet u het TDC-bestand opslaan op de locatie die in de onderstaande procedure is opgegeven. Om JDBC- of ODBC-verbindingen via Bridge-pools te vernieuwen moet deze stap voor alle clients in de pool worden uitgevoerd.

1. Ga op de machine waarop de client is geïnstalleerd, naar de map Databronnen in de Mijn Tableau Bridge-opslagplaats.
    
    De standaardlocatie van de map is
    
    - Windows: `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux: `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. Plaats het TDC-bestand (.tdc) in de map Databronnen.
3. Sluit de client af en start deze opnieuw op, zodat de wijzigingen van kracht worden. De manier waarop u de client opnieuw opstart, is afhankelijk van of de client in de toepassings- of servicemodus wordt uitgevoerd.
    
    - Voor de toepassingsmodus: selecteer Afsluiten in het clientmenu.
    - Voor de servicemodus: selecteer Toepassing in het vervolgkeuzemenu Modus; selecteer vervolgens Afsluiten in het clientmenu.
4. Herhaal stap 1-3 voor alle clienten in de pool.

**Opmerkingen:**

- Voor meer informatie over het maken en aanpassen van een TDC-bestand, verwijzen wij u naar het Help-onderwerp van Tableau Desktop. [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm).
- Nadat u het TDC-bestand op de gewenste locatie hebt opgeslagen, worden de aanpassingen toegepast op alle generieke JDBC- of ODBC-verbindingen met dezelfde onderliggende data.
- Als u wilt controleren of het TDC-bestand wordt gebruikt, kunt u de clientlogboekbestanden (bijvoorbeeld C:\\Users\\jsmith\\Documents\\My Tableau Bridge Repository\\Logs) controleren op een van de volgende logboekvermeldingen:
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` of `Applying customization for genericodbc`

## Het verbindingstype wijzigen

Een databron kan een van deze twee verbindingstypen gebruiken: live of extract. Het verbindingstype bepaalt de frequentie waarmee de inhoud kan worden bijgewerkt om de wijzigingen in de onderliggende data weer te geven. Afhankelijk van de data waarmee verbinding wordt gemaakt, kunnen sommige databronnen live- of extractieverbindingen hebben en kunnen andere databronnen alleen extractieverbindingen hebben. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor meer informatie.

Zie [De databron bewerken](https://help.tableau.com/v0.0/online/nl-nl/to_bridge_eds.htm#editing-the-data-source) voor het wijzigen van het verbindingstype van een ingesloten databron van een werkmap.

## Verbindingen repareren

Soms gebeurt er iets waardoor een of meer verbindingen niet meer normaal functioneren. Wanneer dit gebeurt, wordt er een melding weergegeven in de client. Deze melding geeft doorgaans informatie die u naar de oorzaak van het probleem kan leiden. Als de waarschuwing echter geen informatie biedt over probleemoplossing en uw client wordt uitgevoerd in Servicemodus, kunt u de optie Reparatie gebruiken om te proberen de verbindingen opnieuw in te stellen.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram.
2. Selecteer Repareren in het vervolgkeuzemenu. Hiermee stopt en start u de service opnieuw. Dit kan voldoende zijn om het probleem op te lossen.