---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 517f4012c15be8cfa82997d79ab6d819128731a4fb1e0880c12601639a268277
title: Använda en extern nyckelhanteringstjänst (KMS) för nyckelhantering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_external_kms.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_external_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8721e2530a7ca2b2cbd69f7ab67f1096bbabdf0f674e089f981ac3bef0f759c6
description: Use an external KMS for extract encryption keys on Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Använda en extern nyckelhanteringstjänst (KMS) för nyckelhantering

Många organisationer kräver direkt kontroll över de krypteringsnycklar som skyddar deras affärskritiska data.Genom att använda en extern nyckelhanteringstjänst (KMS) kan kunderna uppfylla detta krav och behålla kontrollen över sina krypteringsnycklar hos en betrodd extern nyckelhanteringsleverantör.Detta medför en avsevärd förbättring av säkerhetsstatusen för organisationerna, särskilt för de som är oroliga för obehörig åtkomst till dessa kritiska nycklar.

För många organisationer är extern kontroll över de egna krypteringsnycklarna dessutom avgörande för att uppfylla olika lagstadgade krav och regler.Och med direkt kontroll över krypteringsnycklarna blir det enklare för organisationer att upprätthålla datasuveränitet, vilket är viktigt av juridiska såväl som geografiska skäl när det gäller datalagring och dataåtkomst.

Från och med februari 2026 erbjuder Tableau Cloud extern nyckelhantering enbart via Amazon Web Services (AWS) KMS.

Obs! Funktioner för extern nyckelhantering finns från och med Tableau Cloud februari 2026 om du har Tableau+, Tableau Enterprise eller Advanced Management.Om du inte längre skulle ha Tableau+, Tableau Enterprise eller Advanced Management går det fortfarande att arbeta med dina krypterade objekt, men du kommer inte att kunna hantera nycklar.

## Funktioner med stöd för extern nyckelhantering

Du kan använda en extern nyckelhanteringstjänst för att lagra krypteringsnycklar för:

- Extraktkryptering
- Kryptering av inloggningsuppgifter för data

Obs! Om du vill använda en extern nyckelhanteringstjänst för kryptering av inloggningsuppgifter för data aktiverar du först en extern nyckelhanteringstjänst för extraktkryptering.

Tableau krypterar både extrakt och inloggningsuppgifter för data med Salesforces standardalgoritm AES-GCM.

## Andra artiklar i det här avsnittet