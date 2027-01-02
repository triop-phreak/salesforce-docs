---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c9ea70772d48d9020ca3f0aca0ff0d13f17dea4b48ddeb9dd4c6a93741e0a25
title: Filtyper och mappar i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ce4eeac421782d90d7081a5ee95ec968bc8cb7f167fc876dd44cb222c165a0f
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Filtyper och mappar i Tableau

Du kan spara ditt arbete med hjälp av flera olika Tableau-specifika filtyper: arbetsböcker, bokmärken, paketerade datafiler, dataextrakt och dataanslutningsfiler.Var och en av dessa filtyper beskrivs nedan.Relaterad information finns i [Spara ditt arbete](https://help.tableau.com/current/pro/desktop/sv-se/save_savework.htm).

- Arbetsböcker (.twb) – Tableau-arbetsboksfiler har filtillägget .twb.Arbetsböcker innehåller ett eller flera kalkylblad, plus noll eller fler instrumentpaneler och berättelser.
- Bokmärken (.tbm) – Tableau-bokmärkesfiler har filtillägget .tbm.Bokmärken innehåller ett enda kalkylblad och är ett enkelt sätt att snabbt dela ditt arbete.Mer information finns i [Spara ett bokmärke](https://help.tableau.com/current/pro/desktop/sv-se/save_savework.htm#Bookmark).
- Paketerade arbetsböcker (.twbx) – Paketerade arbetsböcker i Tableau har filtillägget .twbx.En paketerad arbetsbok är en enda zip-fil som innehåller en arbetsbok samt eventuella understödjande lokala fildata och bakgrundsbilder.Det här formatet är det bästa sättet att paketera ditt arbete så du kan dela det med andra som inte har tillgång till originaldata.Mer information finns i [Paketerade arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/save_savework_packagedworkbooks.htm).
- Extrahera (.hyper) – Tableau-extraktfiler har filtillägget .hyper.Extraktfiler är en lokal kopia av en delmängd eller en hel datamängd och kan användas för att dela data med andra, när du behöver arbeta offline, och för att förbättra prestandan.Mer information finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).
- Datakälla (.tds) – Tableau-datakällfiler har filtillägget .tds.Datakällfiler är genvägar som gör att du snabbt kan ansluta till originaldata som du ofta använder.Datakällfiler innehåller inte faktiska data, utan bara den information som krävs för att ansluta till faktiska data samt eventuella ändringar som du har gjort utöver faktiska data. Exempel på detta är att ändra standardegenskaper, skapa beräknade fält, lägga till grupper och så vidare.Mer information finns i [Spara datakällor](https://help.tableau.com/current/pro/desktop/sv-se/export_connection.htm).
- Paketerad datakälla (.tdsx) – Paketerade datakällfiler i Tableau har filtillägget .tdsx.En paketerad datakälla är en zip-fil som innehåller datakällfilen (.tds) såsom beskrivs ovan samt alla lokala fildata såsom extraktfiler (.hyper), textfiler, Excel-filer, Access-filer och lokala kubfiler.Använd det här formatet för att skapa en enda fil som du sedan kan dela med andra som kanske inte har tillgång till de ursprungliga data som lagras lokalt på din dator.Mer information finns i [Spara datakällor](https://help.tableau.com/current/pro/desktop/sv-se/export_connection.htm).

Dessa filer kan sparas i de associerade mapparna i katalogen Min Tableau-lagringsplats, som skapas automatiskt i mappen Mina dokument när Tableau installeras.Dina arbetsfiler kan även sparas på andra platser, till exempel på skrivbordet eller i en nätverkskatalog.

## Ändra lagringsplats

Du kan ange en ny plats för Tableau-lagringsplatsen om du inte använder standardplatsen i mappen Dokument.Om du till exempel måste ha dina data på en nätverksserver istället för på din lokala dator, kan du låta Tableau peka på fjärrlagringsplatsen.

1. Välj Arkiv > Lagringsplats.
2. Välj en ny mapp som kommer att fungera som den nya lagringsplatsen i dialogrutan Välj e lagringsplats.
3. Starta om Tableau för att använda den nya lagringsplatsen.

Att ändra lagringsplatsen flyttar inte filerna som finns på den ursprungliga lagringsplatsen.I stället skapar Tableau en ny lagringsplats där du kan lagra dina filer.