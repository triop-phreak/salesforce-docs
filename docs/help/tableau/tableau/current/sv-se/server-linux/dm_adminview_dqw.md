---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5282e59fd74f1ee26ca3afdc811907ee30f3344637f8aba87ac956527c6be080
title: Historik om datakvalitetsvarning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84f8c2d251cc24d82f8bf285fec7397077249cfc78636f882b1403eb7c6fc03c
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Historik om datakvalitetsvarning

Om Tableau Catalog är aktiverat i miljön kan du som platsadministratör se hur datakvalitetsvarningar används på platsen med hjälp av administratörsvyn Datakvalitetsvarningshistorik.

Mer information om Tableau Catalog, som är en del av Data Management, finns i ”Om Tableau Catalog” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

Välj instrumentpanelen Datakvalitetsvarningshistorik på sida Platsstatus:

![Administratörsvy för datakvalitetsvarningshistorik](/tableau/current/sv-se/server-linux/sv-se/Img/dm_dqw_admin_view0.png)

På instrumentpanelen visas antalet aktiva datakvalitetsvarningar över en specifik tidsperiod. Här visas även hur många varningar som ändrats (skapats, uppdaterats och tagits bort) under samma tidsperiod.

## Visa varningsinformation

Under linjediagrammen visas information om datakvalitetsvarningar, inklusive:

- **Datum och tid** – när varningen skapades eller senast ändrades.
- **Innehållstyp** – den typ av resurs som varningen är inställd för, till exempel en databas, tabell eller datakälla.
- **Innehållsnamn** – namnet på resursen som varningen är inställd för.
- **Ändrad av** – namnet på personen som skapade varningen eller senast ändrade den.
- **Status** – om varningen är aktiverad eller inte.
- **Typ** – varningstyperna inkluderar Inaktuella data, Varning, Inaktuell, Känsliga uppgifter och Underhåll utförs.
- **Synlighet** – varningen går att konfigurera med normal (standard) eller hög synlighet.
- **Meddelande** – meddelandet som varningsförfattaren skrivit som visas för användare när de tar del av varningsinformationen.

## Filtrera varningshistorik

Klicka på markeringen i vyn för granskning av datakvalitetsvarningshistoriken för att filtrera den information som visas under vyn.

![Instrumentpanelen Historik om datakvalitetsvarning, som visar antalet aktiva och modifierade datakvalitetsvarningar över tid.](/tableau/current/sv-se/server-linux/sv-se/Img/dm_dqw_admin_view.png)

Siffran på dagsaxeln motsvarar datumet inom tidsintervallet. Om dagens datum t.ex. är 18 november och du filtrerar de sju senaste dagarna visas 12–18 i dagsaxeln.

Klicka på filterikonen längs upp till höger för att få åtkomst till flera filter och filtrera efter tidsintervall och innehållstyp.

### Filtrera efter tidsintervall

Tidsintervallet går att konfigurera från år till minuter.

![En filtermeny där du kan välja ett tidsintervall.](/tableau/current/sv-se/server-linux/sv-se/Img/dm_dqw_admin_view_filter_time.png)

### Filtrera efter innehållstyp

Det går att visa alla datakvalitetsvarningar för platsen eller filtrera dem efter specifika typer av resurser som datakällor eller tabeller.

![En filtermeny med alternativ för tidsintervall och innehållstyp.](/tableau/current/sv-se/server-linux/sv-se/Img/dm_dqw_admin_view_filter_type.png)

## Få åtkomst till datakvalitetsvarningshistorik

När du använder administratörsvyn Datakvalitetsvarningshistorik får du även åtkomst till data i datakvalitetsvarningshistoriken för ”arbetsgruppen” på PostgreSQL-databasen på Tableau Server-lagringsplatsen. Innan du kan komma åt dessa data måste du [aktivera åtkomst till Tableau Server-lagringsplatsen](https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

I [Om Tableaus dataordlista](https://help.tableau.com/current/server/sv-se/data_dictionary.htm) finns en länk för att öppna den senaste dataordlistan. Här kan du söka efter tabeller med kvalitetsvarningshistorik:

- historiska\_händelser
- historiska\_händelsetyper
- kval\_indikator\_hist\_data
- indikatorer\_datakvalitet

## Vem kan göra detta?

Du måste ha rollen som server- eller platsadministratör för att kunna ställa in en datakvalitetsvarning.