---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4555306424976273b89090452742d5e4ce72b05368f3fb1cd7e4405b6030509a
title: sendMessagingComponent() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-sendmessagingcomponent-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-sendmessagingcomponent-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4bb5d633c27cf37efe7c5abf46db829f0975f4e007076a452557a078e10f995
products:
  - Service Cloud
---

# sendMessagingComponent() for LWC for Lightning Experience

Sends a new message with a specified messaging component on behalf of the service rep. You can also use this method to send a text message. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|
|messageType|String|The message component type to send on behalf of the service rep. For example, `StaticContentMessage`. See [Message Types and Message Format Types](https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-format-types.html).|
|nameOrId|String|The name or ID of the messaging component to send on behalf of the service rep.|
|text|String|Optional. The message to the end user. For example: `This is a sample message.`|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

## Sample Code

This example sends a static content message on behalf of the service rep.

```javascript

import { LightningElement, api } from 'lwc';
import { sendMessagingComponent } from 'lightning/conversationToolkitApi';

export default class MyComponent extends LightningElement {
    @api recordId;

    async handleButtonClick(event) {
        const result = await setMessagingComponent(
            this.recordId, {
                messageType: "StaticContentMessage",
                nameOrId: "1mdxx0000000001AAA"
            });
        console.log(result);
    }
}

```

