---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ea3501483c2de8ae15483bccd127493f72d5b8033fc7d5c52319918e262dc0d
title: getConversationLog() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-getconversationlog-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getconversationlog-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eede7e001697ab4c993f5b84c6be2955f1c1e2c9075d77b3ed82b8915bace307
products:
  - Service Cloud
---

# getConversationLog() for LWC for Lightning Experience

Retrieves the conversation log. This method works only in Lightning console apps.

This method returns up to 200 entries from the point the user scrolled to in the transcript. Rich content from bots, for example, messaging components with a question with choices, are not supported.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|

## Response

Returns a Promise. Success resolves to a `messages` response object. The Promise is rejected if there's an error.

|Name|Type|Description|
|----|----|-----------|
|`messages`|Array of `message` objects.|An array of message objects containing all of the messages from the conversation log.|

## message

The message object containing a single message from the conversation log.

|Name|Type|Description|
|----|----|-----------|
|`content`|String|The text content of a message in the conversation log.|
|`name`|String|The name of the user who sent the message in the conversation log. This name appears exactly as it is displayed in the conversation.|
|`type`|String|The type of message that was received, such as `AGENT` or `END_USER`.|
|`timestamp`|String|The date and time the message was received.|

