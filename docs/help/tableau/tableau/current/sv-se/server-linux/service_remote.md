---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f41b529207cb00cf56745e552b8ef57dc393f0af99b9a6c9d3d5709635db78e
title: Fjärråtkomst till status
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/service_remote.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 750b3c99f535ff32489fc4a2b5203aaedf7e009623b764cc0bbe827c6f6de7a4
description: Grant remote access to the Tableau Server status page.
---
[Hoppa till huvudinnehåll](#main-content)

# Fjärråtkomst till status

**Obs!** Informationen i den här artikeln hänvisar till Tableau Server-statussidan. Se [Visa serverprocesstatus](https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm) för mer information om Tableau Server- och TSM-statussidan.

Du måste vara Tableau Server\-administratör för att se Serverstatussidan, men du kan bevilja fjärråtkomst till andra datorer för att tillåta åtkomst till användare som inte är administratörer och andra datorer än den ursprungliga Tableau Server\-noden till en maskinläsbar (XML) version av statustabellen. En anledning till att du kan göra detta är som en del av en fjärrövervakningsprocess.

Så här beviljar du fjärråtkomst till Tableau Server-status:

1. Öppna en kommandotolk som administratör och skriv följande:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    I kommandot ovan, `<ip address>`, är IPv4 adressen till den dator som du vill bevilja fjärråtkomst till status-XML:en för Tableau Server.
    
    Exempel:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    Om du aktiverar fjärråtkomst för mer än en dator använder du kommatecken för att separera varje IP-adress.
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. Tillämpa konfigurationsändringen:
    
    tsm pending-changes apply
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).
    
    Nu kan användare av datorer med tillagda IP-adresser visa Tableau-processtatusen genom att ange URL:en `http://<server>/admin/systeminfo.xml` i en webbläsare eller från en kommandorad (till exempel `curl http://jsmith/admin/systeminfo.xml`).
    
    Om Tableau Server har konfigurerats för att fungera med en belastningsutjämnare eller proxyserver använder du värdnamnet eller IP-adressen för den ursprungliga Tableau Server-noden för att komma åt XML-versionen av statussidan.

Mer information om den XML som returneras finns i [Hämta processtatus som XML](https://help.tableau.com/current/server-linux/sv-se/service_status_xml.htm).