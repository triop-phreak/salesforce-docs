---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53bb720fb155f976f09bd355789c17db1eb94d6ae8d3271a6a3744f4ab75794a
title: Hyper HBI-tjänsten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3595b37012258a4db0a5165ce1b451e6a94c1ca39e006d7eba5bbce5a057023
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Hoppa till huvudinnehåll](#main-content)

# Hyper HBI-tjänsten

Hyper HBI-tjänsten har stöd för WAII-frågor på naturligt språk.Den kör en dedikerad Hyper-process som kör AI-genererad SQL som produceras av WAII-tjänsten och anropar HBI (VizQL Data Service) via användardefinierade funktioner i Arrow Flight.Den är skild från den vanliga Hyper-processen som hanterar extraktfrågor.

Hyper HBI-tjänsten är tillgänglig om du har en Server+-licens och WAII-funktionen är aktiverad.Den är inte tillgänglig när FIPS-läget är aktiverat, eftersom WAII-tjänsten inte är FIPS-kompatibel.

**Viktigt:** Den här tjänsten kräver en specifik konfiguration av PostgreSQL (lagringsplatsen) och kan inte installeras eller aktiveras om detta saknas.Mer information finns i [Om Tableau Server och tillägget pgvector i PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Hyper HBI Service visas på statussidan och på TSM-kommandoraden med kommandot <code>tsm status -v</code>.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Tableau Statistical Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.Loggfiler har prefixet hyperhbi_0.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Konsekvens om Hyper HBI-tjänsten slutar fungera

Om Hyper HBI-tjänsten inte fungerar startar TSM-tjänsthanteraren om den automatiskt efter 300 sekunder.Medan Hyper HBI ligger nere kan WAII-frågor inte köras.Vanliga Hyper-frågor och extraktfrågor påverkas inte, eftersom de använder en separat process.

## Topologi och konfiguration

- Som standard installeras Hyper HBI på den initiala noden.
- Hyper HBI är begränsad till en enda instans i en Tableau Server\-installation och kan för närvarande inte konfigureras för hög tillgänglighet.
- Vi rekommenderar att du kör WAII-tjänsten och VizQL Data Service på samma nod som Hyper HBI för att matcha standardtopologin med en nod.
- Det finns inga topologibegränsningar som hindrar en tjänst från att dela en nod med Hyper HBI.
- Hyper HBI kopplas en-till-en med WAII-tjänsten, och TSM tillåter högst en instans.När WAII-funktionen är aktiverad (standard) och servern har en Server+-licens kräver TSM en instans.Licensen lägger automatiskt till den i topologin.När en instans av Hyper HBI läggs till måste du använda konfigurationsändringen, vilket startar om servern och startar Hyper HBI-tjänsten.Efter licensieringen kan du flytta Hyper HBI till en annan nod, men du kan inte ta bort den helt från serverinstallationen.

## Hög tillgänglighet

Som standard är Hyper HBI en enskild instans, som körs på den initiala noden.Hyper HBI är begränsad till en enda instans och kan för närvarande inte konfigureras för hög tillgänglighet.

I kluster med flera noder bör du flytta Hyper HBI, WAII-tjänsten och HBI från den initiala noden till en dedikerad nod för att isolera AI-belastningen.

Endast en Hyper HBI-process körs, så om den slutar fungera stoppas körningen av WAII-frågor tills den startas om.Begäranden omdirigeras inte till en annan instans.Andra serverfunktioner påverkas inte.

## Rekommendationer för prestanda och skala

Hyper HBI kan vara processor- och minnesintensiv.Vi rekommenderar att du övervakar Tableau Server och justerar driftsättningen efter behov genom att isolera Hyper HBI på en separat nod eller lägga till serverresurser.

Eftersom du är begränsad till en enda instans av Hyper HBI kan du inte lägga till ytterligare instanser för att skala över flera noder.