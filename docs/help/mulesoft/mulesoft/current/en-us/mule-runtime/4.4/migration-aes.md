---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 97eadadff733fc20c246254d8641f10a62d334e36e9a126e9ebb8d160061bd97
title: Migrating the Anypoint Enterprise Security (AES) features
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/migration-aes.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/migration-aes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df631afa1aaa5daf89cc6114af08b96da1b3e53e34df656aa6d4a1f7520630b8
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
---

# Migrating the Anypoint Enterprise Security (AES) features

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Mule 4, the Anypoint Enterprise Security module was split into different modules:

- [Cryptography Module](https://docs.mulesoft.com/mule-runtime/4.4/securing#cryptography-module) replaces the Mule 3 Encryption and Signature
  modules

- [Secure Configuration Properties Module](https://docs.mulesoft.com/mule-runtime/4.4/secure-configuration-properties) replaces the Mule 3
  Secure Property Placeholder

- [Validation Module](https://docs.mulesoft.com/validation-connector/latest/) incorporated functionality from the Mule 3
  Filters Module

- [OAuth2 Provider](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference) replaces
  the Mule 3 OAuth2 Provider

Please refer to the above modules documentation for information on how to migrate to Mule 4.
