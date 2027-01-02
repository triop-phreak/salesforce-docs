---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9294a8c87665c74c9d48b296115c2f2b1657e1e20d9e505367923813e8fc441b
title: Driftsättning av Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d6281a9d0f0d90d9e55514b4ef5392542642b3c07e236883890cebb2b47b0f6
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättning av Tableau

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Att prioritera data och analys kan inte komma vid en bättre tidpunkt. Ditt företag, oberoende av dess storlek, samlar redan in data men analyserar troligen bara en liten del för att lösa affärsproblem, skaffa konkurrensfördelar och driva omvandlingen av företaget. Den explosiva tillväxten av företagsdata, databasteknik och den stora efterfrågan på analyskompetens har lett till att dagens mest effektiva IT-organisationer har flyttat fokus till att möjliggöra självbetjäning. Det har de gjort genom att driftsätta och använda Tableau i stor skala och genom att organisera, orkestrera och sammanföra olika datakällor för både företagsanvändare och specialister så att de kan redigera och konsumera innehåll.

Tableau prioriterar flexibla valmöjligheter för att passa in i ditt företags arkitektur, i stället för att diktera den. Både Tableau Server och Tableau Cloud utnyttjar dina befintliga teknikinvesteringar och integrerar i din IT-infrastruktur som en modern analysplattform med självbetjäning för dina användare. Med lokala, molnbaserade och värdbaserade alternativ finns det alltid en version av Tableau som uppfyller dina behov. Nedan jämförs de tre typerna:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Typ</td><td>Fördelar</td><td>Nackdelar</td></tr></thead><tbody><tr><td>Tableau Server – lokalt</td><td><p>Total kontroll över maskinvara och programvara</p><p>Infrastruktur och data finns innanför din brandvägg</p></td><td><p>Kräver dedikerade administratörer för att hantera maskinvara och programvara</p><p>Det behövs ytterligare infrastruktur för åtkomst utanför nätverket (mobil, extern)</p></td></tr><tr><td>Tableau Server – offentligt moln (IaaS)</td><td><p>Total kontroll över programvaran på hanterad maskinvara</p><p>Placerar infrastrukturen på samma plats som data (för migrering till moln)</p><p>Flexibilitet att öka/minska maskinvara vid behov</p></td><td><p>Kräver dedikerade administratörer för att hantera programvaran</p><p>Det behövs ytterligare infrastruktur för åtkomst utanför nätverket (mobil, extern)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Helt värdbaserad lösning (maskinvara, programuppgraderingar)</p><p>Snabbt att driftsätta</p><p>Enkel åtkomst för externa målgrupper</p></td><td><p>En webbplats i multitenantmiljö</p><p>Kuber stöds inte</p><p>Ingen åtkomst med gästkonto</p></td></tr></tbody></table>

Under utforskningsstadiet genomförde IT [Enkät om Tableau Enterprise Architecture](https://help.tableau.com/current/blueprint/sv-se/bp_enterprise_architecture.htm) för motsvarande driftsättningstyp och samlade in [Tableaus data- och analysenkät](https://help.tableau.com/current/blueprint/sv-se/bp_data_analytics_survey.htm) från avdelningar och team i din organisation. Enkäten om företagsarkitektur hjälper till att definiera företagets standarder och processer för teknik och plattformar som kommer att integreras med Tableau.

Beroende på dina organisationsroller och ansvarsområden ska Tableau Server installeras av en systemadministratör och den utsedda Tableau Server-administratören tillsammans med lämpliga IT-roller. Tableau Cloud integreras med din befintliga teknik och webbplatsinställningarna konfigureras. Data och analysenkäten, ifylld av affärsteam, identifierar och prioriterar dataanvändningsfall, målgruppsstorlek och användare. Du kommer att använda informationen som samlats in från båda enkäterna för att planera din driftsättningsstrategi, inklusive storlek, installation och konfiguration av Tableau Server eller integration och konfiguration av Tableau Cloud. Förutom att installera Tableau Server eller att konfigurera Tableau Cloud måste administratörerna även planera för installation av klientprogram för Tableau Prep Builder, Tableau Desktop, Tableau Mobile och Tableau Bridge för Tableau Cloud där så behövs.

Detta dokument tar upp systemintegration och bästa praxis för driftsättning. Det hjälper dig att planera din driftsättningsstrategi. Före installation av Tableau Server ska du noga läsa om planering ([Windows](https://help.tableau.com/current/server/sv-se/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/plan.htm)) och baslinjekonfigurationer ([Windows](https://help.tableau.com/current/server/sv-se/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/server_baseline_config.htm)). Komplett dokumentation finns under Get Started with Tableau Server (Kom igång med Tableau Server) ([Windows](https://help.tableau.com/current/server/sv-se/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/get_started_server.htm)). Företagets IT-administratörer ska också gå till [Tableau Server Enterprise Deployment Guide](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_intro.htm) (Guide för företagsdriftsättning av Tableau Server) som ger vägledning för driftsättning i företagsscenarier med en referensarkitektur för kontext. Referensarkitekturen motsvarar företagsdriftsättningar enligt branschstandard. Vi har testat referensarkitekturen för att verifiera överensstämmelse med riktmärken för säkerhet, skala och prestanda vilka i sin tur stämmer med bästa praxis enligt branschstandard.

För konfiguration och administration av Tableau Cloud-webbplatsen ska du gå till [Administer a Site](https://help.tableau.com/current/online/sv-se/to_site_startup.htm) (Administrera en webbplats).

## Andra artiklar i det här avsnittet