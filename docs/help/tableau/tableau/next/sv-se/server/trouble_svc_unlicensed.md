---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f9f8f51a4d9bddebc8795433af5f9122e9dce6400f290fcb0839b2f3a7ba7b9
title: Hantera en olicensierad serverprocess
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0a439d0da40e0e199b17ec986f63cedc5f434f92e559277f6479ebdf68423dd
description: Handle an unlicensed server process on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera en olicensierad serverprocess

Det finns flera statusindikatorer på statussidan i Tableau Server som hjälper till att förstå statusen för Tableau Server-processer. En orangefärgad statusruta, ”Olicensierad”, indikerar att en av serverprocesserna inte kan hämta Tableau Server-licensinformation.

På bilden nedan är en av VizQL-processerna olicensierad:

![En tabell som visar den aktuella statusen för Tableau Server-processer.](/tableau/next/sv-se/server/sv-se/Img/server_status_orange.png)

Det kan finnas flera olika anledningar till att en process inte kan komma åt licensinformationen. Det kan till exempel uppstå nätverksproblem som hindrar en process, som körs på en extra nod, från att kommunicera med licenstjänsten på den initiala noden. Alternativt kan den olicensierade processen ta emot fler begäran än den kan acceptera vid ett visst tillfälle, och kan därför inte hantera licensbegäran. Inverkan på användare beror på vilken process som inte kan bekräfta sin licens men även om det finns andra instanser av processen på en av servernoderna. Gällande den olicensierade VizQL-processen ovan kan vissa användare ha tillgång till vyer men inte andra.

[Stoppa](https://help.tableau.com/v0.0/server/sv-se/cli_stop_tsm.htm#stop) och [starta](https://help.tableau.com/v0.0/server/sv-se/cli_start_tsm.htm#start) sedan om Tableau Server för att lösa problemet.