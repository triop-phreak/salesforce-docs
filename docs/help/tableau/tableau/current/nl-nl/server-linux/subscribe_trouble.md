---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fe952f2ca641112fe25c17589e629f59271fef53c2dc09b69e368227096da7f
title: Problemen met abonnementen oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3025c1b3eb84036fabb486a38e36a829ad26d695d5ef631acc30daf501008b1
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met abonnementen oplossen

## "Kan de schermopname van de weergave niet goed weergeven."

Als u een abonnement met deze foutmelding ontvangt, kunnen er verschillende redenen zijn:

- **Ontbrekende referenties**: sommige weergaven worden gepubliceerd met ingesloten referenties. U ontvangt mogelijk de bovenstaande foutmelding als de ingesloten referenties inmiddels verouderd zijn of als de weergave opnieuw is gepubliceerd zonder de ingesloten referenties.
- **Database tijdelijk niet beschikbaar**: als de weergave een actieve databaseverbinding heeft en de database tijdelijk niet beschikbaar was toen het abonnement werd gegenereerd, kan de bovenstaande foutmelding worden weergegeven.
- **Achtergrondproces voor time-out**: standaard heeft het achtergrondproces dat abonnementen verwerkt een time-outwaarde van 30 minuten per weergave voor het weergeven van een weergave. Als het tonen van een weergave langer duurt dan deze tijdslimiet, mislukt de volgende weergave in de werkmap vanwege de time-out. In de meeste gevallen is dit standaard ruim voldoende tijd. Als het achtergrondproces echter een buitengewoon groot en complex dashboard verwerkt, is dat mogelijk onvoldoende tijd. U kunt de beheerdersweergave [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd_nonextract.htm) controleren om te zien of dat het geval is. Om de drempelwaarde voor time-outs te verhogen, gebruikt u de opdracht `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#subscriptions_timeout)`.

## Kan afbeeldingen in e-mail niet zien

Om afbeeldingen van inhoud weer te geven in een e-mail voor abonnementen, moeten gebruikers die zich hebben geabonneerd op weergaven, naast de machtiging Weergeven, ook de machtiging Afbeelding/PDF downloaden hebben. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.

## Uitbreidingen of Pulse-objecten zijn niet zichtbaar

In Tableau Cloud 2026.1 en hoger kunt u weergaven met uitbreidingen of Pulse-dashboardobjecten downloaden of u erop abonneren. Deze functionaliteit is in Tableau 2026.3 uitgebreid met miniaturen voor net gepubliceerde werkmappen, e-mails voor datameldingen en door de REST API aangestuurde afbeeldingsexports.

Vanaf Tableau Server 2026.3.1 is deze uitgebreide exportfunctionaliteit beschikbaar voor Tableau Server-implementaties om het genereren van statische uitvoer voor weergaven die uitbreidingszones bevatten mogelijk te maken. Met deze update kunt u statische uitvoer genereren die uitbreidingen, webzones, data-apps en afbeeldingsobjecten nauwkeurig weergeeft. Net als Tableau Cloud ondersteunt de update gebruikersdownloads, abonnementen, miniaturen, datagestuurde meldingen en REST API-uitvoer.

Onder bepaalde omstandigheden kan net gegenereerde uitvoer deze webgebaseerde objecten nog steeds als leeg weergeven als niet aan de compatibiliteitsvereisten wordt voldaan.

Controleer de volgende compatibiliteitsvereisten als uw webobjecten leeg zijn:

**Typen uitbreidingen:**

- **Tableau Cloud:** alleen door Tableau vertrouwde uitbreidingen (beschikbaar in Tableau Exchange) en Pulse-dashboardobjecten worden ondersteund. Als het dashboard gebruikmaakt van een extensie met netwerkfunctionaliteit, wordt het object leeg weergegeven in de abonnementsafbeelding.
- **Tableau Server:** Pulse-dashboardobjecten worden niet ondersteund en worden leeg weergegeven. Uitbreidingen met netwerkfunctionaliteit, zelf-gehoste of door een partner gehoste uitbreidingen, webpaginaobjecten en webafbeeldingsobjecten worden ondersteund als Tableau Server deze kan bereiken. Een object wordt leeg weergegeven als uw netwerkbeleid of firewallinstellingen de toegang tot de inhoud blokkeren. Neem contact op met uw serverbeheerder om de toegang te bevestigen.

**Servicebeschikbaarheid (Tableau Server):** uitbreidingen en webinhoud in abonnementen worden weergegeven door de service Momentopname van webinhoud. Als een beheerder de service heeft uitgeschakeld, worden deze objecten leeg weergegeven, omdat het abonnement terugvalt op de verouderde afbeeldingsexport. Neem contact op met uw serverbeheerder om te controleren of de service ingeschakeld is.

**Traag ladende weergaven of uitbreidingen:** wanneer het laden van complexe Tableau-weergaven of door het web gerenderde inhoud langer duurt, kan de service Momentopname van webinhoud de afbeelding vastleggen voordat de weergave is voltooid. Dit kan leiden tot momentopnameafbeeldingen die een draaiend laadpictogram of onvolledige zones weergeven. U kunt dit probleem voorkomen door de weergave te optimaliseren met behulp van standaardmethoden voor het oplossen van prestatieproblemen en zo de laadtijd te verkorten.

**Weergavestatus:** Abonnementen worden weergegeven op basis van de gepubliceerde versie van de weergave of een opgeslagen aangepaste weergave. Niet-opgeslagen wijzigingen of selecties worden niet weergegeven in de abonnementsmail.

**Bestandsindeling voor export:** uitbreidings- en Pulse-objecten worden alleen weergegeven als abonnementen in afbeeldingsindelingen worden geleverd en deze objecten worden momenteel niet ondersteund in PDF-bijlagen. Bovendien is PNG momenteel de enige ondersteunde indeling voor REST API-exports die uitbreidingszones bevatten. Ontwikkelaars moeten voor deze exports geen SVG-indeling opgeven.

**Werkmap opslaan:** zorg dat de werkmap wordt opgeslagen nadat u een visualisatie-uitbreiding hebt toegevoegd in webauthoring, zodat de abonnementsengine toegang heeft tot de nieuwe inhoud. En als oudere gepubliceerde werkmappen lege miniaturen weergeven, vernieuwt u de miniaturen in Tableau Cloud en Tableau Server door de werkmappen handmatig opnieuw te publiceren.

## Kan niet abonneren

Als u een weergave op Tableau Server kunt zien en deze een abonnementspictogram (![Het pictogram Abonneren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/subscribe_icon.png)) heeft in de rechterbovenhoek, kunt u zich hierop abonneren.

Om u te abonneren op een weergave, moet Tableau Server correct worden geconfigureerd (beschreven in [Abonnementen beheren](https://help.tableau.com/current/server/nl-nl/subscribe.htm)) en de weergave waarop u zich abonneert, moet ingesloten referenties voor de databron bevatten of helemaal niet afhankelijk zijn van referenties. Voorbeelden van het laatste zijn een werkmap die verbinding maakt met een extract dat niet wordt vernieuwd, of een werkmap waarvan de data zich in een bestand bevinden dat bij de publicatie bij de werkmap was inbegrepen. Het insluiten van referenties is een stap die plaatsvindt in Tableau Desktop (zie de [Help bij Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm) voor meer informatie).

## Geen abonnementspictogram

Het is mogelijk dat u een weergave ziet, maar dat u zich er niet op kunt abonneren. Dit kan gebeuren vanwegeverschillende redenen:

- **Er zijn geen abonnementen gepland**: Als er geen abonnementen zijn gepland of alle abonnementsplanningen zijn uitgeschakeld, wordt het abonnementspictogram niet weergegeven. Zie [Een planning maken of wijzigen](https://help.tableau.com/current/server/nl-nl/schedule_manage_create.htm) om een planning voor abonnementen in te stellen.
- **De weergave maakt gebruik van een live databaseverbinding**: weergaven met actieve databaseverbindingen, waarbij u om uw databasereferenties wordt gevraagd wanneer u voor het eerst op de weergave klikt, zijn niet beschikbaar voor abonnement. Een abonnement omvat een weergave (of werkmap), data en een schema. Om de voor de weergave vereiste data te leveren, heeft Tableau Server ingesloten databasereferenties nodig of data waarvoor geen referenties nodig zijn. Als het gaat om live databaseverbindingen, heeft Tableau Server de referenties niet, alleen de individuele gebruikers hebben deze. Daarom kunt u zich alleen abonneren op weergaven waarvoor geen referenties nodig zijn of die deze hebben ingesloten.

- **Tableau Server is geconfigureerd met vertrouwde verificatie**: het kan ook zijn dat u een weergave wel kunt zien, maar u zich er niet op kunt abonneren (geen abonnementspictogram) als Tableau Server is geconfigureerd voor vertrouwde verificatie. Zie [Zorgen voor toegang tot abonnementen](https://help.tableau.com/current/server/nl-nl/subscribe_alert_access.htm) voor meer informatie.

- **Een live databaseverbinding maakt gebruik van OAuth-verificatie**: Een gebruiker kan zich mogelijk niet abonneren op de weergave als de OAuth-referentie niet is ingesloten in de Live-databron of niet is opgeslagen met de gebruikerssleutelketen, of als het OAuth-vernieuwingstoken is verlopen.

## Ongeldige of ‘beschadigde’ abonnementen ontvangen

Als u naast uw in-productie-exemplaar ook abonnementen hebt geconfigureerd op test- of ontwikkelingsexemplaren van Tableau Server, schakelt u abonnementen uit op uw niet-productie-exemplaren. Als u abonnementen op alle exemplaren ingeschakeld houdt, kan het zijn dat uw gebruikers abonnementen ontvangen die geldig lijken, maar niet werken. Het kan ook zijn dat ze abonnementen ontvangen, ook al hebben ze zich afgemeld voor de weergave of werkmap.

## Ontbrekende bijlagen

U kunt een PDF-bijlage aan uw abonnement toevoegen als uw beheerder dit heeft ingeschakeld. Als de PDF-bijlage ontbreekt in uw abonnement, kan dat komen doordat de PDF groter is dan de limiet van de e-mailserver of de maximale grootte die is ingesteld door de serverbeheerders. In Tableau Server kan de maximale groottelimiet voor PDF-bijlagen bij abonnementen worden aangepast via de optie voor tsm-configuration: `subscriptions.max_attachment_size_megabytes`. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server-linux/nl-nl/email.htm) en [Een site voor abonnementen instellen](https://help.tableau.com/current/server-linux/nl-nl/subscribe.htm) voor meer informatie.

Vanaf Tableau 2024.1 kunt u e-mails versturen via uw eigen verzendserver. U kunt dan bijlagen versturen met een maximale e-mailgrootte van 10 MB.

Om deze functie in te schakelen, gaat u naar de site-instellingen, zoekt u de E-mailmeldingen aanpassen sectie, en vinkt u het vakje aan naast Uw SMTP-server gebruiken.

Opmerking: als u uw eigen verzendserver gebruikt, probeert Tableau een e-mail voor abonnementen te verzenden met een subset van de bijlage die kleiner is dan de limiet van 10 MB. Dit kan echter niet worden gegarandeerd. Als Tableau de bijlage niet kan verzenden, ziet u een bericht met de melding dat de bijlage te groot is om te verzenden.

## Opgeschorte abonnementen

Standaard wordt een abonnement na 5 opeenvolgende abonnementsfouten opgeschort. Als u de drempelwaarde wilt wijzigen van abonnementsfouten die mogen optreden voordat abonnementen worden opgeschort, gebruikt u de optie tsm configuration set: `backgrounder.subscription_failure_threshold_for_run_prevention`. Hierdoor wordt de drempelwaarde ingesteld voor het aantal opeenvolgende mislukte abonnementen dat nodig is voordat het abonnement wordt opgeschort. Dit is een serverbrede instelling.

Alleen serverbeheerders kunnen de drempelwaarde voor abonnementsfouten configureren voordat een abonnement wordt opgeschort. Zie [Een server voor abonnementen instellen](https://help.tableau.com/current/server/nl-nl/subscribe.htm#suspended-subscriptions) voor informatie over het instellen van deze drempelwaarde.

Standaard ontvangen beheerders geen e-mail wanneer een abonnement wordt opgeschort. Maar ze kunnen zich per site aanmelden voor e-mails over opschorting via **Mijn accountinstellingen**.

### Opgeschorte abonnementen hervatten

Beheerders en abonnementseigenaren kunnen abonnementen op verschillende manieren hervatten:

- via het tabblad Mijn abonnement in Inhoudsinstellingen
- vanaf het tabblad Abonnementen per werkmap
- via het tabblad Abonnementen onder Taken (alleen serverbeheerders)

Wanneer een abonnement wordt hervat, gaat het aantal mislukte meldingen weer naar nul. De volgende evaluatie van het abonnement vindt plaats op het eerstvolgende geplande evaluatietijdstip.

### Kan abonnementsfrequentie niet instellen op ’Wanneer data worden vernieuwd’

U kunt instellen dat abonnementen worden uitgevoerd wanneer een extract wordt vernieuwd en de werkmap een verbinding met een gepubliceerd extract gebruikt. Bij het maken of wijzigen van een abonnement ziet u mogelijk geen optie Frequentie als de werkmap het volgende gebruikt:

- Meer dan één extract vernieuwen
- Een live dataverbinding

## Abonnementen komen niet aan (’Fout bij het verzenden van e-mail. Kan geen opdracht naar SMTP-host sturen’)

Mogelijk ziet u de bovenstaande foutmelding in Windows Event Viewer als abonnementen niet binnenkomen en uw SMTP-server gebruikmaakt van gecodeerde (TLS) sessies. Om abonnementen te verzenden naar een SMTP-server die is geconfigureerd met TLS, moet u beveiligde SMTP configureren binnen Tableau Server. Zie [SMTP-instellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_smtp.htm#conf). (Als u deze fout ervaart, houd er dan rekening mee dat Tableau Server nog steeds zal aangeven dat abonnementen worden verzonden in [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd_nonextract.htm) beheerdersweergave.)

## Ontbrekende datakwaliteitswaarschuwingen of gevoeligheidslabels

Datakwaliteitswaarschuwingen en gevoeligheidslabels worden opgenomen in e-mails voor abonnementen wanneer:

- Tableau Server of Tableau Cloud is gelicentieerd met Databeheer. Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm) voor meer informatie.
- Tableau Catalog is ingeschakeld. Zie [Tableau Catalog inschakelen](https://help.tableau.com/current/server-linux/nl-nl/dm_catalog_enable.htm) voor meer informatie.
- In de site-instellingen is het selectievakje onder Datalabels voor hoge zichtbaarheid in Weergave en abonnementen op werkmappen aangevinkt. (In eerdere versies staat het selectievakje onder Datakwaliteitswaarschuwingen in Abonnementen.)