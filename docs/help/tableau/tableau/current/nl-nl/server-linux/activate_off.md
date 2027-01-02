---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53edf586470f707c5dfbc00a5a921c02eb40a8a1d2e83f863d30f61e52d427d2
title: Tableau Server offline activeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fc04e3df4f5eb9283360cec7c51f0b82479d14b46595b632afe9f6538068b6f
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server offline activeren

Wanneer u Tableau Server installeert, moet u ten minste één productcode activeren. We raden u echter aan om alle Tableau Server\-licenties activeren die te vinden zijn in het Tableau-klantenportaal. Hiervoor wordt de server geactiveerd en wordt het aantal licentieniveaus gespecificeerd dat u aan gebruikers kunt toewijzen. Voor offline activering in Tableau Server met ATR kunt u de offline activerings-ID gebruiken of de productcodenaam die in het veld Offline activerings-ID in het Tableau-klantenportaal wordt weergegeven. Zie het knowledgebase-artikel [De juiste code voor offline activeren zoeken op Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) (in het Engels) voor informatie over het zoeken van de juiste code.

Soms moet u licenties ook activeren nadat Tableau Server is geïnstalleerd, bijvoorbeeld als u capaciteit aan uw server toevoegt of een nieuwe productcode aanvraagt. Als u geen productcode hebt, kunt u deze aanvragen bij het [Tableau-klantaccountcentrum](http://myaccount.tableau.com/).

**Opmerking:** als u een productcode activeert nadat Tableau Server al is gestart, moet u Tableau Server opnieuw starten om de wijzigingen door te voeren.

In de meeste gevallen kunt u uw code rechtstreeks vanuit Tableau Server activeren, tijdens de installatie of later, via de pagina Licenties van TSM (Tableau Services Manager). Er zijn echter enkele omstandigheden waarin dit niet mogelijk is. Als uw computer bijvoorbeeld niet met internet verbonden is of een firewall heeft die de toegang buiten uw intranet beperkt. In deze gevallen moet u een offline activering uitvoeren.

Tableau Server in een container ondersteunt alleen licentieactivering met behulp van Server ATR. Offline activering wordt niet ondersteund.

### Offline activering en LBLM (Licentiebeheer op basis van inloggen)

Vanaf Tableau Server versie 2023.1.0 wordt offline activering ondersteund voor LBLM (Licentiebeheer op basis van inloggen) wanneer uw server is geconfigureerd voor gebruik van de ATR-service (Authorization-to-Run). U kunt Tableau Server alleen configureren voor gebruik van de ATR-service tijdens het uitvoeren van een nieuwe installatie. Als klanten met een bestaande serverinstallatie een upgrade uitvoeren, moeten ze een nieuwe instantie van Tableau Server versie 2023.1.0 of later installeren en een back-up van hun bestaande installatie terugzetten in die nieuwe instantie.

Zie [Een Blauw/Groen-benadering gebruiken bij het upgraden van Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-blue-green.htm) (in het Engels) voor informatie over dit proces.

Zie [Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)](https://help.tableau.com/current/server-linux/nl-nl/atr_service.htm) (in het Engels) voor meer informatie over de ATR-service.

### Offline activering en USL (bijwerkbare abonnementslicenties)

Voor offline activering van bijwerkbare abonnementslicenties zijn speciale stappen vereist. Zie [USL activeren in offline of niet-verbonden omgevingen](https://help.tableau.com/current/server-linux/nl-nl/license_usl.htm#USLActivatingOffline) voor meer informatie.

Er zijn twee scenario's waarin u mogelijk een offline activering moet uitvoeren:

- Offline activering tijdens installatie: om een offline activering te voltooien wanneer u Tableau Server installeert.
- Offline activering van licenties na installatie: om een offline activering te voltooien nadat de server is geïnstalleerd en actief is.

## Overzicht van offline activering

De offline activering van Tableau Server is afhankelijk van uw activeringsmethode, met of zonder de ATR-service (Authorization-To-Run-service).

**Opmerking**: Wanneer u ATR gebruikt en een USL-licentie voor Tableau Server activeert, kunt u de naam van de **productcode** of de **offline activerings-ID** gebruiken. Wij raden aan om de productcode te gebruiken, omdat u dan de offline activerings-ID niet hoeft te bepalen.

Offline activering _zonder_ ATR omvat de volgende stappen:

1. Genereer een offline activeringsverzoekbestand.
2. Kopieer het offline activeringsverzoekbestand naar een computer met internettoegang.
3. Upload het offline activeringsverzoekbestand naar de [Tableau-activeringswebsite](https://www.tableau.com/nl-nl/support/activation).
4. Download het resulterende offline activeringsresponsbestand van de website. U zult dit bestand gebruiken om Tableau Server te activeren.

### Naamwijzigingen van het offline activeringsbestand

Vanaf Tableau Server versie 2023.1 ondersteunt het Tableau-licentiesysteem twee onderliggende licentietechnologieën. Vanuit een beheerperspectief is het enige configuratieverschil tussen de twee systemen de bestandstypen die worden gegenereerd en gebruikt voor offline activering. De licentietechnologie wordt bepaald tijdens de initiële installatie van Tableau Serveren kan na de installatie niet meer worden gewijzigd.  
  
We noemen de oudere (en nog steeds ondersteunde) versie van licentietechnologie FlexNet. De nieuwste versie van de technologie wordt ATR genoemd. Zie [Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)](https://help.tableau.com/current/server-linux/nl-nl/atr_service.htm) voor meer informatie. In de volgende tabel wordt de nomenclatuur voor bestandsnamen per technologie beschreven. De tabel bevat ook de generieke referentie.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Generieke bestandsnaam</th><th>Server ATR-bestandsnamen</th><th>FlexNet-bestandsnamen</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_yyyyMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Opmerking:** Omdat deze documentatie meerdere versies van Tableau Server ondersteunt, gebruiken we in dit onderwerp de generieke bestandsnaamreferenties (OfflineActivationRequest en OfflineActivationResponse). U kunt de licentietechnologie identificeren die uw Tableau Server\-installatie gebruikt aan de hand van het bestandstype dat in de volgende stappen wordt gegenereerd.

Als u probeert uw productcode te activeren vanaf de TSM-licentiepagina en een dialoogvenster ziet waarin staat dat online activering niet beschikbaar is, kunt u de code offline activeren. Het offline activeringsproces moet voor elke productcode één keer worden voltooid.

1. Klik op Licentie offline activeren.
    
    ![Er verschijnt een dialoogvenster met de melding dat online activering niet beschikbaar is en er worden methoden voor probleemoplossing aangeboden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_setup_offline_activate02.png)
2. Maak een aanvraagbestand voor offline activering (OfflineActivationRequest) voor de productcode.
    
    Maak een OfflineActivationRequest-bestand dat u uploadt naar de Tableau-activeringswebsite. Als uw productcode niet vooraf is ingevuld in het formulier, voert u de code in en klikt u op Offline bestand maken om op de lokale computer een OfflineActivationRequest-bestand te genereren.
    
    ![Hoe u een offline bestand kunt maken, uploaden en indienen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_setup_offline_activate04.png)
    
    Kopieer het OfflineActivationRequest-bestand naar een computer met internettoegang. U moet dit bestand uploaden naar de Tableau-activeringswebsite om een activeringsresponsbestand te genereren.
3. Upload en verzend het OfflineActivationRequest-bestand.
    
    U uploadt en verzendt het OfflineActivationRequest-bestand naar de Tableau-activeringswebsite. Hierdoor wordt automatisch een activeringsresponsbestand (OfflineActivationResponse) gegenereerd dat u kunt downloaden en terugkopiëren naar de Tableau Server\-computer.
    
    1. Open een browser op de computer waarop u het OfflineActivationRequest-bestand hebt gekopieerd en ga naar [http://www.tableau.com/nl-nl/support/activation](http://www.tableau.com/nl-nl/support/activation) om de pagina Activering van Tableau Support te openen.
    2. Klik op de pagina Offline activering op Bestand kiezen om het OfflineActivationRequest-bestand te selecteren.
    3. Klik op Activeringsbestand uploaden om het bestand naar de Tableau-activeringswebsite te verzenden.
    4. Klik op de link `here` om het OfflineActivationResponse-bestand naar uw computer te downloaden.
        
        ![Bericht dat de offline activering is gelukt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_setup_offline_activate08.png)
    5. Kopieer het OfflineActivationResponse-bestand naar de computer waarop Tableau Server is geïnstalleerd.
4. Upload het OfflineActivationResponse-bestand.
    
    Klik op de Tableau Server-computer op Activeringsbestand uploaden om het OfflineActivationResponse-bestand te uploaden naar Tableau Server. Wanneer u dit correct doet, wordt de knop Productcode activeren ingeschakeld.
    
    ![Een formulier dat u begeleidt bij het uploaden van een activeringsbestand.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_setup_offline_activate09.png)
5. Klik op Productcode activeren om de offline activering te voltooien.
6. (Sla deze stap over als u Tableau Server voor het eerst installeert.) 
    
    Start Tableau Server opnieuw op, zodat de licentiewijzigingen van kracht worden.

### Stap 1. Inloggen bij Tableau Services Manager

Voordat u verder kunt gaan, moet u inloggen bij TSM (Tableau Services Manager). Voer de volgende opdracht uit om in te loggen bij TSM:

`[tsm login](https://help.tableau.com/current/server-linux/nl-nl/cli_login.htm) -u <username>`

#### Wat doe ik als ik niet kan inloggen?

Het account dat u gebruikt om de rest van de installatie te configureren, moet lid zijn van de groep `tsmadmin` die tijdens de initialisatie is gemaakt. Als u de gebruikersaccounts in de groep `tsmadmin` wilt weergeven, voert u de volgende opdracht uit:

`grep tsmadmin /etc/group`

Als het gebruikersaccount zich niet in de groep bevindt, voert u de volgende opdracht uit om de gebruiker toe te voegen aan de groep `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

Nadat u de gebruiker aan de `tsmadmin`\-groep hebt toegevoegd, voert u de opdracht `tsm login` uit.

### Stap 2. Een offline activeringsverzoekbestand genereren

1. Open een terminalsessie op het eerste knooppunt.
2. Typ deze opdracht om uw offline activeringsbestand te verkrijgen: 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    U kunt uw productcode ophalen van het [Tableau-klantenportaal](http://customer.tableau.com). De doeldirectory moet al bestaan. Zie het knowledgebase-artikel [De juiste code voor offline activeren zoeken op Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) (in het Engels) voor informatie over de code die gebruikt moet worden voor offline activering.
    
    **Opmerking**: Wanneer u ATR gebruikt en een USL-licentie voor Tableau Server activeert, kunt u de naam van de **productcode** of de **offline activerings-ID** gebruiken. Wij raden aan om de productcode te gebruiken, omdat u dan de offline activerings-ID niet hoeft te bepalen.
3. Kopieer het offline activeringsbestand (OfflineActivationRequest) vanuit de doeldirectory naar een computer met internettoegang.

### Stap 3. Het offline activeringsverzoek uploaden naar de Tableau-activeringswebsite

1. Ga op de computer met internettoegang naar de Tableau-pagina [Productactiveringen](https://www.tableau.com/nl-nl/support/drivers/activation) (in het Engels).
2. Volg de instructies om uw OfflineActivationRequest-bestand te uploaden.
    
    Hierdoor wordt een activeringsresponsbestand (OfflineActivationResponse) gemaakt.
3. Download het bestand OfflineActivationResponse van de Tableau-activeringswebsite.

### Stap 4. Uw licentie initialiseren of activeren

1. Kopieer het bestand OfflineActivationResponse naar een locatie die toegankelijk is vanaf de Tableau Server\-computer.
2. Voer de volgende opdracht uit: 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **Opmerking:** bij gebruik van ATR om Tableau Server te activeren, moet `<path-and-activation-file>` verwijzen naar het verpakte bestand OfflineActivationResponse `.zip`. Pak het bestand OfflineActivationResponse niet uit voordat u deze opdracht uitvoert.
3. (Sla deze stap over als u Tableau Server voor het eerst installeert.) 
    
    Start Tableau Server opnieuw, zodat de licentiewijzigingen van kracht worden: 
    
    tsm restart
4. (Optioneel) Om te controleren of alle licenties zijn geactiveerd, kunt u deze opdracht uitvoeren:
    
    tsm licenses list
    
    Als u de bovenstaande stappen hebt uitgevoerd, ziet u een bevestigingsbericht:
    
    Activation successful.
    
    Tableau Server is geactiveerd. Als u aanvullende hulp nodig hebt, neem dan contact op met de [Technische ondersteuning van Tableau](http://www.tableau.com/nl-nl/support/request).