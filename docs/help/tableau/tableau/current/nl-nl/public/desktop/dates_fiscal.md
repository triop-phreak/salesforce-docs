---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 769c985a1ee8538d12da5bf729b81cae96910b5c4167ece62f7ed0320027fdb5
title: Datums belastingjaar
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89c29aec326898ee2de557e8badd2b7f6c589151187d1a432240136aff9d22f1
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datums belastingjaar

In sommige situaties moet een datumveld worden uitgedrukt in termen van het boekjaar van een organisatie. Kalenderjaren lopen van 1 januari tot en met 31 december, maar het boekjaar van een organisatie kan in een andere maand beginnen. Het boekjaar van een bedrijf kan bijvoorbeeld lopen van 1 juni tot en met 31 mei. In dergelijke gevallen is het passend om sommige datumwaarden in een weergave weer te geven met behulp van fiscale equivalenten (boekjaar, fiscaal kwartaal en fiscaal weeknummer) in plaats van hun kalenderequivalenten.

Volg deze stappen om de maand van de start van het boekjaar voor een databron in te stellen:

1. Klik met de rechtermuisknop (control-klik op Mac) op de databron in het venster Data om het dialoogvenster Datumeigenschappen te openen.
2. Stel het veld Start van boekjaar in op de juiste maand.

Voor elke datumdimensie stelt u de startmaand van het boekjaar afzonderlijk in. In het venster Data klikt u met de rechtermuisknop op een datumdimensie (Ctrl-klik op Mac) en selecteert u Standaardeigenschappen > Start van boekjaar.

Of een bepaald niveau van een datumdimensie wordt beïnvloed door het gebruik van de fiscale kalender hangt af van het specifieke geval.

<table class="table--plain"><thead><tr><th>Datumniveau</th><th>Wanneer omgezet naar fiscaal</th></tr></thead><tbody><tr><td>Jaar</td><td>Geeft het boekjaar weer. Als <span class="uicontrol">Start van boekjaar</span> bijvoorbeeld is ingesteld op april, wordt het jaar voor de datum 1 juni 2004 weergegeven als boekjaar 2005.</td></tr><tr><td>Kwartaal</td><td><p>Het Kwartaal weerspiegelt het fiscale kwartaal. Als <span class="uicontrol">Start van boekjaar</span> bijvoorbeeld is ingesteld op april, wordt het kwartaal voor de datum 1 juni 2004 weergegeven als Q1.</p></td></tr><tr><td>Maand</td><td>Geen gedragsverandering. De kalendermaand is gelijk aan de fiscale maand.</td></tr><tr><td>Dag</td><td>Geen gedragsverandering. De kalenderdag is gelijk aan de fiscale dag.</td></tr><tr><td>Uur</td><td>Geen gedragsverandering. Het kalenderuur is gelijk aan het fiscale uur.</td></tr><tr><td>Minuut</td><td>Geen gedragsverandering. De kalenderminuut is gelijk aan de fiscale minuut.</td></tr><tr><td>Seconde</td><td>Geen gedragsverandering. De kalenderseconde is gelijk aan de fiscale seconde.</td></tr><tr><td>Weeknummer</td><td><p>Het weeknummer geeft het fiscale weeknummer weer. Als <span class="uicontrol">Start van boekjaar</span> bijvoorbeeld is ingesteld op april, wordt het weeknummer voor de datum 1 april 2004 weergegeven als 1.</p></td></tr><tr><td>Weekdag</td><td>Geen gedragsverandering. De kalenderweekdag is dezelfde als de fiscale weekdag.</td></tr><tr><td>MM/YYYY</td><td>Geen gedragsverandering. Deze datumopmaak geeft altijd kalenderdata weer, zelfs als er een boekjaar is toegewezen.</td></tr><tr><td>M/D/Y</td><td>Deze datumopmaak geeft altijd Kalenderdata weer, zelfs als er een boekjaar is toegewezen.</td></tr></tbody></table>

De enige datumniveaus die expliciet aangeven dat de fiscale kalender in gebruik is, zijn het niveau Jaar en Kwartaal. Concreet worden boekjaren en kwartalen weergegeven met het FY-voorvoegsel. Dit geldt echter niet voor fiscale maanden of weeknummers, die niet worden weergegeven met speciale fiscale markeringen.

Boekjaaraanduidingen voor een bepaalde datumdimensie worden toegepast op alle instanties van het veld in de Tableau-werkmap. Fiscale datums kunnen alleen worden toegepast op dimensies in een relationele databron.

De opmaak van het boekjaar wordt toegepast op alle datumopmaak die een jaar of een jaar en een kwartaal bevatten. In het bijzonder als u een aangepaste datumopmaak toepast en alleen de tijdelijke aanduidingen "y" en "q" gebruikt, zal elk jaar worden voorafgegaan door `FY` .

## Datumniveaus

Wanneer een datumdimensie een fiscale kalender gebruikt, geven alleen de volgende gedeelten van datums en afkappingen in de weergave de fiscale kalender weer:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Gedeelte van datums of afkapping</b></td><td><b>Bij gebruik van een fiscale kalender</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Jaargedeelte van de datum</td><td>Als <span class="uicontrol">Start van boekjaar</span> is ingesteld op april, dan wordt het jaar voor de datum 1 juni 2004 weergegeven als FY 2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Kwartaalgedeelte van de datum</td><td>Als <span class="uicontrol">Start van boekjaar</span> is ingesteld op april, zou het kwartaal voor de datum 1 juni 2004 Q1 zijn.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Weeknummergedeelte van de datum</td><td>Als <span class="uicontrol">Start van boekjaar</span> is ingesteld op april, zou het weeknummer voor de datum 1 april 2004 1 zijn.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Afkapping jaardatum</td><td>Als <span class="uicontrol">Start van boekjaar</span> is ingesteld op mei, zou de datum 1 juni 2004 1 mei 2004 worden.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Afkapping van de kwartaaldatum</td><td>Als <span class="uicontrol">Start van boekjaar</span> is ingesteld op juli, wordt de datum 1 juni 2004 1 april 2004.</td></tr></tbody></table>