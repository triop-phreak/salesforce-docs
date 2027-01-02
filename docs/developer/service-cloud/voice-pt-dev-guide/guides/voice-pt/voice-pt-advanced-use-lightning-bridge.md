---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9d063d65cc46209d444d83caf7eab70473346c1fbb13a15d82c9b99bfa33604
title: Use the Lightning Message Service Bridge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-use-lightning-bridge.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-use-lightning-bridge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a71b0c3cc516573361892ec7ffe82fddb8c27afcac762f6e8edd61a2085cbc
products:
  - Service Cloud Voice
---

# Use the Lightning Message Service Bridge

Use the Lightning Message Service Bridge component to enable communication between the telephony system and other Lightning components.

To use the Lightning Message Service (LMS) channel in your contact center, create a Lightning component using Aura or a [Lightning Web Component](https://developer.salesforce.com/docs/component-library/documentation/en/lwc) that serves as the bridge component. This component supports communication between the connector and other Lightning components on the page.

## Using Aura

-   It must implement the Aura interface `service_cloud_voice:messageBridge`.
-   It must reference the LMS channel you defined with namespace.
-   It must implement the `publishMessage` method to publish connector messages to the channel.
-   It must call the handleMessage [Action handler](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_attr_types_aura_action.htm) to send messages to the connector.
-   It must not have any UI markups.

.cmp example:

```html
<aura:component implements="service_cloud_voice:messageBridge">
  <lightning:messageChannel type="{your_namespace}__{LMS_channel_name}__c" aura:id="sampleMessageChannel" onMessage="{!c.handleMessage}"/>
</aura:component>
```

Controller.js sample:

```javascript
({
    publishMessage : function(component, event, helper) {
        var message = event.getParam('arguments').message;
        component.find('sampleMessageChannel').publish({ source : 'CONNECTOR', payload:message});
    },
    
    handleMessage: function(cmp, message, helper) { 
        var messageWrapper = message.getParams();
        if(messageWrapper.source != 'CONNECTOR') {
            cmp.get("v.handleMessage")(messageWrapper.payload);
        }
    }
})
```

## Using Lightning Web Components (LWC)

-   There’s no interface equivalent in LWC.
-   It must reference the LMS channel you defined without a namespace.
-   It must expose the `publishMessage` API to publish messages to the channel.
-   It must expose a [handleMessage](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reactivity_public) attribute and use that as a callback to send messages to the connector.
-   It must not have any UI markups.

.js example:

```javascript
import { LightningElement, track, wire, api } from 'lwc';
import { publish, subscribe, APPLICATION_SCOPE, MessageContext } from 'lightning/messageService';
import SAMPLEMC from "@salesforce/messageChannel/{LMS_channel_name}__c";

export default class Lms_LWC extends LightningElement {
    @wire(MessageContext)
    messageContext;

    @api handleMessage;
     
    constructor() {
        super();
    }

    connectedCallback() {
        subscribe(this.messageContext, 
            SAMPLEMC, 
            (message) => {
                if(message.source != 'CONNECTOR'){
                    this.handleMessage(message.payload);
                }
            },
            {scope: APPLICATION_SCOPE}
        );
    }

    @api
    publishMessage(message) {
        publish(this.messageContext, SAMPLEMC,  { source : 'CONNECTOR', payload:message});
    }
}
```

**note:** -   To avoid echo, a source property is inserted during message publishing. When a message from the connector is published to the channel, it’s filtered out and not sent back. The source property won't be needed if the communication is one-way.
-   The connector starts receiving messages sent from the message bridge after the connector is fully initialized.

## Configure the Contact Center to Use the Message Bridge Component

After creating the component, configure the contact center to use it.

**Using the ConversationVendorInfo setup entity (for Production)**: In a production environment, specify the message bridge component’s fully qualified name (FQN) in the [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) record from the same managed package that has the actual Lightning component. When a Salesforce admin imports an XML file to create a contact center, it references the [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) to read the message bridge component name and configure the contact center custom settings automatically.

**Using CallCenter Metadata API (for Local Testing)**: Add the message bridge component FQN to the contact center’s custom settings for testing. This can be done using the[CallCenter Metadata type](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_callcenter.htm). Set the **messageBridgeComponentFqn** value in the Metadata file to the fully qualified name of your bridge component. For an example:

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<CallCenter xmlns="http://soap.sforce.com/2006/04/metadata">
...
  <customSettings>{&quot;messageBridgeComponentFqn&quot;:&quot;xtelephony:lwcBridge&quot;,&quot;reqTimeout&quot;:&quot;5000&quot;,&quot;reqCallCenterType&quot;:&quot;SCVBYOT&quot;,*scvVendorLoginUrl&quot;:&quot;https://YOUR_SERVER_LOGIN_URL&quot;*,&quot;reqStandbyUrl&quot;:&quot;https://domain:port/softphone&quot;,&quot;reqSoftphoneHeight&quot;:&quot;300&quot;,&quot;reqUseApi&quot;:&quot;true&quot;,&quot;reqSoftphoneWidth&quot;:&quot;500&quot;,&quot;reqSalesforceCompatibilityMode&quot;:&quot;Lightning&quot;}</customSettings>
...
</CallCenter>
```

## Test Your Bridge Component

You can test the bridge component using the Messages section of the Voice Call Simulator. To learn more, see [Test Your Implementation with the Voice Call Simulator](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-test-implementation.md).

## Limitations

See [Lightning Message Service Limitations](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/message_channel_considerations.htm).

