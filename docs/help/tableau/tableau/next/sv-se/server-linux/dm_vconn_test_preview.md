---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41c1f646737fa119b5c90a7c27287d7ed3e300704484ae0c5c839538f08823fa
title: Testa säkerhet på radnivå med Förhandsgranska som användare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b956489c211725660177152a02cfd687e1fb75fac42ac247c199ab52776a7807
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Testa säkerhet på radnivå med Förhandsgranska som användare

Använd Förhandsgranska som användare för att testa din datapolicy. Du kan se data som användaren ser dem och se till att säkerhet på radnivå fungerar som förväntat. Det hjälper när datapolicyn förhindrar dig från att se raderna i tabellen (om till exempel bara säljare kan se rader och du inte är en säljare).

Så här förhandsgranskar du data när datapolicyn är tillämpad:

1. Välj en tabell.
2. I avsnittet Tabellinformation markerar du kryssrutan Med policy tillämpad.
3. Klicka på Förhandsgranska som användare, välj en grupp (valfritt) och en användare.
4. Verifiera att policyn visar rätt data för den användaren i tabellinformationen.
5. Upprepa stegen för andra användare efter behov.

> [!TIP]
> 
> **Tips:** I tabellinformationen klickar du på ![En fönsterikon som visar värdeintervallet i en kolumn för en datapolicy.](/tableau/next/sv-se/server-linux/sv-se/Img/ipa_Panes_show_16px_medium.png) för att visa värdeintervallet för en kolumn, inklusive vilka värden som visas och vilka som filtreras ut av datapolicyn. Välj en eller två kolumner som är goda indikatorer på att policyn filtrerar data korrekt.

## Vem kan göra detta?

För att testa en virtuell anslutning måste du

- ha inloggningsuppgifter till den databas som den virtuella anslutningen ansluter till, samt
- vara server- eller platsadministratör eller Creator.

## Nästa steg

Efter att du testat din datapolicy, när du är redo att dela den virtuella anslutningen med andra, kan du läsa [Publicera en virtuell anslutning och ange behörigheter](https://help.tableau.com/v0.0/server-linux/sv-se/dm_vconn_publish_save.htm).