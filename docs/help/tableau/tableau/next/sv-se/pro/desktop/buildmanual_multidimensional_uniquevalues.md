---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69bf031e1be972819227aa10e033fc5d5b413a9be2b93c603794fb1a1f200939
title: Definiera unika värden
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84157796f5482d27313a34785877e378d3b2180db3902f5ed95ca989a4d6061a
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Definiera unika värden

**Obs!** Följande gäller bara vissa flerdimensionella (cube) datakällor.

Ibland när du skapar vyer i Tableau har ett fält flera medlemmar med samma namn. Till exempel kanske du har en vy i vilken den genomsnittliga vinsten per månad under flera år visas. Månaden februari visas flera gånger (en gång per år).

![Ett linjediagram där månaden februari visas flera gånger – en gång per år.](/tableau/next/sv-se/pro/desktop/sv-se/Img/wwd_uniquevalues1.png)

Även om namnet februari upprepas kan varje instans av februari anses vara antingen liknande eller unik. Om de anses vara liknande visas de i samma kolumn, om du väljer att flytta fältet År till Färg. Om de däremot anses vara unika behandlas de som två olika värden.

![Två linjediagram där det ena har överlappande linjer och icke-unika månadsvärden och det andra har separata linjer och unika månadsvärden.](/tableau/next/sv-se/pro/desktop/sv-se/Img/unique_values3.png)

Det är oftast okej att identifiera upprepade namn i datum- och tidsfält (som i föregående exempel) som liknande, men om det finns upprepade namn i fältet Kundnamn vill du inte att kunderna identifieras som samma person.

Du anger hur du vill att Tableau ska fastställa huruvida upprepade värden är unika genom att högerklicka (kontroll-klicka på Mac) på dimensionen i rutan Data och välja ett av följande alternativ på snabbmenyn Unika värden:

- Efter nyckel: Varje medlem anses vara unik baserat på den nyckel som tilldelades av systemadministratören nät databasen upprättades. Medlemmar med samma namn men olika nycklar behandlas som unika värden.
- Efter namn: Varje medlem anses vara unik baserat på medlemsnamnet. Medlemmar med samma namn (oavsett nycklar) behandlas som om de vore samma person.

Som standard fastställs unika datum- och tidsvärden efter namn och alla andra värden efter nyckel.