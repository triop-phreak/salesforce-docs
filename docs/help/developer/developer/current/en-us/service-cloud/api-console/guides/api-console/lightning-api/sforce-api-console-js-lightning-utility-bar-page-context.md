---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3d3af6a6fe6b34ad3b904dd79ddce677a4ce525b8aa1d4aae51807403140309
title: Use Page Context in the Utility Bar API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-js-lightning-utility-bar-page-context.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-utility-bar-page-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bdb33a2fddf15fc2cd7e9621638210bee0fe80e4ff080bee0c3002016268d86
products:
  - Service Cloud
---

# Use Page Context in the Utility Bar API

In both Lightning console apps and standard navigation apps, utilities can respond to the context of the current page. For a Lightning web component, use the `CurrentPageReference` wire adapter. For an Aura component, specify `implements="force:hasRecordId"` to access the `recordId` of the record a user is viewing.

## Lightning Web Components (LWC)

The `CurrentPageReference` wire adapter provides the page reference that describes the current page.

```javascript
import { LightningElement, wire } from "lwc";
import { CurrentPageReference } from "lightning/navigation";

export default class UtilityBarRecordExample extends LightningElement {
    recordId;

    @wire(CurrentPageReference)
    wireCurrentPageReference(currentPageReference) {
        if (currentPageReference?.type === "standard__recordPage") {
            this.recordId = currentPageReference.attributes?.recordId;
        } else {
            this.recordId = undefined;
        }
    }
}
```

The component displays the record ID when the utility bar is loaded on a record page.

```html
<template>
    <div class="slds-var-m-around_medium">
        <p lwc:if={recordId}>You are viewing record: {recordId}</p>
    </div>
</template>
```

For more information about working with the page reference, see the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.html).

## Aura Components

This simple component implements `force:hasRecordId` and listens for changes to the record being viewed. When this component is added to a utility bar, it displays the `recordId` of the record currently being viewed.

```html
<aura:component implements="force:hasRecordId,flexipage:availableForAllPageTypes"
access="global">
    <aura:handler name="change" value="{!v.recordId}" action="{!c.onRecordIdChange}"/>
    <div>
            <p>The current recordId is {!v.recordId}.</p>    
    </div>
</aura:component>

```

The component’s controller listens for changes to the `recordId`, and prints the new `recordId` to the developer console upon a change.

```javascript
({
    onRecordIdChange : function(component, event, helper) {
        var newRecordId = component.get("v.recordId");
        console.log(newRecordId);
    }
})


```

This image shows what the component looks like in the utility bar of a Lightning console app.

![A utility bar component that displays the current recordId.](https://developer.salesforce.com/media/api-console/api_console_utility_bar_record_context.png)

