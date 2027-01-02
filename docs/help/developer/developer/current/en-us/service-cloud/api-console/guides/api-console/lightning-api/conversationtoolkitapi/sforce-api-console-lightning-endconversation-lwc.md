---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54673e73d85cca959faabf4e1a75918d3ff4dea3200a483e115834600380df63
title: endConversation() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-endconversation-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-endconversation-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9863a1efe789bbb959cfc578fdbc4f66d26b0b29f6c2f21258593a46622e8a2e
products:
  - Service Cloud
---

# endConversation() for LWC for Lightning Experience

Ends the Messaging session. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

