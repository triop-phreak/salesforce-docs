---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16daf2bac91a40c8bfff6923f21383851846d47663aca93d24a6ccbadf68bd52
title: Felsöka SSL-certifikatsfel
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deea3eb61de69c8944fc5053099c7bcead52b0c98873b5f61e7d784b41e2aa7b
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka SSL-certifikatsfel

När du försöker lägga till ett anpassat tumavtryck till ett SSL-certifikat till RMT-serverkonfigurationen och väljer **Test Server Configuration** kommer du att se följande fel:

_Certifikatet inkluderar inte en tillgänglig privat nyckel._

Detta beror på att Resource Monitoring Tool inte kan komma åt den privata nyckeln eftersom nyckeln inte går att exportera med vanlig text. Gör följande och se om det löser problemet:

1. Kontrollera att du har den privata nyckeln med hjälp av **Windows Certificate Manager**.
2. När du har tagit emot certifikatet med certreq.exe, kör följande kommando från mappen där certifikatet sparas:
    
    `certreq -accept <name of certificate file>`

Detta borde lösa problemet och göra det möjligt för dig att lägga till ett anpassat tumavtryck till SSL-certifikatet som du kan använda med din Resource Monitoring Tool.

## Vem kan göra detta?

Du måste vara en administratör på datorn och vara en Resource Monitoring Tool\-administratör för att kunna felsöka WMI-frågor.