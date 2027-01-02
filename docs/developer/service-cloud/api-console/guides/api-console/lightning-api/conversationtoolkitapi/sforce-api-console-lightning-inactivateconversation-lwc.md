---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11f60c4a182aeb6f10d4cf59528096ad787327f09fe3dd8b2b6ac2ebf28e1db2
title: inactivateConversation() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-inactivateconversation-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-inactivateconversation-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 360a1b441c52a6a259396b4b9af2f4f594faa8e4dbcf8c6450712848d36fefe0
products:
  - Service Cloud
---

# inactivateConversation() for LWC for Lightning Experience

Suspends the conversation. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

