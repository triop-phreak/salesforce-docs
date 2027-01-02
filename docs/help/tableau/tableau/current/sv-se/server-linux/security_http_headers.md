---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd4df336d97b086e8fcab4f76752cb46c1176662ae5b594468b725ebd258eec4
title: HTTP-svarsrubriker
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/security_http_headers.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/security_http_headers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da0e56997ccc857816248324e6a8e15d12481190a7247f8143c7441e979ac2ad
description: Configure HTTP response headers such as HSTS and Referrer-Policy on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP-svarsrubriker

Tableau Server stöder några av de svarsrubriker som anges i [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/#div-headers).

Det här ämnet beskriver hur du konfigurerar följande svarsrubriker för Tableau Server:

- HTTP Strict Transport Security (HSTS)
- Referrer-Policy
- X-Content-Type-Options
- X-XSS-Protection

Tableau Server stöder även standarden Content Security Policy (CSP). CSP-konfigurationen gås inte igenom i det här ämnet. Läs mer i [Säkerhetspolicy för innehåll](https://help.tableau.com/current/server-linux/sv-se/security_csp.htm).

## Konfigurera svarsrubriker

Alla svarsrubriker konfigureras med kommandot [tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration_tsm.htm#TSMSet).

När du är klar med att konfigurera svarsrubriker kör du [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

## HTTP Strict Transport Security (HSTS)

HSTS tvingar klienter som ansluter till Tableau Server att ansluta med HTTPS. Mer information finns i OWASP-posten, [HTTP Strict Transport Security (HSTS)](https://owasp.org/www-project-secure-headers/#div-headers).

### Alternativ

gateway.http.hsts

Standardvärde: `false`

HSTS-huvudet (HTTP Strict Transport Security) tvingar webbläsare att använda HTTPS på den domän där det är aktiverat.

gateway.http.hsts\_options

Standardvärde: `"max-age=31536000"`

Som standard är HSTS-policyn inställd på ett år (31 536 000 sekunder). Den här tidsperioden anger hur länge webbläsaren ansluter till servern via HTTPS.

## Referrer-Policy

Från och med 2019.2 inkluderar Tableau Server en funktion som kan konfigurera beteende för HTTP-rubriker för hänvisningspolicy. Den här principen är aktiverad med ett standardbeteende som inkluderar ursprungs-URL för alla ”säkra som”-anslutningar (princip `no-referrer-when-downgrade`). I tidigare versioner inkluderades inte rubriken för hänvisningspolicy i svar som skickades av Tableau Server. Mer information om de olika principalternativen som Referrer-Policy stöder finns i OWASP-posten, [Referrer-Policy](https://owasp.org/www-project-secure-headers/#div-headers).

### Alternativ

gateway.http.referrer\_policy\_enabled

Standardvärde: `true`

Exkludera Referrer-Policy-rubriken från svar som skickas av Tableau Server genom att ställa in det här värdet till `false`.

gateway.http.referrer\_policy

Standardvärde: `no-referrer-when-downgrade`

Det här alternativet definierar refereringsprincipen för Tableau Server. Du kan ange alla de principvärdesträngar som listas i tabellen [Referrer-Policy](https://owasp.org/www-project-secure-headers/#div-headers) på OWASP-sidan.

## X-Content-Type-Options

HTTP-svarshuvudet X-Content-Type-Options anger att MIME-typen i Content-Type-huvudet inte ska ändras av webbläsaren. I vissa fall där MIME-typ inte anges kan webbläsaren försöka fastställa MIME-typen genom att utvärdera egenskaperna hos en nyttolast. Webbläsaren visar då innehållet enligt detta. Den här processen kallas MIME-kontroll (”sniffing”). Om MIME-typen feltolkas kan det leda till säkerhetsrisker.

Mer information finns i OWASP-posten [X-Content-Type-Options](https://owasp.org/www-project-secure-headers/#div-headers).

### Alternativ

gateway.http.x\_content\_type\_nosniff

Standardvärde: `true`

HTTP-huvudet X-Content-Type-Options ställs som standard in på ”nosniff” med det här alternativet.

## X-XSS-Protection

HTTP-svarshuvudet X-XSS-Protection skickas till webbläsaren för att aktivera skydd mot skriptkörning över flera platser (XSS). Svarshuvudet X-XSS-Protection åsidosätter konfigurationer där användarna har inaktiverat XXS-skyddet i webbläsaren.

Mer information finns i OWASP-posten [X-XSS-Protection](https://owasp.org/www-project-secure-headers/#div-headers).

### Alternativ

gateway.http.x\_xss\_protection

Standardvärde: `true`

Svarshuvudet X-XSS-Protection är som standard aktiverat med det här alternativet.

## Andra artiklar i det här avsnittet