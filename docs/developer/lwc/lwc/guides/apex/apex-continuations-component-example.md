---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 747593dd63c886c3fe082184cac5109e1912b48a6c78544d95861b2f74bc1128
title: Continuation Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-continuations-component-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-continuations-component-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c604fa63258df91f0294740a61efd59e1bfa0caf7c6d02db153ec1dd8e528c7
products:
  - Salesforce Platform
---
# Continuation Example

Here’s the markup for a component that calls a continuation with the wire service and imperatively after you click a button.


```html
<!-- continuationCmp.html -->
<template>
  <lightning-button label="Call Continuation" onclick={callContinuation}> </lightning-button>
  <div>@wire(startRequest) result: {formattedWireResult}</div>
  <div>Imperative result: {formattedImperativeResult}</div>
</template>
```

The HTML contains a button that triggers an imperative call to the continuation. We see more when we look at the JavaScript file next.

Here's the component's JavaScript file.

```javascript
import { LightningElement, wire } from "lwc";
import startRequest from "@salesforce/apexContinuation/SampleContinuationClass.startRequest";
export default class ContinuationComponent extends LightningElement {
  imperativeContinuation = {};

  // Using wire service
  @wire(startRequest)
  wiredContinuation;

  get formattedWireResult() {
    return JSON.stringify(this.wiredContinuation);
  }

  // Imperative Call
  async callContinuation() {
    try {
      this.imperativeContinuation = await startRequest();
      this.error = undefined;
    } catch (error) {
      this.imperativeContinuation = undefined;
      this.error = error;
    }
  }

  get formattedImperativeResult() {
    return JSON.stringify(this.imperativeContinuation);
  }
}
```

This code uses a new import syntax.

```javascript
import startRequest from "@salesforce/apexContinuation/SampleContinuationClass.startRequest";
```

This import statement tells the framework that we're calling an Apex method that can return a continuation. If the `startRequest` Apex method returns a `Continuation` object, the method must be annotated with `@AuraEnabled(continuation=true)`.

The component uses the wire service to call the `startRequest` Apex method. The wire service delegates control flow to the Lightning Web Components engine. When data becomes available from the wire adapter after the continuation executes, the template displays the results. You can use the wire service because `startRequest()` is annotated with `@AuraEnabled(cacheable=true)` in the Apex class.

Since continuations make long-running requests, you might prefer to control when the continuation execution starts by making an imperative call instead of using the wire service. This component uses the wire service and an imperative call. The wire service calls the continuation and caches the result. When you click the button to make the imperative call to the same Apex method, the cached results are returned and displayed in the template.

**See Also**

- [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/lwc/guide/apex-continuations.md)
- [Call Apex Methods](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md)
