---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5eae93bec4adbabc075d527108230c3e338d5351f852725cdae30af360d5dbf
title: Verbindingen bewerken op Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/connections_modify.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b5468abc2204a50496770dd3bcf0a9a8387302c243a25606721cdfab2a29b31
description: Edit published data source connection details like server, port, and credentials on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbindingen bewerken op Tableau Server

Beheerders en eigenaren van databronnen kunnen de informatie beheren die beschrijft hoe een gepubliceerde databron verbinding maakt met de onderliggende data. Deze informatie omvat de naam of het adres van de databaseserver, de serverpoort, de gebruikersnaam van de database en of het wachtwoord al dan niet in de verbinding is ingesloten.

**Opmerking:** De mogelijkheid om verbindingen te bewerken wordt voornamelijk bepaald door de siterol en niet door de machtigingen voor de databron. Om verbindingen te kunnen bewerken, moet u de siterol Serverbeheerder, Sitebeheerder, of Creator hebben. Als u de siterol Creator hebt, moet u ook de eigenaar van de databron zijn.

1. Meld u aan bij de site met de databronnen die u wilt wijzigen, ga naar het tabblad Inhoud en selecteer Verkennen > Databronnen.
2. Selecteer de naam van de databron met de verbinding die u wilt bijwerken.
    
    Geef filters weer om naar de databron te zoeken of verklein de scope van de lijst met databronnen. De waarden die u typt in de velden Servernaam en Gebruikersnaam database worden behandeld als reguliere expressies.
3. In de weergave Verbindingen selecteert u het menu Acties (…) voor de databron en vervolgens Verbinding bewerken.
    
    ![Lijst met databronverbindingen met een uitgevouwen vervolgkeuzemenu, waarin de optie Verbinding bewerken wordt weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ds_connect3.png)
    
    Als u meerdere databronnen wilt bewerken, selecteert u de databronnen die u wilt bewerken en klikt u vervolgens op het menu Acties en Verbinding bewerken.
4. Werk de verbindingsinformatie bij.
    
    Als u voor Servernaam een IP-adres wilt gebruiken, zorg er dan voor dat de database of het stuurprogramma dat type verbinding ondersteunt. Als dit niet het geval is, voert u de naam van de databaseserver in.
    
    Zie ook [Verificatietypen voor data van Google, Salesforce en WDC](#google-sfdc-auth) verderop in dit onderwerp.
    
    ![Het dialoogvenster Verbinding bewerken met opties om de servernaam, serverpoort, gebruikersnaam en het wachtwoord van de geselecteerde dataverbinding te bewerken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ds_connect4.png)
    
    **Opmerking:** De knop Verbinding testen is uitgeschakeld in versies 2021.4 en later wanneer Vraag indien nodig de gebruiker om een wachtwoord is geselecteerd.
5. Klik op Opslaan.
6. Vernieuw de browserpagina zodat de wijzigingen van kracht worden.

## Verificatietypen voor data van Google, Salesforce en WDC

Google BigQuery, Google Analytics, Salesforce.com en veel Web Data Connector-verbindingen (WDC) gebruiken de OAuth-verificatiestandaard, die gebruikmaakt van beveiligde toegangstokens in plaats van alleen een gebruikersnaam en wachtwoord. Met OAuth hoeven databasereferenties niet in Tableau te worden opgeslagen en maken alle gebruikers verbinding via dit toegangstoken, inclusief Tableau Desktop\-gebruikers die werkmappen willen maken of bewerken die verbinding maken met de databron.

In de volgende secties worden de verbindingsmethoden voor Google en Salesforce beschreven. De opties voor de webdataconnector variëren, maar vereisen allemaal een inlog via het webgebaseerde aanmeldingsformulier van de provider om het toegangstoken vast te stellen.

### Verificatieopties voor Google

Wanneer u Google BigQuery- of Google Analytics-verbindingen bewerkt, selecteert u een van de volgende opties in het dialoogvenster Verbinding bewerken:

- Selecteer Google BigQuery-referenties (of van Google Analytics) in de verbinding insluiten om te verifiëren via een aangewezen account en selecteer vervolgens een bestaand account uit de lijst of selecteer verifieer account nu... om een nieuw account toe te voegen.
    
    Wanneer u een nieuw account toevoegt, wordt de inlogpagina van Google weergegeven. Nadat u de databasereferenties hebt opgegeven, vraagt Google u de toegang van Tableau tot de data te bevestigen. Wanneer u op Accepteren klikt, retourneert Google een toegangstoken dat kan worden gebruikt om verbinding te maken met de data.
    
    **Opmerking**: Als u extracten maakt van de Google-databron, selecteer dan deze eerste optie, zodat u vernieuwingstaken kunt inplannen.
- Selecteer Vraag de gebruiker indien nodig naar Google BigQuery/Analytics-referenties om te vereisen dat gebruikers verbinding maken via hun eigen individuele toegangstokens of zich aanmelden elke keer dat ze verbinding maken.

### Verificatieopties voor Salesforce.com

**Opmerking:** Dit is alleen van toepassing als Tableau Server is geconfigureerd om opgeslagen referenties voor Salesforce met OAuth te gebruiken. Als de server hier niet voor is geconfigureerd, gebruik dan het standaardproces hierboven voor het wijzigen van verbindingen. Zie [Salesforce.com OAuth veranderen in opgeslagen referenties](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc.htm) voor meer informatie over het configureren van Tableau Server om opgeslagen referenties te gebruiken met OAuth.

Wanneer u Salesforce.com-verbindingen bewerkt, kunt u een van de volgende opties selecteren in het dialoogvenster Verbinding bewerken:

- Selecteer Ingesloten Salesforce-gebruikersnaam en -wachtwoord in de verbinding om een traditionele verificatiemethode te gebruiken.
- Selecteer Ingesloten Salesforce-referenties in de verbinding om een OAuth-verbinding te gebruiken en vernieuwingstaken in te plannen, en selecteer vervolgens een bestaand account in de lijst of klik op Een Salesforce-account toevoegen om een nieuw account toe te voegen.
    
    Wanneer u een nieuw account toevoegt, wordt de inlogpagina van Salesforce.com weergegeven. Nadat u de databasereferenties hebt opgegeven, vraagt Salesforce.com u de toegang van Tableau tot de data te bevestigen. Wanneer u Tableau toegang verleent, maakt Salesforce.com een toegangstoken waarmee verbinding wordt gemaakt met de data.
    
    ![Instellingen om een geselecteerde dataverbinding te bewerken en verificatiedata in te voeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/connections7a.png)
- Selecteer Geen Salesforce-verificatie om te zorgen dat gebruikers zich elke keer dat ze verbinding maken, moeten aanmelden bij Salesforce.com. (Deze optie staat geen ingeplande extractvernieuwingen toe.)

## Voortgang monitoren

Wanneer u de wijzigingen opslaat in het dialoogvenster Verbinding bewerken, geeft het dialoogvenster de voortgang weer. Als u het dialoogvenster sluit, worden de wijzigingen op de achtergrond uitgevoerd totdat ze zijn voltooid. Tableau Server zal zoveel mogelijk wijzigingen doorvoeren. Eventuele fouten worden overgeslagen, maar vormen geen belemmering voor andere wijzigingen. Als u bijvoorbeeld probeert de servernaam te wijzigen en een wachtwoord toe te voegen aan verschillende verbindingen, zullen de servernamen en ook de wachtwoorden voor werkmappen worden gewijzigd. Maar omdat u geen wachtwoord aan een databron kunt toevoegen, worden de wachtwoorden voor de databronnen niet gewijzigd.

Zie [Achtergrondtaken voor extracten](https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd.htm) voor informatie over het controleren van de voortgang van deze taken.