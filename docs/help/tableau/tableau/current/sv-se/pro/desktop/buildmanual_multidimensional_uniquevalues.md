---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df426c6cc2ca55687431fb54016dc97aa97e8ac7314f76a46085f22b591a9ee5
title: Definiera unika värden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f82e06e2776ca9a4fc85778bf8d59adb78df00be5763902af1c830af2de1ef6
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Definiera unika värden

**Obs!** Följande gäller bara vissa flerdimensionella (cube) datakällor.

Ibland när du skapar vyer i Tableau har ett fält flera medlemmar med samma namn. Till exempel kanske du har en vy i vilken den genomsnittliga vinsten per månad under flera år visas. Månaden februari visas flera gånger (en gång per år).

![Ett linjediagram där månaden februari visas flera gånger – en gång per år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/wwd_uniquevalues1.png)

Även om namnet februari upprepas kan varje instans av februari anses vara antingen liknande eller unik. Om de anses vara liknande visas de i samma kolumn, om du väljer att flytta fältet År till Färg. Om de däremot anses vara unika behandlas de som två olika värden.

![Två linjediagram där det ena har överlappande linjer och icke-unika månadsvärden och det andra har separata linjer och unika månadsvärden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/unique_values3.png)

Det är oftast okej att identifiera upprepade namn i datum- och tidsfält (som i föregående exempel) som liknande, men om det finns upprepade namn i fältet Kundnamn vill du inte att kunderna identifieras som samma person.

Du anger hur du vill att Tableau ska fastställa huruvida upprepade värden är unika genom att högerklicka (kontroll-klicka på Mac) på dimensionen i rutan Data och välja ett av följande alternativ på snabbmenyn Unika värden:

- Efter nyckel: Varje medlem anses vara unik baserat på den nyckel som tilldelades av systemadministratören nät databasen upprättades. Medlemmar med samma namn men olika nycklar behandlas som unika värden.
- Efter namn: Varje medlem anses vara unik baserat på medlemsnamnet. Medlemmar med samma namn (oavsett nycklar) behandlas som om de vore samma person.

Som standard fastställs unika datum- och tidsvärden efter namn och alla andra värden efter nyckel.