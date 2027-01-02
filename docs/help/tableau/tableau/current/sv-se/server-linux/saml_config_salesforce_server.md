---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e3e2990b61afb429dfd5b948185f30432ac265fe20be820f3708ac3db3ac712
title: Konfigurera SAML med Salesforce IdP på Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f395eed7478c656c8a419d31d481ab3faf355ac70f434792c862f06be5546f8f
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med Salesforce IdP på Tableau Server

Det här ämnet innehåller anvisningar för konfigurering av SAML på Tableau Server med Salesforce IdP.

Det här ämnet förklarar även hur Lightning-webbkomponenter (LWC) aktiveras. Med LWC är det möjligt för Salesforce-administratörer att bädda in Tableau-visualiseringar på Lightning-sidor. Med SSO-konfigurering för Tableau Viz LWC på Tableau Server får du sömlös användarupplevelse. Vid inloggning på Salesforce aktiveras de integrerade Tableau-vyerna utan extra Tableau Server-autentisering.

## Aktivera Salesforce som SAML-identitetsprovider

Följ proceduren [Enable Salesforce as a SAML Identity Provider](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) på sidan Hjälp med Salesforce om du inte har konfigurerat Salesforce som IdP.

Ange ett certifikat för att tillämpa Salesforce som SAML IdP. Låt annars Salesforce skapa ett självsignerat certifikat för SAML-användning. Ladda ner det här certifikatet (.crt file) och metadatafil från relaterad leverantör (.xml). Dessa resurser behövs i följande steg.

## Konfigurera SAML på Tableau Server

Följ stegen i [Konfigurera serveromfattande SAML](https://help.tableau.com/current/server-linux/sv-se/config_saml.htm) tillsammans med certifikatet och de metadatafiler som du laddade ner i föregående steg.

Som en del av konfigurationsprocessen skapar du ett SAML-entitets-ID och en inloggningsadress för Tableau Server. Dessa resurser behövs i följande steg.

(Valfritt) Konfigurera platsspecifik SAML på Tableau Server när du har konfigurerat serveromfattande SAML. Se [Konfigurera platsspecifik SAML](https://help.tableau.com/current/server-linux/sv-se/saml_site_specific.htm).

## Lägg till Tableau Server som ett externt klientprogram eller anslutet program i Salesforce

Om du vill aktivera Tableau-integrering med Salesforce måste du först konfigurera appintegrering i Salesforce. Vi rekommenderar starkt att du använder externa klientappar. Du kan använda Salesforce-anslutna appar om du har tillgång till dem.

### Externt klientprogram (rekommenderas)

Följ proceduren som beskrivs i avsnittet [Integrera en SAML-tjänsteleverantör för enkel inloggning som en extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5) (på engelska) i Salesforce-hjälpen.

### Anslutet program (inaktuellt)

> [!WARNING]
> 
> **Viktigt:** Från och med Salesforce-versionen Spring ’26 går det inte längre att skapa anslutna program. Du kan fortsätta att använda befintliga anslutna program under och efter den här versionen, men vi rekommenderar starkt att du använder externa klientprogram istället. Mer information finns i följande avsnitt i Salesforce-hjälpen: [Nya anslutna program kan inte längre skapas i Spring '26](https://help.salesforce.com/s/articleView?id=005228017), [Skapa en extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) samt [Migrera från anslutet program till extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5) (på engelska).

Följ proceduren som beskrivs i avsnittet [Integrera tjänsteleverantörer som anslutna program med SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) (på engelska) i Salesforce-hjälpen.

I den här processen skapar du ett nytt anslutet program (Tableau Server). Viktig information följer:

- Välj ”Aktivera SAML”
- Ange det entitets-ID och den inloggningsadress som du genererade vid konfigurationen av Tableau i föregående avsnitt. Som standard är inloggningsadressen `https://<tableauserver>/wg/saml/SSO/index.html`.
- Se till att använda samma certifikat för IdP-certifikatet som angavs eller skapades vid aktivering av Salesforce som SAML-leverantör.
- Tilldela lämpliga profiler och behörigheter för att ge användarna möjlighet att logga in via din organisation och hantera åtkomst via det anslutna programmet.

## Aktivera Lightning-webbkomponenten

Autentisering i bildrutan måste aktiveras för att tillämpa LWC för SAML SSO på Tableau Server. Uppgradera till den senaste underhållsversionen av Tableau Server innan du aktiverar LWC. Två ytterligare viktiga versionsdetaljer:

- Om du inte kör den senaste versionen och dina användare kör Chrome-webbläsare för att komma åt Salesforce Lightning, ska du läsa Tableau KB-artikeln [Inbäddade vyer laddas inte efter uppdatering till Chrome 80](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=sv-se).
- Tableau Server-version 2020.4 eller senare krävs för att använda LWC med platsspecifik SAML på Tableau Server.

Kör följande kommandon för att aktivera autentisering i bildrutan efter SAML-konfigurering på Tableau Server:

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Bädda in Tableau-vyer i Salesforce

När Tableau Server har konfigurerats för SSO kan du installera LWC i Salesforce-organisationen och integrera Tableau-vyer. Se [Bädda in Tableau-vyer i Salesforce](https://help.tableau.com/current/pro/desktop/sv-se/embed_ex_lwc.htm).