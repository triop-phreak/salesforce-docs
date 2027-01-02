---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ad170d80dbc5d475b977c7321cf88356142bac7d410f918b0d6e82a906e9868
title: Virtuele verbindingen migreren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a88e89c887382b0ce1db55d136dc2ded624d4a9f37a81b41620f117793202fc0
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Virtuele verbindingen migreren

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

Als uw organisatie afhankelijk is van virtuele verbindingen in Tableau Server, moet u deze migreren voordat u verdergaat. Als u geen virtuele verbindingen hebt geconfigureerd voor Tableau Server, slaat u deze procedure over.

Het migreren van virtuele verbindingen van Tableau Server naar Tableau Cloud is een handmatig proces. U moet de virtuele verbinding (of de gepubliceerde databron en virtuele verbinding) opnieuw maken op uw Tableau Cloud-site, de databron in elke werkmap vervangen door de nieuwe virtuele verbinding en vervolgens eventuele berekeningsformules van de oorspronkelijke werkmapdatabron kopiëren/plakken naar de bijgewerkte.

**Stap 1: maak de virtuele verbinding opnieuw en test deze op Tableau Cloud**

Zie [Een virtuele verbinding tot stand brengen](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_conn.htm).

**Stap 2: maak gepubliceerde databronnen die zijn gemaakt met de virtuele verbinding opnieuw**

U moet alle gepubliceerde databronnen die gebruikmaken van virtuele verbindingen opnieuw maken:

1. Volg de procedure bij [Een virtuele verbinding gebruiken](https://help.tableau.com/current/online/nl-nl/dm_vconn_use.htm).
2. [Een gepubliceerde databron maken](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) in Tableau Cloud, zodat deze exact de oorspronkelijke Server-databron weerspiegelt. De volgende details moeten overeenkomen:
    - Alle velden in de oorspronkelijke databron moeten bestaan in de nieuwe databron
    - Veldnamen: het hoofdlettergebruik moet ook overeenkomen
    - Meetwaarden en dimensies moeten van oorspronkelijk naar nieuw veld worden toegewezen
    - Standaardinstellingen van velden. Zie [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm).
3. Let op of Tableau Bridge vereist is voor de databron.

**Stap 3: werk werkmappen bij om eerdere databronnen te vervangen**

Voer de volgende procedure uit vanuit Tableau Desktop voor elke werkmap die u naar Tableau Cloud wilt migreren:

1. Meld u aan bij Tableau Server, navigeer naar de werkmap die u migreert en download vervolgens de werkmap.
2. Selecteer in de werkmap **Bestand > Sluiten**. Sluit Tableau Desktop niet af.
3. Afmelden bij Tableau Server: **Server > Aangemeld bij http://example > Afmelden**. U krijgt een waarschuwing over het afmelden terwijl u verbonden bent met Tableau Server. Klik op **OK**.
4. Aanmelden bij Tableau Cloud: **Server > Aanmelden > Tableau Cloud**.
5. Selecteer op het startscherm van Desktop het werkmapbestand om het opnieuw te openen.
    
    U ontvangt twee foutberichten _Kan actie niet voltooien_. Sluit de foutberichten. Wanneer het werkblad wordt geopend, wordt het bericht _Werkblad niet beschikbaar_ weergegeven. Bewerk de verbinding niet vanuit het hoofdvenster.
6. Als u al een nieuwe gepubliceerde databron hebt gemaakt, gaat u verder met stap 8. Anders kunt u de databron bijwerken door naar **Data > Nieuwe databron** te navigeren.
    
    - Navigeer naar de nieuwe virtuele verbinding die u voor deze werkmap hebt gemaakt en klik vervolgens op **Verbinding maken**.
    - Open de originele Tableau Server-werkmap en kopieer de formules. Plak de formules in de bijgewerkte Cloud-werkmap.
7. Maak een nieuwe databron die exact overeenkomt met de vorige databron. Veldnamen moeten exact overeenkomen.
8. Databron vervangen: klik op het tabblad Data met de rechtermuisknop op de databron die u zojuist hebt gemaakt en klik vervolgens op **Databron vervangen**. Geef in **Databron vervangen** de juiste bron op in de selector **Vervanging** en klik vervolgens op **OK**.
9. Klik met de rechtermuisknop op de oude databron en selecteer **Sluiten**.
10. De databronnen publiceren:
    - Selecteer afzonderlijk van Tableau Cloud **Publiceren > Databron > Naam van databron**.
    - Selecteren ingesloten in de werkmap **Publiceren > Werkmap**.

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. **U bent hier**: Virtuele verbindingen migreren
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm#clou)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)