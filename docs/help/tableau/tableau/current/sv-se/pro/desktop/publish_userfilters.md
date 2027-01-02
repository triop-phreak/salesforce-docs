---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86db9897f48af280454875799c498ae717837766a5d6cc380577be97bb239fe4
title: Begränsa dataåtkomst med användarfilter och säkerhet på radnivå
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/publish_userfilters.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5703f9dde85cd19c9812f5f9f0115b550112f82658441f5ec42b5a798a036261
description: Restrict data access at the row level using user filters and row-level security.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Begränsa åtkomst på dataradsnivå

När du delar arbetsböcker med andra genom att publicera dem på Tableau Server eller Tableau Cloud kan alla användare som har tillgång till arbetsböckerna som standard se alla data som visas i vyerna. Du kan åsidosätta det här beteendet genom att använda en typ av filter som låter dig ange vilka ”rader” med data som kan ses i vyn av alla som är inloggade på servern.

Denna metod för att säkra data på radnivå gäller för datakällor med liveanslutningar och extraktdatakällor vars tabeller lagras som flera tabeller. Mer information om lagring av extraktionsdata med hjälp av flera tabeller finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm#storage).

**Obs!** Information om vilka alternativ du kan använda för att implementera säkerhet på radnivå i Tableau finns i [Översikt över alternativ för säkerhet på radnivå i Tableau](https://help.tableau.com/v2021.4/server/sv-se/rls_options_overview.htm) i Tableau Server-hjälpen.  
  
Ytterligare relaterad information finns i vitboken [Bästa tillvägagångssätt för säkerhet på radnivå med berättigandetabeller](https://www.tableau.com/sv-se/learn/whitepapers/row-level-security-entitlements-tables) .

## Så här fungerar användarbaserad filtrering

Tänk dig att du har skapat en kvartalsvis försäljningsrapport för en uppsättning produkter under loppet av flera år, spridda över olika geografiska områden.

När du publicerar den här rapporten vill du tillåta att varje regionschef endast ser data som är relevanta för hans eller hennes region. I stället för att skapa en separat vy för varje chef kan du använda ett _användarfilter_ som begränsar åtkomsten till data baserat på användaregenskaper, till exempel roll.

Begränsning av åtkomst till data på detta sätt kallas _säkerhet på radnivå_ (Row Level Security – RLS). Tableau erbjuder följande metoder för säkerhet på radnivå:

- [Skapa ett användarfilter och mappa användare till värden manuellt](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#create-user-filter).
    
    Denna metod är praktisk men kräver mycket underhåll och säkerheten kan vara preliminär. Detta måste göras per arbetsbok och du måste uppdatera filtret och publicera datakällan på nytt när användarbasen ändras.
- [Skapa ett dynamiskt filter med hjälp av ett säkerhetsfält i datan](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters_create.htm#dynamic).
    
    Med den här metoden skapar du ett beräknat fält som automatiserar processen för att mappa användare till datavärden. Den här metoden kräver att underliggande data inkluderar säkerhetsinformationen som du vill använda för filtrering.
    
    Det vanligaste sättet att göra detta är att använda en referenstabell (”uppslag”, ”berättiganden” eller ”säkerhet”) som innehåller denna information. Om du till exempel vill filtrera en vy så att endast arbetsledare kan se den, måste dess underliggande data konfigureras så att de inkluderar användarnamn och anger varje användares roll.
    
    Eftersom filtrering definieras på datanivå och automatiseras av det beräknade fältet är denna metod säkrare än att mappa användare till datavärden manuellt.

### Lägga till användarfilter i datakällor

De två metoderna i föregående avsnitt beskriver sätt att lägga till filter till data som är inbäddade i arbetsböcker. Om flera arbetsböcker ansluter till samma data kan du, istället för att bearbeta filter på varje arbetsbok, filtrera datakällan och sedan ansluta arbetsböckerna till datakällan efter att du har publicerat den.

Arbetsböcker som ansluter till den filtrerade datakällan exponerar endast de data som användaren som är inloggad på servern har behörighet att komma åt. Dessutom visar alla anslutna arbetsböcker datauppdateringar när de inträffar.

### Extrakt kontra liveanslutningar med användarfilter

När en av metoderna som beskrivs ovan används går säkerhet på radnivå med extrakt vanligtvis snabbare att skapa och har bättre prestanda än säkerhet på radnivå med datakällor som använder liveanslutningar.

Säkerhetskrav på radnivå med extraktdatakällor

Som tidigare nämnts är det första kravet för att använda säkerhet på radnivå med extrakt att data i extraktet ska lagras med hjälp av flera fysiska tabeller. Du kan konfigurera extraktet så att dess data lagras med hjälp av flera fysiska tabeller genom att följa stegen i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm#storage).

Utöver ovanstående krav finns det några ytterligare några saker att tänka på om du planerar att använda säkerhet på radnivå med ditt extrakt. Eftersom extraktionsdata som lagras med hjälp av flera tabeller inte stöder extraktfilter och några annan funktioner som bidrar till att minska mängden data i extraktet kan du överväga att använda något av följande förslag:

- Anslut till data med anpassad SQL
- Anslut till en databasvy som redan har lämplig filtreringsnivå

Mer information om dessa förslag finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm#normalized_altfilter).

**Rekommenderad praxis för säkerhet på radnivå med extraktdatakällor**

För att utföra säkerhet på radnivå med extrakt på ett effektivt sätt rekommenderar Tableau att begränsa antalet tabeller (eller databasvyer eller anpassade SQL-frågor) i extrakten till två. Med andra ord rekommenderar Tableau att tabellerna i extraktet ska bestå av följande typer av tabeller:

- En datatabell – detta är den tabell som innehåller alla data som du vill visa.
- En referenstabell – detta är ”uppslags-”eller ”berättigande”-tabellen som innehåller användarinformationen och de säkerhetsgrupper som användarna tillhör.

Genom att begränsa tabellerna i extraktet till dessa två säkerställer du att den enda koppling som Tableau behöver utföra är mellan dessa två tabeller. Därmed undviks dubblering av data eller en ”kopplingsexplosion”.

## Se även

- [Datasäkerhet](https://help.tableau.com/current/server/sv-se/security_data.htm) i hjälpen för Tableau Server
- [Översikt över alternativ för säkerhet på radnivå](https://help.tableau.com/current/server/sv-se/rls_options_overview.htm) i Tableau i hjälpen för Tableau Server

## Andra artiklar i det här avsnittet