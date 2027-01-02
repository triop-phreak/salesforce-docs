---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d01d2d3faa4be2ad4e4b909672e7923605127592648b26b81d8737173561321b
title: Översikt över säkerhetsalternativ på radnivå i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 100b9971547eb15af32a3c42e142abe94e07e44b911a79b89ac5182b2cfabcdd
description: Overview and comparison of row-level security options in Tableau.
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt över säkerhetsalternativ på radnivå i Tableau

Ibland vill man filtrera data baserat på den användare som begär det. Till exempel:

- Du vill att regionala säljare ska se försäljningssiffror endast för sin region.
- Du vill att försäljningschefer ska se statistik endast för säljare som rapporterar till dem.
- Du vill att eleverna ska se visualiseringar baserade endast på deras egna testresultat.

En metod för att filtrera data på detta sätt kallas radnivåsäkerhet (RLS). Det finns flera metoder för att uppnå radnivåsäkerhet både inom och utanför Tableau, var och en med sina egna fördelar och nackdelar.

## Skapa ett användarfilter och mappa användare till värden manuellt

Det enklaste sättet att uppnå radnivåsäkerhet i Tableau är genom ett användarfilter där du manuellt mappar användare till värden. Du kan till exempel manuellt mappa en användare som heter ”Alice” till värdet ”Öst” så att hon bara ser rader i datakällan där kolumnen ”Region” är ”Öst”.

Denna metod är bekväm men kräver mycket underhåll, och man måste hålla koll på säkerheten. Detta måste göras per arbetsbok och du måste uppdatera filtret och publicera datakällan på nytt när användarbasen ändras. När du publicerar en resurs med den här typen av användarfilter måste du ange behörigheter så att användarna inte kan spara eller ladda ner den och ta bort filtret, vilket ger dem åtkomst till alla data.

För mer information, se [Skapa ett användarfilter och mappa användare till värden manuellt](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#create-user-filter) i hjälp för Tableau Desktop och webbredigering.

## Skapa ett dynamiskt användarfilter med hjälp av ett datasäkerhetsfält

Med den här metoden skapar du ett beräknat fält som automatiserar processen för att mappa användare till datavärden. Den här metoden kräver att underliggande data inkluderar säkerhetsinformationen som du vill använda för filtrering. Om du till exempel använder ett beräknat fält, kan funktionen ANVÄNDARNAMN() och kolumnen ”Manager” i datakällan avgöra om den användare som begär vyn är en chef och justera data i vyn i enlighet med detta.

Eftersom filtrering definieras på datanivå och automatiseras av det beräknade fältet ger denna metod mindre antal fel än när man mappar användare till datavärden manuellt. När du publicerar en resurs med den här typen av användarfilter måste du ange behörigheter så att användarna inte kan spara eller ladda ner den och ta bort filtret, vilket ger dem åtkomst till alla data.

För mer information, se [Skapa ett dynamiskt med hjälp av ett datasäkerhetsfält](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#dynamic) i hjälp för Tableau Desktop och webbredigering.

## Använd en datapolicy

Från och med Tableau 2021.4: när Data Management är aktiverat i Tableau Server eller Tableau Cloud kan användare med en Creator-licens implementera radnivåsäkerhet genom datapolicyer på virtuella anslutningar. Eftersom virtuella anslutningar är centraliserade och återanvändbara kan man hantera radnivåsäkerhet för varje anslutning på ett ställe, säkert och tryggt, över allt innehåll som använder den anslutningen.

Till skillnad från ovanstående lösningar för radnivåsäkerhet i Tableau innebär denna metod inte samma risk för att exponera information om en konstruktör misslyckas med att säkra behörigheter för arbetsboken eller datakällan på rätt sätt, eftersom policyn tillämpas på servern för varje fråga.

Policyer för radnivåsäkerhet genom virtuella anslutningsdata utvecklades för att åtgärda brister i andra lösningar för radnivåsäkerhet. Vi rekommenderar denna lösning i de flesta situationer där det finns som alternativ.

Mer information om säkerhet på radnivå med hjälp av datapolicyer på virtuella anslutningar finns i [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_overview.htm).

## Använd befintlig RLS i databasen

Många datakällor har inbyggda mekanismer för RLS. Om din organisation redan har ansträngt sig för att bygga radnivåsäkerhet i en datakälla kan du dra nytta av din befintliga RLS.

Det är inte nödvändigtvis enklare eller bättre att implementera en inbyggd RLS-modell jämfört med att bygga den med Tableau i åtanke. Dessa tekniker utnyttjas i allmänhet när en organisation redan har investerat i dessa tekniker och de vill dra nytta av den investeringen, eller när de behöver tillämpa samma säkerhetspolicyer på andra databasklienter utöver Tableau.

Den största fördelen med att använda inbyggd RLS är att administratörer kan implementera och styra sina datasäkerhetsprinciper på ett och samma ställe: sina databaser.

Mer information finns i [Säkerhet på radnivå i databasen](https://help.tableau.com/current/server-linux/sv-se/rls_datasource.htm).

## Jämförelse av säkerhetsalternativ på radnivå

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">RLS-alternativ</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användbar när</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fördelar</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nackdelar</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Manuellt användarfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Du bevisar konceptet eller testar funktionaliteten på användarfiltrering</li><li>Du skapar en statisk arbetsbok att använda med en oföränderlig grupp av användare</li><li>Du förstår att felaktigt inställda behörigheter innebär en datasäkerhetsrisk</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Enkelt i liten skala</li><li>Lättförståelig kartläggning</li><li>Bra för testning</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Högt underhåll</li><li>Filter måste uppdateras och publiceras igen när användarbasen ändras</li><li>Behörigheter måste skyddas för att förhindra att användare ser ofiltrerade data</li><li>Måste replikeras i varje arbetsbok</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamiskt användarfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Du har ingen <span class="mc-variable Variables.DM_sku variable">Data Management</span>-licens</li><li>Data innehåller information som du kan använda för att filtrera dem</li><li>Du förstår att felaktigt inställda behörigheter innebär en datasäkerhetsrisk</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativt enkelt att ställa in</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Behörigheter måste skyddas för att förhindra att användare ser ofiltrerade data</li><li>Måste replikeras i varje arbetsbok eller datakälla</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Datapolicy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Du har en<span class="mc-variable Variables.DM_sku variable">Data Management</span>-licens</li><li>Data innehåller information som du kan använda för att filtrera dem</li><li>Lätthet i datasäkerheten är ett stort problem</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Centraliserad</li><li>Säker</li><li>Lågt underhåll</li><li>Ansvaret för säkerhet och analys kan separeras</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li><span class="mc-variable Variables.DM_sku variable">Data Management</span>-licens krävs</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS i databasen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Din databas har en befintlig RLS-säkerhet inbyggd i databasen</li><li>Du använder inte extrakt</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Kan redan vara inbyggd i din organisations databas</li><li>Policyer kan tillämpas på andra databasklienter än Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Måste använda live-frågor</li><li>Kan ha begränsningar eller krav. IT-teamet kan identifiera dem</li></ul></td></tr></tbody></table>

## Vilket säkerhetsalternativ på radnivå ska jag använda?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Har din organisation en föredragen RLS-lösning i databasen som fungerar för detta projekt?</td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Se <a href="https://help.tableau.com/current/server-linux/sv-se/rls_datasource.htm" class="xref">Säkerhet på radnivå i databasen</a></td></tr><tr><td><p style="text-align: center;">↓ Nej ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Har du en<span class="mc-variable Variables.DM_sku variable">Data Management</span>-licens?</p></td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">See <a href="https://help.tableau.com/current/server-linux/sv-se/dm_vconn_overview.htm" class="xref">Om virtuella anslutningar och datapolicyer</a></td></tr><tr><td><p style="text-align: center;">↓ Nej ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">Är detta ett koncepttest, ett grundläggande test av användarfilter, eller en statisk arbetsbok med oföränderliga användare?</td><td style="text-align: center;">→ Ja →</td><td style="background-color: #f5f5f5;">Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#create-user-filter" target="_blank">Använd ett manuellt användarfilter</a></td></tr><tr><td><p style="text-align: center;">↓ Nej ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#dynamic" target="_blank">Använd ett dynamiskt användarfilter</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>