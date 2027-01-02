---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 901acc830a20e6fafad3645ee2fa3699803c8465e1e3952af3f97f148e6c7dd7
title: Installera Tableau Server på ett kluster med två noder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a015e59db6ac0e3dbba3f1d63b4e3ee98e5f46832d2bbf09a72241d001d7d68f
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server på ett kluster med två noder

När Tableau Server installeras på ett kluster med två noder kan serverprocesser installeras på en eller båda noderna. Ett kluster med två noder kan förbättra prestandan hos Tableau Server då arbetet sprids över flera datorer.

Observera följande om kluster med två noder:

- Ett kluster med två noder erbjuder inte reservomkoppling eller stöd för hög tillgänglighet.
- Du kan inte installera mer än en instans av lagringsplatsen på ett kluster med två noder. Lagringsplatsen måste dessutom finnas på den initiala noden.

Om du behöver säkra reservomkoppling eller hög tillgänglighet eller vill ha en sekundär instans av lagringsplatsen måste du installera Tableau Server på ett kluster med minst tre datorer. I ett kluster som innehåller minst tre noder kan du konfigurera två instanser av lagringsplatsen vilket skapar möjligheten till reservomkoppling i ditt kluster.