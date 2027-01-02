---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37cc7260058061e9efce54727af2d5065d36b70cb99f5e9ef2566d6e4e542a63
title: setMessagingComponent() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-setmessagingcomponent-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setmessagingcomponent-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09fe41de7d046c3cb3805e78017154962c8ca0c2f8c5aa25512246ef9412827b
products:
  - Service Cloud
---

# setMessagingComponent() for LWC for Lightning Experience

Inserts a specified messaging component into the service rep’s text box. You can also use this method to insert text into the service rep’s text box. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|
|messageType|String|The message component type to place in the service rep’s text box. For example, StaticContentMessage. See [Message Types and Message Format Types](https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-format-types.html).|
|nameOrId|String|The name or ID of the messaging component to place in the service rep’s text box.|
|text|String|Optional. The message to the end user. For example: `This is a sample message.`|
|setAtCursor|Boolean|Optional. Indicates whether to insert the message at the current cursor location. If `false`, the message overwrites any existing text. Default value is `false`.|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

## Sample Code

This example inserts a static content message into the service rep’s text box.

```javascript

import { LightningElement, api } from 'lwc';
import { setMessagingComponent } from 'lightning/conversationToolkitApi';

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

