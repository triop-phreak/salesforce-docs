---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff30b896f7fc0b3a29a497f2765f2c185f144be5c0e1d09a3079639f2fad1bd2
title: ResolutionStates Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commerceextension/resolutionstates/apex-enum-commerceextension-resolutionstates.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commerceextension-resolutionstates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 174288c01198b4c5c52b27cda7dc78e61dcf41f6e3323fccb914ca8a93973e9c
products:
  - Salesforce Platform
---

# ResolutionStates Enum

Potential resolution states for a resolution strategy.

## Enum Values

The following are the values of the `CommerceExtension.ResolutionStates` enum.

|Value|Description|
|-----|-----------|
|`EXECUTE_DEFAULT`|Run the default domain logic (without running extension provider logic).|
|`EXECUTE_REGISTERED`|Run the extension provider logic provided by the Apex class registered for the endpoint provider name.|
|`OFF`|Don’t run any domain logic (default logic or logic provided by an extension provider).|

