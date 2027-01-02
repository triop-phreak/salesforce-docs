---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f9567b23ee99764a1c19765c2611ee4cc17f495a6cb163ec720422c6c0f4fb4
title: Instellen voor statistieken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/metrics_admin.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04c1f904a9ea4a5c774824860d8779ee1408545b248df3deda7c76785508eb43
description: Set up your site for the retired legacy metrics feature.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellen voor statistieken

**Buitengebruikstelling verouderde functie Statistieken**

De verouderde functie Statistieken van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten. Met Tableau Pulse hebben we een verbeterde ervaring ontwikkeld waarmee u statistieken kunt bijhouden en vragen kunt stellen over uw data. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie over de nieuwe ervaring en [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor de buiten gebruik gestelde functie.

Statistieken zijn een type Tableau-inhoud waarmee de waarde van een geaggregeerde meetwaarde, zoals de som van de verkopen, wordt bijgehouden. Omdat statistieken regelmatig worden vernieuwd en de actuele waarde in een overzichtelijk formaat wordt weergegeven, zijn ze handig voor het bewaken van data. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/server-linux/nl-nl/metrics_create.htm) voor meer informatie over hoe gebruikers met statistieken werken.

Als beheerder van Tableau Server kunt u bepalen hoe vaak de statistieken worden vernieuwd en hoe mislukte vernieuwingen worden afgehandeld. U kunt er ook voor zorgen dat gebruikers statistieken kunnen maken of uitschakelen voor specifieke sites of voor de gehele server.

## Ervoor zorgen dat gebruikers statistieken kunnen maken

Wanneer statistieken voor een site zijn ingeschakeld, kunnen alle gebruikers met de siterol Creator of Explorer (kan publiceren) statistieken maken als ze de juiste machtigingen hebben.

Statistieken worden gemaakt op basis van bestaande weergaven op een Tableau-site. Om te zorgen dat gebruikers statistieken voor een weergave kunnen maken, controleert u het volgende:

- Gebruikers hebben de machtiging Metrische gegevens maken/vernieuwen voor de werkmap waartoe de weergave behoort. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.
- Het wachtwoord voor de databron is, indien vereist, ingesloten. Zie [Verbindingen bewerken op Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/connections_modify.htm) voor meer informatie.

## Statistieken voor een site uitschakelen

Statistieken zijn op alle sites standaard ingeschakeld. U kunt statistieken per site uitschakelen.

1. Klik op de site waarvoor u statistieken wilt uitschakelen in het navigatiepaneel op Instellingen.
2. Schakel onder Inhoudstype statistieken de selectie uit van Statistieken inschakelen.
3. Klik op Opslaan.

Wanneer u het inhoudstype Statistieken uitschakelt, worden de statistieken niet meer op de site weergegeven. De data voor bestaande statistieken blijven behouden, maar deze statistieken worden niet meer vernieuwd. Als u statistieken opnieuw inschakelt, worden deze statistieken opnieuw weergegeven en worden ze opnieuw vernieuwd.

U kunt statistieken voor een specifieke werkmap ook uitschakelen door de machtiging Metrische gegevens maken/vernieuwen af te wijzen. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.

## Statistieken voor een server uitschakelen

U kunt statistieken niet alleen voor specifieke sites uitschakelen, maar ook statistieken voor de hele server. Als u deze optie op serverniveau uitschakelt, worden de statistieken niet vernieuwd en worden ze niet op sites weergegeven. Ook worden de metrische processen niet uitgevoerd en zijn de site-instellingen voor statistieken niet beschikbaar. Bestaande metrische data blijven behouden. Als u metrische data opnieuw inschakelt, worden deze metrische data hersteld.

Statistieken zijn standaard ingeschakeld. Om statistieken uit te schakelen, gebruikt u de [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#metrics-enable)\-optie `metricsservices.enabled`.

## Configureren hoe vaak statistieken worden vernieuwd

Wanneer een statistiek wordt vernieuwd, wordt er via de weergave waarin deze is gemaakt (ook wel de verbonden weergave genoemd) gecontroleerd op nieuwe data. U kunt de tijd tussen vernieuwingen vergroten als u merkt dat dit gevolgen heeft voor de prestaties van uw server. U kunt de tijd ook verkorten als uw gebruikers meer actuele data nodig hebben.

Statistieken die afhankelijk zijn van live data, worden standaard elke 60 minuten vernieuwd. Om het vernieuwingsinterval voor livedata aan te passen, gebruikt u de [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#metrics-interval)\-optie `metricsservices.checkIntervalInMinutes`. Dit is een serverbrede instelling.

Statistieken die afhankelijk zijn van op extracten gebaseerde datavernieuwing worden vernieuwd wanneer de extracten worden vernieuwd. Om te bepalen hoe vaak deze statistieken worden vernieuwd, wijzigt u de frequentie van extractvernieuwing. Zie [Extractvernieuwingsschema's](https://help.tableau.com/current/server-linux/nl-nl/publish.htm) voor meer informatie.

## Foutmeldingen configureren voor statistische vernieuwingen

Als een statistiek geen verbinding kan maken met de data die vernieuwd moeten worden, mislukt de vernieuwing. Wanneer het vernieuwen van een statistiek 10 keer achter elkaar mislukt, ontvangt de eigenaar van de statistiek een e-mailmelding.

Om het aantal opeenvolgende fouten aan te passen voordat een e-mail ter waarschuwing wordt verzonden, gebruikt u de [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#metrics-warn)\-optie `metricsservices.failureCountToWarnUser`. Dit is een serverbrede instelling.

## Configureren wanneer statistische vernieuwingen worden opgeschort

Als een statistische vernieuwing 175 keer achter elkaar mislukt, wordt de vernieuwing opgeschort. Zodra een statistische vernieuwing wordt onderbroken, zal de server niet langer proberen te controleren op nieuwe data, totdat de vernieuwing handmatig wordt hervat.

Om het aantal opeenvolgende fouten aan te passen voordat een vernieuwing wordt opgeschort, gebruikt u de [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#metrics-suspend)\-optie `metricsservices.maxFailedRefreshAttempts`. Dit is een serverbrede instelling.

## Statistieken beheren

Hoewel statistieken worden gemaakt op basis van een weergave, zijn ze niet aan de weergave gekoppeld, zoals meldingen of abonnementen. Dit betekent dat u statistieken op dezelfde manier kunt beheren als werkmappen: door namen van statistieken te wijzigen, ze te verplaatsen, te taggen, te verwijderen of door er machtigingen voor in te stellen.

Zoek naar te beheren statistieken door te navigeren door de projecthiërarchie of via de volgende paden.

- Om alle statistieken op een site te bekijken: ga naar het gedeelte Verkennen en selecteer Alle statistieken.
- Om statistieken te bekijken die zijn gemaakt vanuit alle weergaven in een werkmap: ga naar de werkmap en selecteer vervolgens het tabblad Verbonden metrische gegevens.
- Om statistieken te bekijken die vanuit één weergave zijn gemaakt: open de weergave en selecteer Bekijken > Statistieken in de werkbalk.

## Mislukte en opgeschorte statistische vernieuwingen behandelen

Het vernieuwen van statistische data kan om een van de volgende redenen mislukken.

- De verbonden weergave is verwijderd of gewijzigd.
- Machtigingen zijn gewijzigd voor de verbonden weergave.
- Het wachtwoord voor de databron is niet meer ingesloten of niet meer geldig.
- De eigenaar van de statistiek beschikt niet over de vereiste siterol om de statistiek te vernieuwen. De siterol Creator of Explorer (kan publiceren) is vereist.
- Er was een tijdelijk verbindingsprobleem. Dit probleem zal zichzelf oplossen.

**Opmerking:** als het vernieuwen van de statistische data wordt opgeschort omdat de eigenaar niet over de vereiste siterol beschikt om de data te vernieuwen, kunt u het vernieuwen niet hervatten, tenzij u de eigenaar wijzigt.

Zie [Mislukte vernieuwingen herstellen](https://help.tableau.com/current/server-linux/nl-nl/metrics_create.htm#fix-failing-refreshes) voor meer informatie over waarom het vernieuwen van statistieken mislukt en wat gebruikers kunnen doen om dit te verhelpen.

Moedig gebruikers aan om een statistiek te overschrijven als de verbonden weergave zodanig is gewijzigd dat de vernieuwing mislukt, maar de weergave nog steeds beschikbaar is. Gebruikers kunnen een statistiek overschrijven door een statistiek met dezelfde naam te maken in hetzelfde project als de bestaande statistiek.

### Onderbroken vernieuwingen hervatten

Als de oorzaak van de fout is opgelost, bijvoorbeeld door het juiste wachtwoord voor de databron in te voeren, kunt u de vernieuwing van de statistische data hervatten.

1. Zoek de betreffende statistiek. Statistieken met onderbroken vernieuwingen geven de tekst Vernieuwen opgeschort weer, in plaats van het tijdstip van de laatste vernieuwing, in raster- en lijstweergave.
2. Klik in het waarschuwingsbericht op Vernieuwen hervatten.

Tableau probeert de vernieuwing uit te voeren. Als deze poging slaagt, ontvangt u een bevestiging en wordt de vernieuwing volgens schema hervat. Als de poging niet slaagt, blijft het vernieuwen opgeschort. U of de eigenaar van de statistiek kunt de statistiek verwijderen of overschrijven, of deze bewaren om te verwijzen naar historische data.

## Statistische activiteit monitoren met administratieve weergaven

Gebruik de beheerdersweergaven voor Tableau Server om de vernieuwing van statistische data te controleren en te zien welke gebruikers statistische data maken en bekijken.

1. Ga naar de site die u wilt monitoren, of controleer de serverbrede activiteit door het selecteren van Alle sites in de sitekiezer.
2. Klik in het navigatiepaneel op Sitestatus of Serverstatus.
3. Selecteer het dashboard dat u wilt controleren.
    - Om de activiteit voor statistische vernieuwing te controleren, opent u het dashboard [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd_nonextract.htm).
        
        Filter op de taken Statistieken zoeken om bij te werken of Alle statistieken in een weergave bijwerken.
    - Om te zien welke gebruikers statistieken maken, opent u het dashboard [Acties door alle gebruikers](https://help.tableau.com/current/server-linux/nl-nl/adminview_users_all.htm) of [Acties door specifieke gebruiker](https://help.tableau.com/current/server-linux/nl-nl/adminview_user.htm).
        
        Filter op de actie Statistiek maken.
    - Om recente activiteiten met betrekking tot statistieken te bekijken, opent u het dashboard [Acties door recente gebruikers](https://help.tableau.com/current/server-linux/nl-nl/adminview_users_recent.htm).
        
        Kijk naar de lijst met acties onder Welke acties zijn onlangs uitgevoerd?