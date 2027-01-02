---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e6ddfad9d43eac980c71a2d5a4ff27a22203f06cdfa524101e354ae2705c720
title: Om Tableau Server-dataordboken (arbetsgruppens databas)
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0549c8aabee7acd64e817f8a84463682edd960abc3352b6c7ea145fd2ab335d8
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableau Server-dataordboken

Tableau Server-dataordboken innehåller information om tabellerna och vyerna i ”arbetsgruppen” med PostgreSQL-databasen på Tableau Server-lagringsplatsen.Den här databasen tillhandahåller beständig lagring för Tableau Server och är i första hand avsedd att stödja den applikationen.Dataordboken är inte en fullständig beskrivning av alla tabeller och fält i databasen. Den tillhandahålls till kunder som vill fråga databasen för information om användning på Tableau Server.Strukturen och innehållet kan ändras utan förvarning då databasen och dess innehåll är avsedda att stödja Tableau Server.Detta innebär att alla anpassade vyer som du skapar från direkta frågor till databasen kan sluta fungera.

> [!IMPORTANT]
> 
> **Viktigt**: Dataordboken tillhandahålls **i befintligt skick**.Om du behöver hjälp med att skapa rapporter utifrån ordboken, till exempel med att skriva frågor till databasen eller uppdatera trasiga arbetsböcker, kan du besöka Tableaus communityforum och be om hjälp.

[Öppna dataordlistan](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "Dataordbok").