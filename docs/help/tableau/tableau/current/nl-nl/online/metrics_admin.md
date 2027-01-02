---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7aee68fa6049f0725a72df3274bf94aa6c62f6255b2ce6767032b500dd923eb
title: Instellen voor statistieken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/metrics_admin.md
canonical_url: https://help.tableau.com/current/online/nl-nl/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7d013dced43a64f4fbdf0ccf06bbe6c4c3fb6a74d5110bc8d93ccce0a84079e
description: Set up your site for the retired legacy metrics feature.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellen voor statistieken

**Buitengebruikstelling verouderde functie Statistieken**

De verouderde functie Statistieken van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten. Met Tableau Pulse hebben we een verbeterde ervaring ontwikkeld waarmee u statistieken kunt bijhouden en vragen kunt stellen over uw data. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie over de nieuwe ervaring en [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor de buiten gebruik gestelde functie.

Statistieken zijn een type Tableau-inhoud waarmee de waarde van een geaggregeerde meetwaarde, zoals de som van de verkopen, wordt bijgehouden. Omdat statistieken regelmatig worden vernieuwd en de actuele waarde in een overzichtelijk formaat wordt weergegeven, zijn ze handig voor het bewaken van data. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie over hoe gebruikers met statistieken werken.

## Ervoor zorgen dat gebruikers statistieken kunnen maken

Wanneer statistieken voor een site zijn ingeschakeld, kunnen alle gebruikers met de siterol Creator of Explorer (kan publiceren) statistieken maken als ze de juiste machtigingen hebben.

Statistieken worden gemaakt op basis van bestaande weergaven op een Tableau-site. Om te zorgen dat gebruikers statistieken voor een weergave kunnen maken, controleert u het volgende:

- Gebruikers hebben de machtiging Metrische gegevens maken/vernieuwen voor de werkmap waartoe de weergave behoort. Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm) voor meer informatie.
- Het wachtwoord voor de databron is, indien vereist, ingesloten. Zie [Verbindingen bewerken op Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_connections_modify.htm) voor meer informatie.

## Statistieken voor een site uitschakelen

Statistieken zijn op alle sites standaard ingeschakeld. U kunt statistieken per site uitschakelen.

1. Klik op de site waarvoor u statistieken wilt uitschakelen in het navigatiepaneel op Instellingen.
2. Schakel onder Inhoudstype statistieken de selectie uit van Statistieken inschakelen.
3. Klik op Opslaan.

Wanneer u het inhoudstype Statistieken uitschakelt, worden de statistieken niet meer op de site weergegeven. De data voor bestaande statistieken blijven behouden, maar deze statistieken worden niet meer vernieuwd. Als u statistieken opnieuw inschakelt, worden deze statistieken opnieuw weergegeven en worden ze opnieuw vernieuwd.

U kunt statistieken voor een specifieke werkmap ook uitschakelen door de machtiging Metrische gegevens maken/vernieuwen af te wijzen. Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm) voor meer informatie.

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

Zie [Mislukte vernieuwingen herstellen](https://help.tableau.com/current/online/nl-nl/metrics_create.htm#fix-failing-refreshes) voor meer informatie over waarom het vernieuwen van statistieken mislukt en wat gebruikers kunnen doen om dit te verhelpen.

Moedig gebruikers aan om een statistiek te overschrijven als de verbonden weergave zodanig is gewijzigd dat de vernieuwing mislukt, maar de weergave nog steeds beschikbaar is. Gebruikers kunnen een statistiek overschrijven door een statistiek met dezelfde naam te maken in hetzelfde project als de bestaande statistiek.

### Onderbroken vernieuwingen hervatten

Als de oorzaak van de fout is opgelost, bijvoorbeeld door het juiste wachtwoord voor de databron in te voeren, kunt u de vernieuwing van de statistische data hervatten.

1. Zoek de betreffende statistiek. Statistieken met onderbroken vernieuwingen geven de tekst Vernieuwen opgeschort weer, in plaats van het tijdstip van de laatste vernieuwing, in raster- en lijstweergave.
2. Klik in het waarschuwingsbericht op Vernieuwen hervatten.

Tableau probeert de vernieuwing uit te voeren. Als deze poging slaagt, ontvangt u een bevestiging en wordt de vernieuwing volgens schema hervat. Als de poging niet slaagt, blijft het vernieuwen opgeschort. U of de eigenaar van de statistiek kunt de statistiek verwijderen of overschrijven, of deze bewaren om te verwijzen naar historische data.

## Statistische activiteit monitoren met administratieve weergaven

Gebruik de beheerdersweergaven voor Tableau Cloud om statistische activiteiten te bewaken.

Om activiteit voor statistische vernieuwing te controleren:

1. Klik in het navigatiepaneel op Sitestatus.
2. Selecteer het dashboard Achtergrondtaken voor niet-extracten.
3. Filter op de taken Statistieken zoeken om bij te werken of Alle statistieken in een weergave bijwerken. Zie [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd_nonextract.htm) voor meer informatie.

Als u meer statistische gebeurtenissen wilt controleren, kunt u een aangepaste weergave maken met Beheerdersinzichten. Maak verbinding met de Beheerdersinzichten-databron **TS-gebeurtenissen** en gebruik de dimensie **Naam van gebeurtenis** om de volgende gebeurtenissen te bekijken: Statistiek maken, Statistiek verwijderen, Statistiek verplaatsen van, Statistiek verplaatsen naar en Statistiek bijwerken. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie.