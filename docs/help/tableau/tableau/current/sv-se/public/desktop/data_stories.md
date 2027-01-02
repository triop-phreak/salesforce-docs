---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30aa3c846f604da26f69827663d3bd15352cc778d7f5ae6703e20b12d3922b32
title: Skapa en Tableau-databerättelse (endast på engelska)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96052ad7c1e35c8b1af7c8c3246a387327b29cf3a394ecd9d42c368d796a7301
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en Tableau-databerättelse (endast på engelska)

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Om du någonsin har skrivit en sammanfattning av din Tableau-instrumentpanel, vet du att det kan vara tidskrävande. Det tar tid att välja vilka insikter som ska delas, och du måste skriva om dina sammanfattningar varje gång data uppdateras. Tableau-databerättelser genererar automatiskt narrativa insikter i instrumentpanelen, vilket sparar tid och visar relevanta insikter. När du utforskar visualiseringar i instrumentpanelen justeras berättelserna som skrivs av Databerättelser, så att du kan gå ned på djupet i data och identifiera viktiga insikter snabbare.

Du kan från den plats du arbetar på i Tableau snabbt lägga till objektet Databerättelse till instrumentpanelen. Och du kan anpassa termerna och mätvärdena som används i berättelsen, så att Databerättelser talar det språk som ditt företag använder.

Idag kan en Tableau-databerättelse skrivas och visualiseras där Tableau används. När du har skapat din berättelse kan du även se databerättelsen i Tableau Mobile. Databerättelser ingår dock inte om du exporterar instrumentpanelen, till exempel till en PDF-fil.

## Förstå hur Databerättelser hanterar data

För att skriva databerättelser använder Tableau en tjänst som är värdbaserad i Tableau Cloud- eller Tableau Server-miljön. När du [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm), eller visualiserar en databerättelse på en instrumentpanel, skickar Tableau tillhörande arbetsbladsdata till miljön där du är inloggad (dvs. Tableau Cloud-platsen eller Tableau Server-instansen). Säkerhetsstandarderna som beskrivs i [Säkerhet i molnet](https://help.tableau.com/current/online/sv-se/to_security.htm) och [Säkerhet i Tableau Server](https://help.tableau.com/current/server/sv-se/security.htm) används. Databerättelser kan skrivas och visualiseras där Tableau används.

## Läs mer om hur databerättelser skrivs

Tableaus databerättelser drivs av regel- och mallbaserad generering av naturligt språk. Databerättelser utför automatiserade analyser för att fastställa relevanta och korrekta fakta om underliggande data – från grundläggande beräkningar till mer avancerad statistik. För att skriva en berättelse använder Databerättelser ett bibliotek med fördefinierade språkmallar för att syntetisera dessa fakta till insikter på ett naturligt språk. Databerättelser bearbetar dessa mallar under körning, med hjälp av de mest aktuella sammanfattningsdata från Tableau-arbetsbladet som funktionen är ansluten till. Du kan använda [funktionen för anpassat språk](https://help.tableau.com/current/pro/desktop/sv-se/data_stories_customize.htm) till att skapa dina egna språkmallar, lägga till funktioner och definiera affärsregler, vilket hjälper dig att bygga en mer relevant och sammanhangsenlig databerättelse.

**Obs!** Databerättelser använder inte generativ AI, stora språkmodeller (LLM) eller maskininlärning för att skriva insikter och berättelser.

## Hantera databerättelser för din plats

Tableau-administratörer kan välja om Tableau-databerättelser är tillgängliga för deras plats. Databerättelser är aktiverade som standard.

1. Logga in på Tableau-platsen.
2. Välj **Inställningar** i den vänstra rutan.
3. Gå till fliken **Allmänt** och rulla till avsnittet **Tillgänglighet av databerättelser**.
4. Välj om du vill **aktivera** eller **inaktivera** databerättelser.

**Obs!** Om databerättelser är avstängda återställs databerättelser som redan fanns i instrumentpaneler om du aktiverar funktionen igen.

## Andra artiklar i det här avsnittet