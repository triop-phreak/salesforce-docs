---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bfb6f87b6aabffffb1a550dffa992b0ebea6e358b2bb98d046145f0563d40e7
title: ResolutionStates Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commerceextension/resolutionstates/apex-enum-commerceextension-resolutionstates.md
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

