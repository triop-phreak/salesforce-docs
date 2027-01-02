---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13be793693e4e05896912091df1ee68379bf01040c60fa57668c0855c36df205
title: Weergaveversnelling
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b8972d189ad8dbfedbc0553cb3193f125426f4710c1d5cf97e312a52fb4bde2
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaveversnelling

**Belangrijke wijzigingen voor Tableau-weergaveversnelling en -dataversnelling**

De functie Weergaveversnelling en de dataversnellings-API's van Tableau zijn niet meer beschikbaar. Deze functies zijn vanaf juni 2026 buiten gebruik gesteld in Tableau Cloud en in Tableau Server- versie 2026.2.

Beheerders en werkmapeigenaren die een Creator- of Explorer-licentie hebben, kunnen werkmappen versnellen op Tableau Server. Beheerders kunnen individuele weergaven opschorten of versnelling voor hun site uitschakelen. Weergaveversnelling laadt weergaven sneller door de data van de werkmap vooraf te berekenen en op te halen in een achtergrondproces. Er zijn twee mogelijke knelpunten bij het laden van een weergave:

1. Query's uitvoeren (data ophalen uit de databron).
2. Renderen (het maken van visuele elementen, zoals het tekenen van vormen of het renderen van een kaart).

De tijd die nodig is om een werkmap te laden, is afhankelijk van de gecombineerde tijd die nodig is om deze twee stappen uit te voeren. Niet alle weergaven kunnen echter worden versneld. Weergaveversnelling verbetert de prestaties van de eerste stap (query's uitvoeren). Als de weergave langzaam wordt geladen om andere redenen dan het uitvoeren van query's, verbetert Weergaveversnelling de prestaties van de werkmap niet.

Wanneer gebruikers aangepaste weergaven maken bovenop een versnelde weergave, worden de tien meest gebruikte aangepaste weergaven automatisch vooraf berekend. Deze versnelde aangepaste weergaven tellen niet mee voor de weergavelimiet. Aangepaste weergaven die de afgelopen 14 dagen niet zijn geopend, worden niet versneld. Als u een aangepaste weergave rechtstreeks versnelt, worden zowel de oorspronkelijke weergave als de aangepaste weergave versneld.

## Uw weergave versnellen

1. Meld u aan bij een site op Tableau Server.
2. Navigeer vanaf de startpagina of de pagina Verkennen naar de weergave die u wilt versnellen.
3. Kies het pictogram Versnellen en selecteer de schakelaar om te Versnellen.

![Venster Weergaveversnelling](/tableau/current/nl-nl/server-linux/nl-nl/Img/view_acceleration.png)

**Opmerking:** het uitschakelen van Versnellen heeft tot gevolg dat gebruikers een weergave niet kunnen versnellen, maar de versnellingsoptie wordt hiermee niet uit de weergave verwijderd.

U kunt de weergaven vanaf de werkmappagina ook op een van de volgende drie manieren versnellen:

1. Selecteer de gewenste weergave en kies Versnelling > Aan in het menu Acties.  
    ![Versnellingsoptie in het menu Acties op de werkmappagina](/tableau/current/nl-nl/server-linux/nl-nl/Img/viewacc_3.png)
2. Selecteer het menu Meer opties (...) voor de gewenste weergave en kies Versnelling > Aan.  
    ![Versnellingsoptie op rijniveau in het menu Meer opties op de werkmappagina](/tableau/current/nl-nl/server-linux/nl-nl/Img/viewacc_2.png)
3. Kies om alle weergaven in de werkmap te versnellen Versnelling > Aan in het menu Meer opties (...).  
    ![Versnellingsoptie op in het menu Meer opties op de werkmappagina](/tableau/current/nl-nl/server-linux/nl-nl/Img/viewacc_1.png)

**Opmerking:** Weergaveversnelling is niet beschikbaar in Tableau Desktop.

## Inzicht in waarom Weergaveversnelling niet beschikbaar, opgeschort of ineffectief is

### Weergaveversnelling is niet beschikbaar

Er zijn een paar scenario's waarin versnelling niet beschikbaar is voor een weergave.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Probleem</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oplossing</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De weergave bevat geen historische data voor de tijd die nodig is om query's uit te voeren.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Elke keer dat een weergave wordt geladen, duurt het een paar minuten voordat de data van de visualisatie beschikbaar zijn. Voor een nieuw gemaakte weergave laadt u de weergave en wacht u een paar minuten voordat u probeert deze te versnellen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De historische tijd die nodig is om query's voor de weergave uit te voeren, is minder dan 2 seconden.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Versnelling wordt niet ondersteund voor dergelijke weergaven, omdat versnelling de prestaties van de weergave niet significant zal verbeteren.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De weergave heeft geen ingesloten referenties.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om de data vooraf te berekenen, moet Tableau automatisch op de achtergrond verbinding maken met de databron, zonder enige gebruikersinteractie. Als gevolg hiervan wordt Weergaveversnelling alleen ondersteund voor werkmappen met ingesloten verbindingsreferenties.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De weergave heeft op gebruikers gebaseerde functies of de weergave heeft een databron met op gebruikers gebaseerde functies.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Momenteel ondersteunt Tableau het versnellen van dergelijke weergaven niet. Voorbeelden van op gebruikers gebaseerde functies zijn USERDOMAIN() en USERNAME().</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De eigenaar van de weergave is inactief.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om de data vooraf te kunnen berekenen, moet de eigenaar een actieve gebruiker zijn. Tableau biedt geen ondersteuning voor het versnellen van een weergave als de eigenaar ervan inactief is. <a href="https://help.tableau.com/current/server/nl-nl/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Wijzig het eigendom</a> naar een actieve gebruiker.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Het beleid inzake nieuwheid van data van de weergave is minder dan 2 uur.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De kosten kunnen hoog zijn voor het versnellen van weergaven die zo vaak worden vernieuwd, en Tableau wil de prestaties van uw site niet overbelasten. Zie <a href="https://help.tableau.com/current/server/nl-nl/data_freshness_policy.htm" target="_blank">Een beleid inzake nieuwheid van data instellen</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">De site heeft de limiet bereikt voor het aantal weergaven dat kan worden versneld.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/nl-nl/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">Werk de site-instellingen bij</a> om het maximale aantal weergaven dat versneld kan worden te verhogen of kies Geen limiet.</td></tr></tbody></table>

### Weergaveversnelling is opgeschort

Er zijn een paar scenario's waarin de versnelling wordt opgeschort.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Probleem</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oplossing</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De versnelling van de weergave is opgeschort.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/nl-nl/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">Schakel versnelling voor de weergave opnieuw in</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Er worden achtergrondversnellingstaken uitgevoerd om de data voor de weergave vooraf te berekenen.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Als deze taken regelmatig mislukken, wordt de weergave automatisch opgeschort. De taken kunnen mislukken in de volgende gevallen:</p><ul><li>De referenties van een weergave zijn verlopen. <a href="https://help.tableau.com/current/server/nl-nl/manage_stored_credentials.htm#update-saved-credentials" target="_blank">Werk de referenties van de weergave bij</a>.</li><li>De eigenaar van de weergave wordt inactief. <a href="https://help.tableau.com/current/server/nl-nl/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Wijzig het eigendom</a> naar een actieve gebruiker.</li><li>De databron van de weergave is verwijderd. Neem contact op met de eigenaar van de weergave om de databron bij te werken.</li><li>De taak om de data vooraf te berekenen duurt te lang en er treedt een time-out op. Weergaveversnelling heeft een maximale looptijd van 30 minuten. Neem contact op met de eigenaar van de weergave om de werkmap te optimaliseren.</li></ul></td></tr></tbody></table>

### Weergaveversnelling is ineffectief

Weergaveversnelling vermindert de tijd die nodig is om query's van een weergave uit te voeren. Als de tijd die nodig is om query's uit te voeren niet het knelpunt is voor de laadtijd van de visualisatie, zult u geen significante prestatieverbetering merken tijdens het laden van een visualisatie. Op dezelfde manier heeft een weergave doorgaans veel query's. U kunt query's niet versnellen met tijdelijke functies, zoals nu() of door relatieve-datumfilters te gebruiken. Als een weergave een langlopende query met tijdelijke functies heeft, merkt u geen verbetering in de prestaties tijdens het laden van een visualisatie.

## Versnelde weergaven vernieuwen

### Op gebeurtenissen gebaseerde vernieuwing van versnelde weergaven

In werkmappen met een extract worden alle versnelde weergaven vernieuwd wanneer de extractvernieuwing is voltooid. Wanneer een werkmap opnieuw wordt gepubliceerd of een andere naam krijgt, worden alle versnelde weergaven in de werkmap vernieuwd.

### Op schema gebaseerde vernieuwing van versnelde weergaven

Schema's voor het vernieuwen van versnelde weergaven kunnen alleen worden geconfigureerd als een werkmap ten minste één livedatabron heeft.

Versnelde weergaven voor werkmappen die gebruikmaken van livedatabronnen worden vernieuwd op basis van het beleid inzake nieuwheid van data van de werkmap. Als er geen planning is ingesteld voor het vernieuwen van de data, wordt het standaardbeleid inzake nieuwheid van data gebruikt. Zie [Een beleid inzake nieuwheid van data voor een werkmap bewerken](https://help.tableau.com/current/online/nl-nl/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy) voor meer informatie.

## Weergaveversnelling beheren op uw site

Standaard is Weergaveversnelling toegestaan.

1. Meld u aan bij uw site op Tableau Server.
2. Kies Instellingen in het linkerdeelvenster.
3. Scrol op het tabblad Algemeen naar de sectie Weergaveversnelling.
4. Schakel het selectievakje in om Creators en Explorers toe te staan weergaven in hun werkmappen te versnellen.Schakel het selectievakje uit om Weergaveversnelling voor de site uit te schakelen.  
    **Opmerking:** als u het selectievakje uitschakelt, kunnen gebruikers de weergaven in hun werkmappen niet versnellen. De versnellingsoptie wordt hiermee echter niet uit de weergaven verwijderd.
5. Voer het maximale aantal weergaven in dat versneld kan worden voor uw site of kies Geen limiet.  
    ![Instellingen voor Weergaveversnelling](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin_view_acceleration.png)

## Aanbevolen weergaven versnellen

Op basis van de querytijd en het gebruik van een werkmap beveelt Tableau soms versnelling aan om de prestaties van langzamere en populairdere weergaven en dashboards te verbeteren. Als er versnelling beschikbaar is voor een weergave, kunnen gebruikers elke 30 dagen versnelling voor een weergave aanbevelen.

Wanneer een gebruiker een weergave bezoekt, ziet deze de optie om versnelling aan te bevelen aan de sitebeheerder of werkmapeigenaar.

![Venster Weergaveversnelling. Versnelling vermindert de initiële laadtijd voor weergaven met langlopende query's. Verzend een aanbeveling naar de werkmapeigenaar om deze weergave te versnellen. Knop Versnelling aanbevelen](/tableau/current/nl-nl/server-linux/nl-nl/Img/view_acceleration_recommend.png)

Wanneer de sitebeheerder of werkmapeigenaar dezelfde weergave bezoekt, ziet deze de optie om de weergave te versnellen evenals hoeveel gebruikers versnelling hebben aanbevolen.

![Venster Weergaveversnelling. Versnelling vermindert de initiële laadtijd voor weergaven met langlopende query's. Versnelling aanbevolen door 1 kijker](/tableau/current/nl-nl/server-linux/nl-nl/Img/view_acceleration_recommended.png)

### Weergaven beheren die zijn aanbevolen voor versnelling

Als sitebeheerder kunt u zien wanneer Tableau versnelling voor een weergave heeft aanbevolen:

1. Meld u aan bij uw Tableau-site.
2. Kies Taken in het linkerdeelvenster.
3. Controleer in de kolom Versnellingsstatus op weergaven met de status Aanbevolen. U kunt ook gebruikmaken van Filter in het rechtervenster om te filteren op weergaven met de status Aanbevolen.

Gepersonaliseerde aanbevelingen voor versnelling als werkmapeigenaar of beheerder:

1. Meld u aan bij uw Tableau-site.
2. Kies rechtsboven op de pagina het pictogram van het menu Account.
3. Selecteer Mijn inhoud.
4. Selecteer het tabblad Prestaties.
5. In de kolom Acties kiest u Versnellen.

## Versnelling automatisch opschorten om bronnen te besparen

Om bronnen te besparen, kunnen beheerders de versnelling automatisch opschorten voor weergaven die voortdurend mislukken. Beheerders kunnen een drempelwaarde instellen voor het aantal keren dat een versnellingstaak per dag, week of maand mag mislukken voordat de versnelling automatisch wordt opgeschort.

1. Meld u aan bij uw Tableau-site.
2. Kies Instellingen in het linkerdeelvenster.
3. Scrol op het tabblad Algemeen naar de sectie Weergaveversnelling.
4. Onder Versnelde weergaven automatisch onderbreken om bronnen te besparen selecteert u Automatisch opschorten toestaan.
5. Voer het aantal mislukte versnellingen in dat binnen een bepaalde periode kan optreden voordat de weergaveversnelling wordt opgeschort.
6. Selecteer het tijdsbereik waarvan u een monster wilt nemen: dag, week of maand.  
    Als u bijvoorbeeld 25 invoert als het getal en week als de tijdsperiode, wordt de versnelling van de weergave opgeschort als de weergave in een periode van 7 dagen meer dan 25 keer mislukt.
7. Kies Opslaan.  
    
    ![Dialoogvenster voor het instellen van het maximale aantal fouten voor versnelling](/tableau/current/nl-nl/server-linux/nl-nl/Img/viewacc_4_Server.png)

## Werkmappen met dataversnelling bekijken en beheren

1. Meld u aan bij uw Tableau-site.
2. Kies Taken in het linkerdeelvenster.
3. Selecteer het tabblad Versnelde weergaven.
4. Kies het menu Acties (...) om de versnelling voor de geselecteerde weergave of weergaven te hervatten of op te schorten.
![Tabblad Versnelde weergaven op pagina Taken](/tableau/current/nl-nl/server-linux/nl-nl/Img/admin_acceleration_tasks.png)

## Meldingen voor Weergaveversnelling beheren

Beheerders kunnen beheren of ze meldingen willen ontvangen voor weergaven die automatisch worden opgeschort.

1. Meld u aan bij uw Tableau-site.
2. Kies Instellingen in het linkerdeelvenster.
3. Scrol op het tabblad Algemeen naar de sectie Meldingen beheren.
4. Als u meldingen wilt ontvangen voor weergaven die automatisch worden opgeschort, vinkt u het vakje aan voor Weergaveversnelling.
5. Kies Opslaan.

Wanneer weergaven automatisch worden opgeschort, worden er meldingen verzonden naar site- en serverbeheerders. De melding bevat informatie over waarom de weergave is opgeschort en het tijdstip waarop de weergave is opgeschort. Selecteer de melding om naar het tabblad Versnelde weergaven te gaan op de pagina Taken. Vanaf deze pagina kunnen beheerders op versnellingsstatus filteren om weergaven te vinden die automatisch zijn opgeschort.

## Inzicht in de gebruikerscontext voor vooraf berekenen

Vooraf berekenen voor werkmappen met dataversnelling wordt uitgevoerd met de gebruikerscontext van slechts één gebruiker. Deze gebruiker is:

- de eigenaar van de werkmap (als er geen gebruikersfilters in de werkmap of databron staan, of als er gebruikersfilters op de databron staan, maar de databron een gepubliceerde databron is);  
    of
- de gebruiker die de vorige keer dat de werkmap werd gepubliceerd, is geselecteerd voor het genereren van miniaturen (als er gebruikersfilters in de werkmap staan en de databron geen gepubliceerde databron is).

## Inzicht in de kosten van Weergaveversnelling

Als u deze functie inschakelt, neemt de rekenlast en het aantal taken in de Tableau Server - Backgrounder-processen toe, omdat Weergaveversnelling de vereiste data ophaalt uit databronnen in een achtergrondproces. In de volgende gevallen wordt er een achtergrondtaak uitgevoerd om de data van een ingeschakelde werkmap vooraf te berekenen:

- De werkmap en de gepubliceerde databron worden opnieuw gepubliceerd (inclusief het opslaan via webauthoring).
- Een extract dat door de werkmap wordt gebruikt, wordt vernieuwd.

Beheerders moeten rekening houden met deze kosten voordat ze Weergaveversnelling voor veel werkmappen inschakelen of versnellingstaken te vaak inplannen.

- Werkmappen die zwaar worden bewerkt en opnieuw worden gepubliceerd, zijn mogelijk niet geschikt omdat elke herpublicatie het vooraf berekenen activeert. We raden versnelling aan voor werkmappen die zijn gepubliceerd voor gebruik.
- Als een werkmap meerdere extracten gebruikt, activeert het vernieuwen ervan het vooraf berekenen van de data. Regelmatige extractvernieuwingen voor ingeschakelde werkmappen kunnen dus een piek veroorzaken in de taakbelasting van de Backgrounder, vooral gezien het feit dat, door het ontwerp, Weergaveversnelling-taken worden uitgevoerd na de succesvolle extractvernieuwing.
- De vooraf berekende data voor werkmappen wordt opgeslagen als gerealiseerde weergaven in Hyper.