---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 670a9d75ef973aaeb1344521b59a9858349d015ea1d46a5077f2ec27537c84ae
title: sendTextMessage() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-sendtextmessage-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-sendtextmessage-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 646d5a77a733650988d9f57da43e89436f2e1b4eecba2dbf27b7aea20019362a
products:
  - Service Cloud
---

# sendTextMessage() for LWC for Lightning Experience

Sends a new text message from the agent to an end user. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|
|`message`|Object|The `message` object with the message to send to the customer.|

## `message`

|Name|Type|Description|
|----|----|-----------|
|`text`|String|The message to the customer. For example: `{ text: "This is a sample message." }`|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

