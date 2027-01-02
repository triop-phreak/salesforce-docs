---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d324bfefa3c96d0e5ed3ba301105f7dafad40aa5a60633943f9ae8fa253e34c9
title: Serveranvändningsinformation
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff9cfee17fd818f9b536d91c770226110a7d7fa32f0eab93f93fa8177dc336e4
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveranvändningsinformation

Tableau Server-administratören kan kontrollera om användningsinformation från Tableau Server skickas till Tableau eller inte. Som standard är det här alternativet aktiverat och kan inaktiveras vid den första installationen eller efter installation av Tableau Server med hjälp av TSM-webbgränssnittet eller kommandoraden. Mer information om denna användningsinformation finns i [Produktanvändningsinformation i Tableau](http://tableau.com/sv-se/derived-data).

Utöver produktanvändningsinformation skickar Tableau-produkter grundläggande produktinformation till Tableau. Denna information skickas oavsett om du har inaktiverat överföring av produktanvändningsinformation eller inte. Du kan inaktivera överföringen av grundläggande produktinformation separat. Mer information finns i [Grundläggande produktdata](https://help.tableau.com/v0.0/server-linux/sv-se/usage_data_basic_product_data.htm).

## Inaktivera delning av användningsinformation

Du kan inaktivera delning av användningsinformation när du installerar Tableau Server eller när som helst efter installationen.

### Inaktivera delning av användningsinformation vid installation

Om du vill inaktivera delning av användningsinformation med Tableau när du installerar Tableau Server avmarkerar du alternativet i samband med den första konfigurationen av servern. Mer information finns i [Produktanvändningsdata](https://help.tableau.com/v0.0/server-linux/sv-se/config_general.htm#product_data).

### Inaktivera delning av användningsinformation efter installation

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på fliken Underhåll.
3. Under Andra underhållsuppgifter i Serveranvändningsinformation rensar du Skicka användningsinformation för att förbättra funktioner i Tableau:
    
    ![Ett meddelande om produktanvändningsdata som ber om tillåtelse att samla in information om din funktionsanvändning.](/tableau/next/sv-se/server-linux/sv-se/Img/tsm-ui-server-usage.png)
4. När du är klar klickar du på Väntande ändringar och sedan på Tillämpa ändringarna och starta om.

Om du inte vill dela produktanvändningsinformation inaktiverar du alternativet med hjälp av detta tsm configuration-kommando:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Andra artiklar i det här avsnittet