---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35dc1f986e690d75224f4ca1ea4f6ff094fa1db4943c1f9b141502c9e83fb202
title: "Valfritt: Konfigurera matchning av klient-IP"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66ebeda967884dfd862cdb7a0d2ea0e052c175ac3826b48302e6477556246b2f
description: Configure client IP matching for trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Valfritt: Konfigurera matchning av klient-IP

Som standard tar Tableau Server inte hänsyn till IP-adressen för klientens webbläsare när biljetter skapas eller löses in. Om du vill ändra detta måste du göra två saker: ange en IP-adress med parametern `client_ip` i den POST-begäran som hämtar biljetten samt följa stegen nedan för att konfigurera Tableau Server att framtvinga matchning av klientens IP-adresser.

1. Öppna kommandoradsgränssnittet för TSM och skriv följande kommando:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Skriv sedan följande kommando:
    
    tsm pending-changes apply 
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).