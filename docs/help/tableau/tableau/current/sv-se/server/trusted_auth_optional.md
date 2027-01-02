---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28849be8feb5fcec302bcb1e62d917820e04d73bf847ee75380438431ccb39e8
title: "Valfritt: Konfigurera matchning av klient-IP"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server/sv-se/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df19dc3b7ac8115e5bea2c9a09e056af740e345df65ff442264c70d2d4ec1f24
description: Configure client IP matching for trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Valfritt: Konfigurera matchning av klient-IP

Som standard tar Tableau Server inte hänsyn till IP-adressen för klientens webbläsare när biljetter skapas eller löses in. Om du vill ändra detta måste du göra två saker: ange en IP-adress med parametern `client_ip` i den POST-begäran som hämtar biljetten samt följa stegen nedan för att konfigurera Tableau Server att framtvinga matchning av klientens IP-adresser.

1. Öppna kommandoradsgränssnittet för TSM och skriv följande kommando:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Skriv sedan följande kommando:
    
    tsm pending-changes apply 
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).