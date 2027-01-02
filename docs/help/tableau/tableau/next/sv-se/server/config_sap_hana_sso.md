---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59c056087d01710517e070a3870afcef99b50953ec451e5e6a0c2f762e1a5e92
title: Konfigurera enkel inloggning med SAP HANA
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/config_sap_hana_sso.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/config_sap_hana_sso.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 384b1903c3979fe65191d48802dbb6c40bc2aaa19ffed5b85fb2881ad7e6fa9f
description: Configure Tableau Server SAML delegation to provide single sign-on for SAP HANA.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera enkel inloggning med SAP HANA

Du kan konfigurera Tableau Server till att använda SAML-delegering för att tillhandahålla enkel inloggning för SAP HANA. Det här scenariot är inte beroende av SAML-autentisering till Tableau Server. Du behöver inte använda SAML-inloggning med Tableau Server för att använda HANA SAML-delegering. Du kan logga in på Tableau Server genom valfri metod.

Med SAML-delegering för SAP HANA fungerar Tableau Server som en identitetsprovider (IdP).

## Innan du börjar

Konfiguration av SAML-delegering med SAP HANA kräver konfiguration på både Tableau Server och SAP HANA. I det här avsnittet tillhandahålls information om hur man konfigurerar Tableau Server. Innan du konfigurerar Tableau Server måste du göra följande:

- Erhålla ett SAML-certifikat och nyckelfil för Tableau Server.
    - Certifikatfilen måste vara ett PEM-kodat x509-certifikat med filtillägget .crt eller .cert. Den här filen används av Tableau Server och måste också installeras på HANA.
    - Den privata nyckeln måste vara en DER-kodad privat nyckelfil, i PKCS#8 format, som inte är lösenordsskyddad och som har filtillägget .der. Den här filen används bara av Tableau Server.
- Installera certifikatet i HANA. För att undvika `libxmlsec`\-fel i HANA rekommenderar vi att du konfigurerar certifikatlagring i minnet på SAP HANA. Mer information finns i detta [SAP-supportavsnitt](https://launchpad.support.sap.com/#/notes/0002148434).
- Installera den senaste versionen av SAP HANA-drivrutinen (minst version 1.00.9) på Tableau Server.
- Konfigurera nätverkskryptering från Tableau Server till SAP HANA (rekommenderas).

Mer information om skapandet av certifikat/nyckel-paret, krypteringen av SAML-anslutningen och konfigurationen av SAP HANA finns i [How to Configure SAP HANA for SAML SSO with Tableau Server](https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000gUuG80AK "Länk till Tableau Trailhead-communityn") (på engelska) i Tableau Community.

## Konfigurera Tableau Server-SAML för SAP HANA

I följande procedur beskrivs hur du konfigurerar SAML för SAP HANA på Tableau Server med `[tsm data-access](https://help.tableau.com/v0.0/server/sv-se/cli_data-access.htm#set-saml-delegation)`. Du kan även konfigurera SAML för SAP HANA med [sapHanaSettings-entiteten](https://help.tableau.com/v0.0/server/sv-se/entity_sapHanaSettings.htm).

Om du kör Tableau Server i distribuerad version kör du följande procedur på den initiala noden.

1. Placera certifikatfiler i en mapp med namnet `saml`. Till exempel:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
2. Kör följande kommandon för att ange platsen för certifikat- och nyckelfilerna.
    
    `tsm data-access set-saml-delegation configure --cert-key <cert-key> --cert-file <cert-file>`
    
    Där `<cert-key>` och `<cert-file>` är filsökvägar till filer med privat nyckel respektive certifikat.
    
    Exempel:
    
    `tsm data-access set-saml-delegation configure --cert-key "c:\Program Files\Tableau\Tableau Server\SAML\saml_key.der" --cert-file "c:\Program Files\Tableau\Tableau Server\SAML\saml_cert.crt"`
    
    Du kan ange andra alternativ. Till exempel kan du ange format på användarnamn och hur autentiseringsuppgifter normaliseras. Se [tsm data-access](https://help.tableau.com/v0.0/server/sv-se/cli_data-access.htm#set-saml-delegation).
3. Kör följande kommandon för att aktivera delegering:
    
    `tsm data-access set-saml-delegation enable`
    
    `tsm configuration set -k wgserver.sap_hana_sso.enabled -v true`
    
    `tsm configuration set -k wgserver.delegation.enabled -v true`
4. När du är klar kör du `tsm pending-changes apply`.
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/v0.0/server/sv-se/cli_pending-changes.htm#pending-changes-apply).