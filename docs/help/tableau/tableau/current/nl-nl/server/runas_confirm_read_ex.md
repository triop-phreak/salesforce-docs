---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 419e1868083b2f7d1c4758f8d97c40ba2783b67bb25b89cb272edb2fc8754491
title: Mapmachtigingen verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd85584189ead1f7a2a0df577b31f421921a22fcece924054b6b0d2d2dc6b8a4
description: Understand folder permissions required by the Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Mapmachtigingen verifiëren

Het account waarop de service Tableau Server wordt uitgevoerd, wordt het ‘Uitvoeren als service’-account genoemd. Voor het ‘Uitvoeren als service’-account zijn machtigingen nodig voor specifieke mapbronnen op de Windows-computer.

Dit onderwerp biedt:

- Een overzicht van de machtigingen die vereist zijn voor het ‘Uitvoeren als service’-account.
- Informatie over het installeren van Tableau Server op niet-standaardlocaties.
- Hoe u machtigingen opnieuw kunt toepassen op een bestaand ‘Uitvoeren als service’-account met TSM.

Dit onderwerp heeft betrekking op het station waarop Windows is geïnstalleerd als de _systemstation_. Het systemstation is gelijkwaardig aan de Windows-omgevingsvariabele: `%WINDIR%`. Het station waarop Tableau Server is geïnstalleerd, wordt het _installatiestation_ genoemd.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Bron</th><th>Systeem- of installatiestation</th><th>Bestandspad</th><th>Vereiste machtigingen</th></tr><tr><td>map</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Lezen, Mapinhoud weergeven</td></tr><tr><td>uitvoerbaar</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Lezen en uitvoeren</td></tr><tr><td>Hoofdstation</td><td>installeren</td><td>hoofd, bijv.: <code>Local Disk (C:)</code></td><td>Lezen, Mapinhoud weergeven</td></tr><tr><td>map</td><td>installeren</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Wijzigen</td></tr><tr><td>map</td><td>installeren (op systemstation)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Wijzigen</td></tr><tr><td>map</td><td>installeren (op niet-systemstation)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Wijzigen</td></tr></tbody></table>

Wanneer u het ‘Uitvoeren als service’-account in TSM bijwerkt, configureert een achtergrondproces de mapmachtigingen op de Tableau-computer voor het ‘Uitvoeren als service’-account dat u opgeeft.

In dit geval, waarbij u de installatie uitvoert op het systemstation in de standaardmap (C:\\Program Files\\Tableau), wordt de configuratie van de mapmachtigingen afgehandeld door TSM. Voor dit scenario hoeft u geen mapmachtigingen te verifiëren of te wijzigen. Als u Tableau Server op een ander station installeert, moet u een aantal machtigingen handmatig configureren.

## Installeren op een niet-standaardlocatie

Als u Tableau Server op een andere locatie dan de standaardlocatie op een ander station installeert, moet u de machtigingen voor de installatiemap configureren voor het ‘Uitvoeren als service’-account en de vooraf gedefinieerde lokale accounts: Netwerkservice, Lokale service en Systeem.

In de volgende tabel worden de machtigingen beschreven die worden toegepast als u Tableau Server op een andere locatie dan de standaardlocatie installeert. Al deze machtigingen worden ingesteld in de installatiemap en worden overgenomen door de submappen en bestanden in de installatiemap. Deze machtigingen worden geconfigureerd door het Tableau Setup-programma en worden ook opnieuw geconfigureerd wanneer u Tableau Server bijwerkt naar een nieuwe versie. Het wijzigen van de machtigingen voor deze mappen kan de functionaliteit beïnvloeden.

Zie [Windows-accounts en -machtigingen](https://help.tableau.com/current/server/nl-nl/security_windows_accounts_perms.htm) voor meer informatie over de verschillende accounts die door Tableau Server worden gebruikt.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Stel machtigingen in voor dit account:</th><th>Vereiste machtigingen</th></tr><tr><td>Het gebruikersaccount dat wordt gebruikt om Tableau Server te installeren en te upgraden</td><td>Volledig beheer</td></tr><tr><td>Het gebruikersaccount dat wordt gebruikt om TSM-opdrachten uit te voeren</td><td>Volledig beheer</td></tr><tr><td>Systeemaccount</td><td>Volledig beheer</td></tr><tr><td>'Uitvoeren als service'-account, netwerkservice en lokale service</td><td>Lezen en uitvoeren</td></tr></tbody></table>

## Mapmachtigingen opnieuw toepassen

In sommige organisaties worden Groepsbeleid of andere oplossingen voor systeembeheer gebruikt om machtigingen en accounts op toepassingsservers te standaardiseren. Als uw organisatie een dergelijke oplossing gebruikt, moet u het systeem zodanig configureren dat het de mapmachtigingen ondersteunt die vereist zijn voor het ‘Uitvoeren als service’-account. Als de mapmachtigingen voor het ‘Uitvoeren als service’-account zijn gewijzigd, kunt u TSM gebruiken om de machtigingen opnieuw toe te passen. Zie [Een bestaand ‘Uitvoeren als service’-account van een domein wijzigen naar een ander account](https://help.tableau.com/current/server/nl-nl/runas_acct.htm#Reapplyi).