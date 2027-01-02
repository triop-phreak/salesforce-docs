---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a2b25cafce804b82d51a418ebe05dfb28af8b19166e778b7303fe722639c377
title: Molnadministratörens roll och uppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9e92cbe5094345d375ee4ae7395302f5c50d38f6e2e2eea8464447b3d127b9b
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[Hoppa till huvudinnehåll](#main-content)

# Molnadministratörens roll och uppgifter

I det här ämnet beskriver vi en molnadministratörs roll, hur den skiljer sig från rollen som platsadministratör och definierar det huvudsakliga ansvaret för Tableau Cloud Manager (TCM).

## Så här definierar vi molnadministratörens roll

Molnadministratören ansvarar för att övervaka Tableau Cloud-platserna i din organisation. Till skillnad från platsadministratören, som hanterar specifika platsinställningar och innehållsbehörigheter, arbetar molnadministratören på klientnivå och har ett bredare ansvar, som användarhantering för flera olika platser, licensövervakning och platsskapande. Mer information om klient- och platsadministration i Tableau Cloud finns i [Förstå klient- och platsadministration i Tableau Cloud](https://help.tableau.com/current/online/sv-se/cloud_manager_intro.htm#tenant-site-info).

### Licensiering och åtkomst

Rollen som molnadministratör är unik jämfört med traditionella platsroller. Molnadministratörer har bara åtkomst till Tableau Cloud Manager och eftersom de inte har åtkomst till platser använder de inte en Tableau Cloud-licens. Om platsåtkomst krävs kan molnadministratörer tilldela sig själva en platsroll via TCM och på så sätt få åtkomst till vilken plats som helst inom klienten.

## En molnadministratörs huvudsakliga ansvar

Här följer en molnadministratörs primära ansvarsområden i Tableau Cloud Manager:

- **Hantera användare på flera olika platser:** Molnadministratörer ansvarar för användare på alla platser inom Tableau Cloud, som att lägga till eller ta bort användare och justera platsroller på klientnivå.
- **Bulkuppladdning av användare på flera olika platser:** Molnadministratörer kan importera ett stort antal användare och konfigurera platsåtkomst med hjälp av CSV-filer. Bulkuppladdning är fördelaktigt för att hantera användaråtkomst på flera olika platser i storskaliga driftsättningar.
- **Spåra övergripande licenser:** Molnadministratörer övervakar och hanterar aktivt Tableau Cloud-licenser genom att ställa in platsrollgränser, vilket gör det möjligt för platsadministratörer att lägga till användare upp till ett visst antal.
- **Skapa platser:** Molnadministratörer är ansvariga för att skapa och radera platser inom Tableau Cloud. De konfigurerar det initiala ramverket för platser genom att tilldela namn, region och initial platsadministratör. När en plats har konfigurerats överförs administratörsansvaret till platsadministratörer som hanterar driften på platsnivå.

### Uppgifter utanför molnadministratörens åtkomst

Molnadministratörer fokuserar på hantering på klientnivå och sköter inte den dagliga hanteringen av specifika platser. Molnadministratören måste därför tilldelas rollen som platsadministratör för att få åtkomst till en plats och utföra uppgifter, som att ställa in specifika platsbehörigheter, hantera innehåll och anpassa platser i detalj. Mer information om hur du ändrar en användares platsmedlemskap finns i [Hantera användarnas platsmedlemskap](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm#manage-site-membership).

I det här ämnet gick vi igenom skillnaderna mellan rollerna molnadministratör och platsadministratör. Samma person kan ha båda rollerna i din organisation. I praktiken kan du dela upp de här ansvarsområdena på det sätt som fungerar bäst i just din miljö.