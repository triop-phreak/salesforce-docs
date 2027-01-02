---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a8a9ce5a6d3108cada77f7126b5a688cb80c4edcd34e548547645c56e23f249
title: Index- och sökserver
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4014c82114cb20ab7ad8328f90cba77279bdfa813c3c0148207fa530f39ce7c3
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Hoppa till huvudinnehåll](#main-content)

# Index- och sökserver

Index- och sökservern för Tableau Server, som bygger på OpenSearch, hanterar snabb sökning, filtrering, hämtning och visning av innehållsmetadata på er Tableau Server\-plats. Från och med Tableau Server version 2023.3 ersätts Sök och bläddra fullt ut av Index- och sökserver.

## Serverkonfiguration

Index- och sökservern installeras automatiskt på den initiala noden.

### Konfiguration med flera noder

Om du vill konfigurera index- och sökservern för hög tillgänglighet konfigurerar du processen på flera noder. Du bör konfigurera ett udda antal instanser av index- och sökservern. På Tableau Server-kluster med tre eller fler noder bör du konfigurera index- och sökservern på minst tre olika noder.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status på   Index and Search Server visas på statussidan och är tillgänglig via TSM-kommandoradsgränssnittet. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av  Index and Search Server finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

**Vad händer när index- och sökservern inte fungerar?**

Om index- och sökservern misslyckas kan användarna fortfarande logga in på Tableau Server, men de olika innehållstyperna (till exempel arbetsböcker, projekt, datakällor och vyer) visas inte på startsidan, i sökfältet eller på sidan Utforska. Befintliga arbetsböcker och vyer bör fortfarande vara tillgängliga och fullt fungerande om de öppnas från en bokmärkt URL. Innehållet saknas faktiskt inte. I stället returneras innehållet inte i sökresultatet. Det visas igen när index- och sökservern har startats om. En index- och sökserver som inte fungerar startas om automatiskt förutsatt att datorn för övrigt är felfri.

Om fler än en index- och sökserver har konfigurerats och körs på flera noder när felet inträffar kommer även begäranden som skickas till den icke-fungerande index- och sökservern att råka ut för fel, men efterföljande begäranden dirigeras till fungerande instanser av index- och sökservern. Varje instans av index- och sökservern indexerar över alla noder i klustret, vilket innebär att så länge en index- och sökserverinstans körs fortsätter resultaten att returneras över alla noder.

## Prestandajustering

Stackstorleken för index- och sökservern kan konfigureras genom att använda kommandot `tsm set configuration` med alternativet `indexandsearchserver.vmopts`. Mer information finns i [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#indexandsearchserver).

## Indexera om

Under återställningen initieras en komplett omindexering av innehållet och de externa resurser som hanteras av Tableau Server. Vid tillägg av nya index används CPU-resurserna, vilket kan påverka säkerhetskopiering och återställning.