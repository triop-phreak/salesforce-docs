---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b461218de783c30cfcd649cc7fb0ac3238e4e8538f907eaf0cd1b87cd42693f2
title: Tableau Servers VizData-tjänst
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6090869654b0fe38048ff3dfebe2c87f54ac9aa22de4cc964649d4ba31b62da2
description: Understand the Tableau Server VizData Service for published data sources.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Servers VizData-tjänst

VizData-tjänsten (vizdataservice) är den nya tjänst som hanterar anslutningar till publicerade datakällor på Tableau Server. Arbetsboksfrågor till publicerade datakällor på Tableau Server hanteras av VizData-tjänsten. Prep-flödesfrågor och Data Catalog-frågor hanteras av dataservern.

För att säkerställa att VizData-tjänsten har hög tillgänglighet konfigurerar du en eller flera processer för VizData-tjänsten på flera noder i Tableau Server-klustret.

**Obs!** Från och med 2024.2.3 krävs minst en instans av VizData-tjänsten för en installation av Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  VizData Service visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  VizData Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer när en VizData-tjänst slutar att fungera? Begäranden till de publicerade datakällor som hanteras av den instansen upphör att fungera (det går inte att återge arbetsboksvyn), men efterföljande begäranden dirigeras till andra instanser av VizData-tjänsten som är igång. Förutsatt att noden som innehåller den felande VizData-tjänsten fortfarande är igång bör de felande processerna startas om automatiskt av Tableau Server.

Loggen `control_vizdataservice_node*.log` innehåller information om hur tjänsten startas och aktiveras.

Filen `vizdataservice_node*.log` innehåller de fel eller problem som uppstått.

VizData-tjänsten ersätter en del av klienttrafiken från dataservern till VizData-tjänsten när klienter skickar frågor och ansluter till de publicerade datakällorna på Tableau Server. Om VizData-tjänsten slutar fungera, slutar även frågorna som körs via VizData-tjänsten att fungera. Arbetsböckerna kan då inte längre skicka frågor eller ansluta till de publicerade datakällorna.

### Rekommendationer

Vi rekommenderar att du konfigurerar en instans av VizData-tjänsten på en nod med samma instanser som dataservern och har båda tjänsterna aktiva på en nod för att tillhandahålla och hantera anslutningar till publicerade datakällor på Tableau Server för olika klienter.

Vi rekommenderar att du konfigurerar en instans av VizData-tjänsten på var och en av de noder där du driftsätter dataservern. Tillsammans tillhandahåller och hanterar tjänsterna anslutningar till publicerade datakällor på Tableau Server. Att lägga till ytterligare instanser av VizData-tjänsten på andra noder duplicerar processerna och minskar därmed risken för att arbetsböcker inte är tillgängliga på VizData-tjänstens noder.

Så småningom kommer VizData-tjänsten att ersätta dataservern när det gäller anslutning till publicerade datakällor på Tableau Server. Fram tills dess kommer den fortfarande att samexistera med dataservertjänsten för bakåtkompatibilitet.