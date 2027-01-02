---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b33aca72fe3133459d9e67cc829d2b6f1fcbb60271b0c273c35a4749a3ec6a87
title: Mätningsroller och ansvarsområden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 915246f771acb8ff02d59a71a66b75b6f455e1470d7d018e8ace322687403310
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Hoppa till huvudinnehåll](#main-content)

# Mätningsroller och ansvarsområden

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Under det inledande planeringsstadiet definierades och tilldelades [Roller och ansvarsområden i Tableau-projektteam](https://help.tableau.com/current/blueprint/sv-se/bp_project_team_roles_responsibilities.htm). Beroende på organisationens storlek och driftsättning kan ansvaret för mätning och övervakning delas upp på olika team.

Det måste finnas åtminstone en Tableau Server-administratör eller en Tableau Cloud-platsadministratör. Om din organisation precis har börjat använda Tableau eller om storleken på driftsättningen är liten kan en enda person sköta övervaknings- och mätningsansvaret samt det dagliga arbetet med organisation av innehåll, behörigheter och användar- och grupphantering. I större driftsättningar är dessa roller vanligtvis endast inriktade på övervakning av tekniska plattformar och Tableau Server- eller Tableau Cloud-program. Mer information finns i [Övervakningsroller och ansvarsområden](https://help.tableau.com/current/blueprint/sv-se/bp_administrative_roles_responsibilities.htm).

När du börjar skala Tableau i större utsträckning blir det nödvändigt att delegera ansvaret för mätning av innehållsutnyttjande, användarengagemang och acceptans till andra användare, som har en bättre förståelse för affärsmål, nyckelmätvärden och förväntad trafik samt beteenden för sina respektive områden. Tableau-roller som platsadministratörer och projektledare har ett avgränsat administrativt ansvar. Platsadministratörer är begränsade till Tableau Server eller Tableau Cloud på webbplatsnivå, medan projektledare är begränsade till projekt.

<table class="table--plain"><thead><tr><th><p>Tableau-rollen</p></th><th><p>Mätningsansvar</p></th></tr></thead><tbody><tr><td><p>Tableau-platsadministratör</p></td><td><p>När webbplatser måste isolera en deluppsättning av användare, grupper och innehåll i Tableau Server använder platsadministratörerna för Tableau Server standardiserade och anpassade administrativa vyer på webbplatsnivå. Dessa mäter trafik till innehåll och datakällor, innehållets prestanda och storlek, jobbstatus, direkt och indirekt användarengagemang och andra beteenden, t.ex. inloggningsfrekvens och antal dagar sedan den senaste inloggningen.</p><p>I Tableau Cloud har platsadministratörer den högsta administrativa rollen. Platsadministratörer för Tableau Cloud använder standardvyer på administrativ webbplatsnivå och Tableau Cloud Admin Insights för att mäta trafik till innehåll och datakällor, innehållets prestanda och storlek, jobbstatus, direkt och indirekt användarengagemang och andra beteenden, t.ex. inloggningsfrekvens och antal dagar sedan senaste inloggning.</p></td></tr><tr><td>Projektledare</td><td>Med inställningen Project Leader (Projektledare) kan du ge flera användare åtkomst till ett projekt, dess underordnade projekt och alla arbetsböcker och datakällor i dessa projekt. En projektledare behöver inte vara projektägare eller administratör. Projektledare använder innehåll som skapats från Tableau Server Insights eller Tableau Cloud Insights för att mäta innehållsutnyttjande och användarengagemang för sina respektive projekt.</td></tr></tbody></table>