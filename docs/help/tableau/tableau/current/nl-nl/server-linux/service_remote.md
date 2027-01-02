---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2af04881c4eee4966b4a39767c01016f05b61986eebe4a34ae02c30f9ded5d5d
title: Status op afstand bekijken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/service_remote.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0efb4352daf1ded632abb090826dc98a6b4edfe2b41ec7583370019708db8a36
description: Grant remote access to the Tableau Server status page.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Status op afstand bekijken

**Opmerking**: De informatie in dit artikel verwijst naar de statuspagina van Tableau Server. Zie [Serverprocesstatus weergeven](https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm) voor informatie over de Tableau Server-statuspagina en de TSM-statuspagina.

U moet een Tableau Server\-beheerder zijn om de pagina Serverstatus te zien, maar u kunt externe toegang verlenen aan andere computers om toegang te verlenen tot een machineleesbare (XML) versie van de statustabel door niet-beheerdersgebruikers en door andere computers dan het eerste Tableau Server\-knooppunt. Een reden waarom u dit zou kunnen doen, is als onderdeel van een proces voor bewaking op afstand.

Ga als volgt te werk om externe toegang tot de status van Tableau Server te verlenen:

1. Open een opdrachtprompt als beheerder en typ het volgende:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    In de bovenstaande opdracht is `<ip address>` het IPv4-adres van de computer waarvoor u externe toegang tot de Tableau Server-status-XML wilt inschakelen.
    
    Bijvoorbeeld:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    Als u externe toegang voor meer dan één computer inschakelt, gebruikt u komma's om de IP-adressen te scheiden.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. De configuratiewijzigingen toepassen:
    
    tsm pending-changes apply
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.
    
    Gebruikers van computers met de IP-adressen die zijn toegevoegd, kunnen nu de status van het Tableau-proces bekijken door de URL `http://<server>/admin/systeminfo.xml` in te voeren in een browser of vanaf een opdrachtregel (bijvoorbeeld `curl http://jsmith/admin/systeminfo.xml`).
    
    Als Tableau Server is geconfigureerd om te werken met een loadbalancer of proxyserver, gebruikt u de hostnaam of het IP-adres van het eerste Tableau Server-knooppunt om toegang te krijgen tot de XML-versie van de statuspagina.

Voor details over de XML die wordt geretourneerd, raadpleegt u [Voortgangsstatus ophalen als XML](https://help.tableau.com/current/server-linux/nl-nl/service_status_xml.htm).