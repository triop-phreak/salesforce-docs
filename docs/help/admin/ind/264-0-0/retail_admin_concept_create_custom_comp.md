---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f908d80c9a0bec239c08d4bc39f361c9619cc5b866452f2b4d4b4e3e997df7
title: Create a Custom Component for a Component Task (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_concept_create_custom_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_create_custom_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4368bc7cfd12ff4607e392dc9d8df83ba315a9d23f297f7e5728b701cd1ffd70
description: Create a Lightning component and ensure that the component has the lightning:isUrlAddressable interface.
products:
  - Consumer Goods
release: "264"
---
# Create a Custom Component for a Component Task (Base Model)

Create a Lightning component and ensure that the component has the lightning:isUrlAddressable interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The assessment task Id and visit Id of a task are used to define a [pageReference](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm) object, which is retrieved during initialization of the component and on pageReference updates. If your org has a [namespace](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/namespaces_creating.htm) prefix set, use it to fetch the visit Id and the assessment task Id from the state parameter; otherwise use the default namespace c. Here’s an example of a component using the default namespace c.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Ensure that the new Lightning component updates the assessment task status of a visit.

\\

Change the Task Status

The status of tasks that use custom components can be changed in two ways. One way is to request the runtime application to change the status. Alternatively, if the component status is changed, the runtime application is updated with the status change. In changing the task status, two Lightning message channels are introduced:

- lightning\_\_industries\_componentTaskInput
- lightning\_\_industries\_componentTaskOutput

Let’s take a look at how these approaches work.

Approach-1: When the custom component sends a request to the runtime application to update status.

Publish a message through componentTaskInput Lightning message channel with the following structure:

```
var message = {
assessmentTaskId: "0x00",
requestedStatus: "InProgress",
};
```

After the status is changed, a success message is published in the componentTaskOutput lightning message channel with following structure:

```
outputObject = {
assessmentTaskId: "0x000",
result: "Success"
}
```

This transaction can fail and a failure output object is returned. The transactions can fail for several reasons:

- The componentTaskInput lightning message channel structure isn’t correct.
- The requested assessment task status isn’t a valid status. The valid statuses are NotStarted, InProgress, and Completed.
- The assessment task record Id is invalid.
- Task status update failed.

Here’s the output object structure in this case:

```
outputObject = {
assessmentTaskId: "0x000",
result: "Failure"
errorMessage: “Respective error message”
}
```

Approach-2: When the status is changed and the runtime application is updated.

After the status is updated, publish a message through componentTaskInput lightning message channel with the following structure:

```
var message = {
assessmentTaskId: "0x000",
updatedStatus: "InProgress",
};
```

When the status is changed in the application, a success message is published in the componentTaskOutput lightning message channel with this structure:

```
outputObject = {
assessmentTaskId: "0x000",
result: "Success"
}
```

This transaction can fail, and a failure output object is returned. The transactions can fail for these reasons:

- The componentTaskInput lightning message channel structure isn’t correct.
- The updated assessment task status isn’t a valid status.
- The assessment task record Id is invalid.

Here’s the output object structure in this case:

```
outputObject = {
assessmentTaskId: "0x000",
result: "Failure"
errorMessage: “Respective error message”
}
```

Here’s a sample component that notifies the framework to update the status:

myAura.cmp

```

<aura:component implements="lightning:isUrlAddressable">
   <aura:attribute name="assessmentTaskId" type="String"/>
   <aura:attribute name="visitId" type="String"/>

   <aura:handler name="init" value="{!this}" action="{!c.onPageReferenceChanged}"/>
   <aura:handler name="change" value="{!v.pageReference}" action="{!c.onPageReferenceChanged}"/>

   <c:myLWC assessmentTaskId="{!v.assessmentTaskId}" visitId="{!v.visitId}">
   </c:myLWC>
</aura:component>
```

myAuraController.js

```

({
   onPageReferenceChanged: function(cmp, event, helper) {
       var assessmentTaskId = cmp.get("v.pageReference").state.c__assessmentTaskId;
       var visitId = cmp.get("v.pageReference").state.c__visitId;
       cmp.set("v.assessmentTaskId",assessmentTaskId);
       cmp.set("v.visitId",visitId);
   },
})
```

myLWC.html

```
<template>
 <div class="slds-grid slds-grid_vertical">
   <div class="slds-col slds-p-top_large">
     <button class="slds-button slds-button_brand slds-align_absolute-center slds-size_1-of-1"   onclick={handleClickProgress}>Change Status to Progress</button>
   </div>
   <div class="slds-col slds-p-top_large">
     <button class="slds-button slds-button_brand slds-align_absolute-center slds-size_1-of-1" onclick={handleClickCompleted}>Change Status to Completed</button>
   </div>
 </div>
</template>
```

myLWC.js

```
import { LightningElement, api } from 'lwc';
import { APPLICATION_SCOPE, createMessageContext, publish, subscribe, unsubscribe } from 'lightning/messageService';
import { ShowToastEvent } from 'lightning/platformShowToastEvent'
import inputChannel from '@salesforce/messageChannel/lightning__industries_componentTaskInput';
import outputChannel from '@salesforce/messageChannel/lightning__industries_componentTaskOutput';
export default class myLWC extends LightningElement {
 @api assessmentTaskId;
 @api visitId;
 messageContext = createMessageContext();
 outputSubscription = null;

 handleClickProgress() {
   this.changeStatus("InProgress");
 }

 handleClickCompleted() {
   this.changeStatus("Completed");
 }

 changeStatus(status) {
   var message = {
     assessmentTaskId: this.assessmentTaskId,
     requestedStatus: status,
     };
   publish(this.messageContext, inputChannel, message);
 }

 connectedCallback() {
   this.subscribeOutputChannel();
 }

 disconnectedCallback() {
   unsubscribe(this.outputSubscription);
   this.outputSubscription = null;
 }

 subscribeOutputChannel() {
   if (this.subscription) {
     return;
   }
   this.outputSubscription = subscribe(
     this.messageContext,
     outputChannel,
     (message) => this.handleOutputMessage(message),
     { scope: APPLICATION_SCOPE }
   );
 }

 handleOutputMessage(message) {
   // Check if the response message is meant for the current task.
   if(message.assessmentTaskId !== this.assessmentTaskId)return;
   if(message.result === "Success") {
     this.showToast("Success","Status updated","success");
   } else if(message.result === "Failure") {
     this.showToast("Failure",message.errorMessage,"error");
   }
 }


 showToast(title, message, variant) {
   const event = new ShowToastEvent({
       title,
       message,
       variant
   });
   this.dispatchEvent(event);
 }
}
m
```

#### See Also

- [Is Url Addressable](https://developer.salesforce.com/docs/component-library/bundle/lightning:isUrlAddressable/documentation)