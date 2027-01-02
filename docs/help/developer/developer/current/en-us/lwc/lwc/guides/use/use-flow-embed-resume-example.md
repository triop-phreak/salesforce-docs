---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 932961df00a29992a083bce9bafec9539559cdeebee46c8e52643d0d3e675d15
title: Resume a Flow Interview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-embed-resume-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-embed-resume-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58da6582fc096dfe199290f13c34ca57a14ba72324b66b5c5cedaf76606ec40a
products:
  - Salesforce Platform
---
# Resume a Flow Interview

You can customize how and where users can resume their interviews by embedding the `lightning-flow` component in a custom LWC component.

To use this component, build a flow with the Salesforce Flow Builder first. The component includes the navigation buttons Back, Next, Pause, and Finish.

**note:** If your flow has custom Lightning web components or Aura components, then you can’t use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

## Handle Paused Interviews

By default, users can resume interviews that they paused from the Paused Interviews component on their home page. To customize how and where users can resume their interviews, embed the `lightning-flow` component in a custom LWC component and pass the interview ID into the `flow-interview-id` attribute.

This example shows how you can resume an interview, or start a new one. When users click Survey Customer from a contact record, the `lightning-flow` component does one of these actions.

- If the user has any paused interviews for the Survey Customers flow, the `lightning-flow` component resumes the first one.
- If the user doesn’t have any paused interviews for the Survey Customers flow, the `lightning-flow` component starts a new one.


```html
<!-- myComponent.html -->
<template>
  <lightning-flow flow-api-name={flowName} flow-interview-id={pausedInterviewId}>
  </lightning-flow>
</template>
```

## Example: Use Apex to Resume or Start a New Interview

This Apex controller gets a list of paused interviews by performing a SOQL query. The query returns a null value if there are no paused interviews, and then the component starts a new interview. If the query returns at least one interview, the component resumes the first interview in that list.

```apex
// InterviewsController.apex
public class InterviewsController {
    @AuraEnabled(cacheable=true)
    public static String getPausedId() {
        // Get the ID of the running user.
        String currentUser = UserInfo.getUserId();
        // Find all of that user’s paused interviews for the Survey customers flow.
        List<FlowInterview> interviews =
             [ SELECT Id FROM FlowInterview WHERE CreatedById = :currentUser AND
                 InterviewLabel LIKE '%Survey customers%'];
        if (interviews == null || interviews.isEmpty()) {
            return null; // early out
        }
        // Return the ID for the first interview in the list.
        return interviews.get(0).Id;
    }
}
```

If the Apex controller returns an interview ID, the `pausedInterviewId` passes to the `flow-interview-id` attribute. If the Apex controller returns a null interview ID, the component starts a new interview by passing the flow name to the `flow-api-name` attribute.

```javascript
// myComponent.js
import { LightningElement, wire } from "lwc";
import getPausedId from "@salesforce/apex/InterviewsController.getPausedId";

export default class MyComponent extends LightningElement {
  flowName;
  pausedInterviewId;

  @wire(getPausedId)
  getPausedInterviewId({ error, data }) {
    if (error) {
      // start a new interview since no interview id was returned.
      this.flowName = "Survey_customers";
    } else if (data) {
      // resume the flow with the returned interview id.
      this.pausedInterviewId = data;
    }
  }
}
```
