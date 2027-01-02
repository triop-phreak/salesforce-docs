---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cd2e2e205f06b4cfb25410af30014b28fbff5a2e85298443eb3e73c62910d01
title: Melding van mislukte vernieuwing inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_refresh_enable_emails.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_refresh_enable_emails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 141694a433d9a3e242fe62f940891f82baef7dedac888220181d3e8ee2299255
description: Enable refresh failure notification emails for content owners.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Eigenaren waarschuwen wanneer extractvernieuwingen mislukken

Een geplande extractvernieuwing kan om verschillende redenen mislukken, bijvoorbeeld omdat de ingesloten referenties of het bestandspad verouderd zijn. Als een geplande vernieuwing die rechtstreeks vanaf Tableau Cloud wordt uitgevoerd, na vijf opeenvolgende pogingen nog steeds mislukt, wordt het schema door Tableau Cloud tijdelijk opgeschort totdat een sitebeheerder of de eigenaar van de databron actie onderneemt om de oorzaak aan te pakken.

Een sitebeheerder kan Tableau Cloud inschakelen om een e-mail te versturen naar de eigenaar van een databron wanneer de geplande extractvernieuwing niet met succes is voltooid. De eigenaar van de databron kan zich vervolgens individueel afmelden in de accountinstellingen.

De e-mail bevat de volgende informatie:

- Naam van extract of werkmap.
- De datum en tijd van de laatste succesvolle vernieuwing. Als de laatste vernieuwingsactie langer dan 14 dagen geleden werd uitgevoerd, toont de e-mail het bericht 'niet in de laatste _N_ dagen'.
- Het aantal opeenvolgende keren dat de vernieuwing is mislukt.
- Een voorgestelde actie om de oorzaak van de fout aan te pakken, zoals het bijwerken van ingesloten referenties of een bestandspad, en een link naar Tableau Cloud om actie te ondernemen.

Wanneer u een e-mail ontvangt over databronnen die door Tableau Bridge zijn vernieuwd, kunnen er enkele verschillen optreden. Zie [Verschillen bij vernieuwingsbewerkingen van Tableau Bridge](#sync)verderop in dit onderwerp voor meer informatie.

## E-mails voor mislukte vernieuwingen inschakelen

Als sitebeheerder kunt u e-mails voor mislukte vernieuwingspogingen voor uw site in- of uitschakelen via de onderstaande procedure.

1. Meld u als sitebeheerder aan bij Tableau Cloud en klik op Instellingen.
2. Ga naar Meldingen beheren en schakel de gewenste selectievakjes in of uit om meldingen voor al uw sitegebruikers toe te staan of juist uit te schakelen.

Als u e-mails over mislukte vernieuwingen inschakelt, kunnen individuele gebruikers zich in de instellingen van hun account afmelden voor het ontvangen van e-mails over mislukte vernieuwingen.

## E-mails over mislukte vernieuwingen voor inhoud die eigendom is van iemand anders

**Opmerking:** Deze optie is niet beschikbaar voor gepubliceerde databronnen die zijn gemaakt of vernieuwd via Bridge.

Standaard ontvangen alleen inhoudseigenaren meldingen als er een probleem is met het vernieuwen van een extract. Andere gebruikers kunnen er echter ook voor kiezen om meldingen te ontvangen wanneer een extractvernieuwing mislukt.

Als een andere gebruiker e-mailmeldingen voor een mislukte extractvernieuwing wil inschakelen, opent deze het contextmenu (**...**), selecteert in het extract-dashboard Melding: extractfout, en selecteert vervolgens **Ja** om meldingen te ontvangen of **Nee** om meldingen te stoppen.

![Menu met melding over een mislukte extractie](/tableau/current/nl-nl/online/nl-nl/Img/extract_failure_notify_menu.png "contextmenu")

**Opmerking**: Als de huidige gebruiker eigenaar is van het extract, is de mogelijkheid om foutmeldingen in of uit te schakelen niet beschikbaar via het contextmenu.

## Verschillen bij vernieuwingsbewerkingen van Tableau Bridge

Voor databronnen die via Tableau Bridge worden vernieuwd, zullen de meldingen variëren. Zie [Meldingen voor Tableau Bridge beheren](https://help.tableau.com/current/online/nl-nl/to_bridge_alerts.htm) voor meer informatie.