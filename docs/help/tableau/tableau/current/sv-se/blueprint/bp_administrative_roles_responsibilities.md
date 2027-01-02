---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9df8db395efc61c4ea44b24d898da5a1f7a0e393be3c005310be10fe697b00b5
title: Övervakningsroller och ansvarsområden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 473e1c5dfd2e462ebbc08a1ffae0cf2e6c6020c8e498b5fdf464ab1e5c392485
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Hoppa till huvudinnehåll](#main-content)

# Övervakningsroller och ansvarsområden

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Under det inledande planeringsstadiet definierades och tilldelades [Roller och ansvarsområden i Tableau-projektteam](https://help.tableau.com/current/blueprint/sv-se/bp_project_team_roles_responsibilities.htm). Samma roller kommer att ha ett särskilt övervakningsansvar för sina respektive teknikområden. Det måste finnas åtminstone en Tableau Server-administratör eller en Tableau Cloud-platsadministratör.

<table class="table--plain"><thead><tr><th><p>Tableaus adminroll</p></th><th><p>Övervakningsansvar</p></th></tr></thead><tbody><tr><td><p>Tableau Server-administratör</p></td><td><p>Tableau Server-administratören övervakar det allmänna servertillståndet inklusive dess användningsmönster, processtatus (uppe/nere/reservomkoppling), jobbstatus (lyckat/misslyckat), hårddiskutrymme och inaktuellt innehåll. <br></p></td></tr><tr><td><p>Tableau Cloud-platsadministratör</p></td><td><p>Tableau Cloud-platsadministratörer övervakar licensprovisionering, användningsmönster, Tableau Bridge-aktivitet, jobbstatus (lyckat/misslyckat), utrymmesanvändning och inaktuellt innehåll.</p></td></tr></tbody></table>

Beroende på organisationens storlek och graden av specialisering för en viss roll kan övervakningsansvaret för externt till Tableau vara centraliserat eller uppdelat på olika team. Du kanske märker att var och en av rollerna som anges nedan gäller för en person i en stor organisation medan flera personer kan ha olika roller i mindre organisationer. Det som är viktigast är att varje roll övervakar sitt respektive område i stället för hur många personer som gör det.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Rollnamn</p></th><th><p>Övervakningsansvar</p></th></tr></thead><tbody><tr><td><p>Systemadministratör</p></td><td><p>Systemadministratören övervakar Tableau Servers infrastruktur och resursutnyttjande (processor, minne, hårddisk) eller Tableau Bridge-poolens tillgänglighet och aktivitet. <br></p></td></tr><tr><td><p>Databasadministratör</p></td><td><p>Databasadministratören övervakar databasens infrastruktur för att se hur resurser utnyttjas och hjälper till med modellering, strukturering och optimering av datakällor som ansluter till Tableau.<br></p></td></tr><tr><td><p>Säkerhets- och efterlevnadsadministratör</p></td><td><p>Säkerhets- och efterlevnadsansvarig övervakar efterlevnad av företagets policyer för säkerhet och datasäkerhet samt externa regelverkskrav som konton/lösenord och PII.</p></td></tr><tr><td><p>Nätverksadministratör</p></td><td><p>Nätverksadministratören övervakar nätverkskommunikation och -anslutningar som SSL-, VPN-, Tableau Bridge- och mobilnätverks åtkomst till Tableau.</p></td></tr><tr><td><p>Klientadministratör</p></td><td><p>Klientadministratören övervakar installation av klientprogramvara som versioner och databasenheter, inklusive <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile och Tableau Bridge.</p></td></tr><tr><td><p>Mobiladministratör</p></td><td><p>Mobiladministratören övervakar installation av Tableau Mobile-appen, dess utnyttjande och versioner.</p></td></tr></tbody></table>

Oavsett driftsättningsstorlek är prestanda ett gemensamt ansvar för administratörer och användare. Det innebär att både övervakning och mätning är lika viktiga för den övergripande framgången.

- För Tableau Server kan en systemadministratör ansvara för maskinvara och operativsystem endast med hjälp av plattformar för företagsövervakning, medan Tableau Server-administratörer övervakar hälsotillståndet för Tableau Server och spårar viktiga programmätvärden. Tableau Server-platsadministratörer eller projektledare övervakar innehållsmätvärden på sina respektive webbplatser eller projekt vilket väsentligt kan påverka systemets prestanda och stabilitet. Innan ansvaret för mätning av innehåll och engagemang har delegerats till platsadministratörer eller projektledare ska dessa mätvärden övervakas och mätas av Tableau Server-administratören.
- När det gäller Tableau Cloud är det Tableau Cloud-platsadministratören som övervakar mätvärden på programnivå. Platsadministratörer eller projektledare mäter innehållsmätvärden på sina respektive webbplatser eller projekt genom att aktivera Admin Insights och delegera ansvar. Tills ansvaret för mätning av innehåll och engagemang har delegerats till projektledare bör dessa mätvärden övervakas och mätas av platsadministratören för Tableau Cloud.

Mer information om mätvärden för innehåll och engagemang finns i [Mätning av Tableau-användarnas engagemang och acceptans](https://help.tableau.com/current/blueprint/sv-se/bp_measure_user_engagement.htm).