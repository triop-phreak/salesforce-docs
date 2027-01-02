---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea5869cdaca49105e934918bdfe8e602ff5f08d9cbc236d193f7ae0d9ab416b
title: IntegratingAppType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/integratingapptype/apex-enum-auth-integratingapptype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-integratingapptype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46f9612c6638ce6d42da38ac9afa477fa56114ffda34fe6e7a6088a805f3f27d
products:
  - Salesforce Platform
---

# IntegratingAppType Enum

Specifies whether you’re integrating your app as a connected app or as an external client app in methods used in your customized Apex token exchange handler, which extends the `Auth.Oauth2TokenExchangeHandler` class.

## Usage

See [Token Exchange Handler Validation and Subject Mapping](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/token-exchange-handler.html).

## Enum Values

The following are the values of the `Auth.IntegratingAppType` enum.

|Value|Description|
|-----|-----------|
|`CA`|Indicates a Salesforce connected app.|
|`ECA`|Indicates a Salesforce external client app.|

