---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75aa7a96172262cf6f3fbe9059da767d9180777d41b3b87e9174aa3395c3cdb3
title: Content Migration Tool van Tableau-instellingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-settings.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfa9a74e2257d29b8dc0120c6a23bcda952157b55deb02f487c4f163dfb74814
description: View and update Content Migration Tool settings, including logs and diagnostics.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Content Migration Tool van Tableau-instellingen

De Content Migration Tool van Tableau\-standaardinstellingen werken in de meeste gevallen, maar u kunt deze wijzigen als dat nodig is, of als u met Tableau-ondersteuning werkt en zij u vragen om wijzigingen aan te brengen.

De Content Migration Tool\-instellingen bekijken of bijwerken:

1. Open Content Migration Tool.
2. Klik op Help > Settings. Het dialoogvenster Instellingen wordt geopend:
    
    ![Tabblad Geavanceerd van het venster Instellingen met geavanceerde opties voor het hulpmiddel voor inhoudsbeheer.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-settings.png)  
    
    Diagnostics—Klik op Open Log Folder om de locatie van de logboeken te openen. Hier kunt u de logboeken bekijken en in een zip-bestand opslaan als u ze naar Tableau wilt sturen. Zie [Logboekbestanden van Content Migration Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/cmt-logfiles.htm) voor meer informatie.
    
    Selecteer Enable Network Tracing als u met Ondersteuning werkt en zij u vragen een netwerktracering in de logboeken op te nemen. Dit is van toepassing totdat u de optie wist of Content Migration Tool opnieuw start.
    
    Security—De versleutelingssleutel wordt tijdens de installatie automatisch gegenereerd. Als u de versleutelingssleutel wijzigt, kunnen migratieplannen met ingesloten wachtwoorden die met de vorige sleutel zijn gemaakt, niet worden geopend. Als u meerdere installaties van Content Migration Tool van Tableau hebt en migratieplannen wilt delen, moet u ervoor zorgen dat de versleutelingssleutel die door elke instantie van de tool wordt gebruikt, dezelfde is.
    
    Migration Scripts—Standaard wordt er een waarschuwing weergegeven wanneer een migratieplan wordt uitgevoerd dat migratiescripts of uitvoerbare bestanden bevat. Andere gebruikers kunnen deze bestanden bewerken, dus controleer of ze veilig zijn voordat u de migratie uitvoert. Als u deze instelling in- en uitschakelt, wordt ook uw waarschuwingsvoorkeur voor de consolerunner bijgewerkt. Zie [De Content Migration Tool van Tableau-consolerunner gebruiken](https://help.tableau.com/current/server-linux/nl-nl/cmt-deployment_console_runner.htm) voor meer informatie.
    
    Tuning—In bijna alle gevallen kunt u dit op de standaardinstellingen laten staan. Als u met Ondersteuning werkt, kunnen zij u vragen deze instellingen te wijzigen.
    
    Temporary Files—Selecteer een locatie voor tijdelijke bestanden als u de standaardinstelling wilt wijzigen. Dit is de locatie waarnaar inhoud wordt gekopieerd tijdens een migratie. Mogelijk wilt u dit wijzigen als de standaardlocatie niet voldoende ruimte heeft om gemigreerde inhoud tijdelijk te bewaren.
    
    Networking—Door Allow Legacy HTTPS Connections te selecteren, hebt u de mogelijkheid om verbinding te maken met Tableau Server-installaties die draaien met oudere HTTPS-configuraties (bijvoorbeeld SSL v3). Dit wordt niet aanbevolen.

## Wie kan dit doen?

Normaal gesproken kunnen de hierboven genoemde taken alleen worden uitgevoerd door een gebruiker met beheerderstoegang op de computer waarop Content Migration Tool is geïnstalleerd.