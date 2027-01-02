---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88f4f71217321793a21adab1963650fdfa0aa1b6fa47da0b6c0c6b605f1a88cc
title: Bygga datavyer för tillgänglighet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f92c1706f16b825fffa064d09c8e83be1bf145932671fdfcd93879187b73ad1f
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Bygga datavyer för tillgänglighet

Du kan använda Tableau för att skapa instrumentpaneler som följer riktlinjerna i WCAG 2.2 AA (Web Content Accessibility Guidelines). Detta är praktiskt om du vill att instrumentpanelerna ska vara tillgängliga för så många som möjligt eller om ditt arbete omfattas av [kraven i US Section 508](https://www.section508.gov/) eller andra lagar och förordningar som rör tillgänglighet. Detta inkluderar att skapa vyer som är tillgängliga för användare som använder skärmläsare, punktskriftstangentbord, navigering enbart med tangentbord och så vidare.

## Vykontroller som stöder tillgänglighet

Du kan använda Tableau Desktop för att skapa en tillgänglig vy som innehåller element som överensstämmer med Web Content Accessibility Guidelines (WCAG 2.2 AA) och sedan publicera och bädda in vyn på en webbplats, som på liknande sätt är anpassad till WCAG 2.2 AA.

Exemplet nedan visar en vy med ett punktdiagram som innehåller olika element som du kan använda för att förbättra tillgängligheten. Mer information finns i [Bästa praxis vid utformning av tillgängliga vyer](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_best_practice.htm) och [Utveckla vyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm).

![Punktdiagram med bildtexter för tillgängliga element numrerade 1–8](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_callout1.png)  
Titel (1), filter med enstaka och flera värden (2), kategoriska förklaringar (3), bildtexter (4), flikar (5), alternativa texter för visualiseringar (6), palett för färgblinda (7), fönstret Visa data (8).  

**Obs!** Färgpaletten kan hjälpa dig att välja färger som användare med synnedsättning kan känna igen. När du tilldelar olika dimensionsvärden färger, så se till att de ger tillräckligt med kontrast och inte ligger för nära varandra i spektrumet mellan ljust och mörkt.

## Ytterligare stöd för tillgängliga vyer

Utöver de kontroller som visas i illustrationen, så stöder Tableau även följande funktioner som hjälper dig att skapa tillgängliga vyer:

- Tangentbordsnavigering
- Programkontext för hjälpmedelsteknik (med hjälp av ARIA-roller)
- En text som motsvarar diagram och visualiseringar
- Överensstämmelse med kontraststandarder
- Autentisering vid inloggning till Tableau Server för inbäddade vyer
- Alternativ text för visualiseringar (Tableau Cloud version 23.2 och senare)

**Obs!** Om du använder en datakälla som kräver autentisering kan inloggningsuppgifterna bäddas in för datakällan när du publicerar, för att förhindra att autentiseringssidan visas och göra den mer tillgänglig. Mer information om hur du kan bädda in inloggningsuppgifter för datakällan finns i [Ange autentiseringsuppgifter för åtkomst till publicerade data](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm), ”Ställ in autentiseringstyp”, avsnittet Inbäddat lösenord.

## Ytterligare resurser

Följande externa resurser kan vara till hjälp när du ska designa vyer för tillgänglighet.

- [Web Content Accessibility Guidelines](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Color Contrast Tips and Tools](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Color Contrast Analyzer](https://www.paciellogroup.com/resources/contrastanalyser/)

**Ansvarsfriskrivning:** Vi gör vårt bästa för att länkarna till externa webbplatser ska vara korrekta, aktuella och relevanta. Tableau kan dock inte garantera att webbplatser som hanteras av andra leverantörer är uppdaterade och korrekta. Kontakta den externa platsen om du har frågor om innehållet där.

Information, riktlinjer och exempel på hur du kan skapa tillgängliga vyer finns i följande ämnen i det här avsnittet.

## Andra artiklar i det här avsnittet