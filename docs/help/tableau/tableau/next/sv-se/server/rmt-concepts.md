---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3110bbc21026f35b6039817ea50aee7104f9e52193429249b9bcf86e580c770
title: Begrepp
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-concepts.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f065da0e466f46d3b5f597b46a8c43a239e9a3da0ae64919d7e59aceea302667
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Begrepp

Detta dokument förklarar kortfattat några av kärnbegreppen för Tableau Resource Monitoring Tool och definierar en del terminologi som du ofta kommer att se.

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Du kan dock fortfarande se termerna i CLI-kommandon och alternativ i andra fall. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

## Agent

Resource Monitoring Tool Agent körs som en bakgrundstjänst på var och en av dina Tableau-servrar. Den måste installeras på alla noder i en Tableau Server-installation som du vill övervaka.

Agenten är en lätt process som övervakar Tableau-aktiviteten och den allmänna prestandan för servern den är installerad på. Den rapporterar dessa detaljer tillbaka till Resource Monitoring Tool\-servern.

## Resource Monitoring Tool Server (RMT-server)

Resource Monitoring Tool Server är värd för webbapplikationen som användare interagerar med. Det gör också mycket av bakgrundsbehandlingen för att samla in och övervaka data från agentprogrammen. Vi kommer att använda termen **RMT-server** när vi refererar till den här komponenten.

## Miljö

_Miljö_ är termen som används för att referera till en Tableau Server-installation med en enda nod, eller ett Tableau Server-kluster. I RMT-serverns webbgränssnitt kallas varje nod på Tableau-servern en **server**.

Resource Monitoring Tool kan övervaka flera Tableau Server-installationer. Du kan exempelvis ha Tableau-servrar för både produktion och mellanlagring. I Resource Monitoring Tool kan du skapa två miljöer (_produktion_ och _mellanlagring_) och övervaka båda dessa Tableau Server-kluster.

## Miljöstatus

_Miljöstatus_ indikerar den aktuella Tableau-miljöns tillstånd. Statusen bestäms av antalet och typen av incidenter och statusen för Tableaus olika processer. Följande avsnitt beskriver vad respektive status betyder i dessa termer.

#### OK

![Ikonen för en lyckad åtgärd.](/tableau/next/sv-se/server/sv-se/Img/rmt-env-status-ok.png)

Inga varningar eller kritiska incidenter har inträffat idag och det finns för närvarande inga misslyckade processer.

#### Varning

![Varningsikonen.](/tableau/next/sv-se/server/sv-se/Img/rmt-env-status-warning.png)

Miljön är i ett **varningstillstånd** när något av följande stämmer:

- Minst en varningsincident har inträffat idag.
- En process är **olicensierad**.
- En process är **offline**.

#### Kritisk

![Ikonen för en misslyckad åtgärd.](/tableau/next/sv-se/server/sv-se/Img/rmt-env-status-critical.png)

Miljön är i ett **kritiskt** tillstånd när något av följande stämmer:

- Minst en kritisk incident har inträffat idag.
- Den primära gatewayen är **offline**.
- Alla instanser i en process är **olicensierade**.
- Alla instanser i en process är **offline**.

## Server

_Server_ är termen som används för att referera till var och en av noderna i Tableau Server-installationen. Varje dator där du installerar Resource Monitoring Tool\-agenten på anses vara en _server_.