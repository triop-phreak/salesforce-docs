---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a6a6fd1dd0eaf6866356c141d9fb9c71b749bad1e01fb9515b8d4b1d93aa7538
title: Migrating the Anypoint Enterprise Security (AES) features
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/migration-aes.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/migration-aes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2653d8710b2e1b7d0d804a88f03ad2736ea15c1dbfe03d0ff2901a6804579370
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# Migrating the Anypoint Enterprise Security (AES) features

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Mule 4, the Anypoint Enterprise Security module was split into different modules:

- [Cryptography Module](https://docs.mulesoft.com/mule-runtime/4.3/securing#cryptography-module) replaces the Mule 3 Encryption and Signature
  modules

- [Secure Configuration Properties Module](https://docs.mulesoft.com/mule-runtime/4.3/secure-configuration-properties) replaces the Mule 3
  Secure Property Placeholder

- [Validation Module](https://docs.mulesoft.com/validation-connector/latest/) incorporated functionality from the Mule 3
  Filters Module

- [OAuth2 Provider](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference) replaces
  the Mule 3 OAuth2 Provider

Please refer to the above modules documentation for information on how to migrate to Mule 4.
