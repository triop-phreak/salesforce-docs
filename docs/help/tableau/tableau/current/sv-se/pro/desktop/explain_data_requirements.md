---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f987847af705570ccb6df8e60f5ac2235c542fb8442f7c09a744379200cf941
title: Krav och överväganden vid användning av Förklara data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc4b41d16bcde0d75f84cf4b06c564a9c5f0927dcaedde21d20d98e857a33fb2
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Krav och överväganden vid användning av Förklara data

Förklara data är alltid tillgängligt för redigerare i Tableau Desktop.

För Tableau Cloud och Tableau Server: När Förklara data är aktiverat för en plats kan Creators och Explorers med lämpliga behörigheter köra Förklara data när de redigerar en arbetsbok. Alla användare med lämpliga behörigheter kan köra Förklara data i visningsläge i publicerade arbetsböcker. Mer information finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/pro/desktop/sv-se/explain_data_control_access.htm).

## Vad gör en visualisering till en bra kandidat för Förklara data

Förklara Data fungerar bäst vid visualiseringar som kräver djupare utforskning och analys, snarare än infografik-stil, beskrivande visualiseringar som kommunicerar sammanfattade data.

- Radnivådata är nödvändiga för Förklara data för att skapa modeller av dina data och generera förklaringar. Visualiseringar med underliggande radnivådata, där relationer kan finnas i icke visualiserade fält, är bra kandidater för att köra Förklara data.
- Visualiseringar baserade på föraggregerade data utan tillgång till radnivådata är inte idealiska för den statistiska analys som utförs av Förklara data.

## Vilka data fungerar bäst för Förklara data

När du använder Förklara data i ett arbetsblad, kom ihåg att Förklara data fungerar tillsammans med:

- **Endast enstaka markeringar** – Förklara Data analyserar enstaka markeringar. Analys med flera markeringar stöds inte.
- **Aggregerade data –** Vyn måste innehålla ett eller flera mätvärden som aggregeras med SUMMA, AVG, COUNT eller COUNTD. Minst en dimension måste också finnas med i vyn.
- **Endast en enda datakälla** – Data måste hämtas från en enda primär datakälla. Förklara data fungerar inte med kombinerade eller flerdimensionella datakällor.

När du förbereder en datakälla för en arbetsbok ska du tänka på följande om du planerar att använda Förklara data under analysen.

- Använd en datakälla med underliggande data som är tillräckligt omfattande. En idealisk datamängd har minst 10–20 kolumner utöver en (eller flera) aggregerade mätvärden som ska förklaras.
- Ge kolumnerna (fälten) namn som är lätta att förstå.
- Eliminera överflödiga kolumner och dataförberedelseartefakter. Mer information finns i [Ändra fält som används för statistisk analys](https://help.tableau.com/current/pro/desktop/sv-se/explain_data_lm_status.htm#IncludeExcludeFields).
- Kassera inte osynliga kolumner i datakällan. Förklara Data beaktar fält i underliggande data vid analys av en markering.
- Låga kardinalitetsdimensioner fungerar bättre. Förklaringen av en kategorisk dimension är lättare att tolka om dess kardinalitet inte är för hög (< 20 kategorier). Dimensioner med fler än 500 unika värden analyseras inte.
- Aggregera inte data i förväg som en allmän regel. Men om datakällan är massiv, överväg att föraggregera data till en LOD (detaljnivå).
- Använd extrakt över livedatakällor. Extrakt körs snabbare än livedatakällor. Med livedatakällor kan processen att skapa förklaringar skapa många frågor (ungefär en fråga per kandidatförklaring), vilket kan resultera i att förklaringar tar längre tid att generera.

## Situationer där Förklara data inte är tillgängligt

Ibland är inte Förklara data tillgängligt för en vald markering, beroende på datakällans eller vyns egenskaper. Om Förklara data inte kan analysera den valda markeringen kommer ikonen Förklara data och snabbmenykommandot inte att vara tillgängliga.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>Förklara data kan inte köras i vyer som använder:</td><td><ul><li>Kartkoordinatfilter</li><li>Blandade datakällor</li><li>Datakällor med parametrar</li><li>Datakällor som inte stöder COUNTD eller COUNT(DISTINCT ...) syntax, till exempel Access.</li><li>Filter på aggregera mätvärden</li><li>Analysobjekt (något av de objekt som anges i <a href="https://help.tableau.com/current/pro/desktop/sv-se/environ_workspace_analytics_pane.htm" target="_blank">rutan Analys</a>)<br></li><li>Uppdelade mätvärden<br></li></ul></td></tr><tr><td><p>Förklara data kan inte köras om du väljer:</p></td><td><ul><li>Flera markeringar</li><li>Axel</li><li>Teckenförklaring</li><li>Slutsumma</li><li>Trendlinje eller referenslinje</li><li>En markering i en vy som innehåller ett mycket lågt antal markeringar</li></ul></td></tr><tr><td>Förklara Data kan inte köras när mätvärdet som ska användas för en förklaring:</td><td><ul><li>Inte aggregeras med SUMMA, AVG, COUNT, COUNTD</li><li>Är en tabellberäkning</li><li>Används i mätvärden</li></ul></td></tr><tr><td><p>Förklara data kan inte ge förklaringar för en dimension när den är:</p></td><td><ul><li>Ett beräknat fält</li><li>En parameter</li><li>Används i mätvärdesnamn och mätvärden</li><li>Ett fält med fler än 500 unika värden. Dimensioner med fler än 500 unika värden analyseras inte.</li></ul></td></tr></tbody></table>