---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e67bdeb18d468812bb52a0e16141527eedb68a9ce71977d0622993d028bc310
title: Cancel an Asynchronous Request in a Flow Local Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-cancel-async-request.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-cancel-async-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 537e2193d5ae32d1cebaaee211e81b379bde5c608b9b20b36b04b7b84d01df0a
products:
  - Salesforce Platform
---
# Cancel an Asynchronous Request in a Flow Local Action

If an asynchronous request times out, the flow executes the local action's fault connector and sets the error message to `$Flow.FaultMessage`. However, the original request isn't automatically canceled. To abort an asynchronous request, use the `cancelToken` parameter available in the `invoke()` method.

**note:** By default, requests time out after 120 seconds.

## Example

In this local action component class, the `invoke()` method returns a Promise. When the method has done all it needs to do, it fulfills the Promise and control returns to the flow.

- If the request is successful, the method uses `resolve()` to execute the next element in the flow after this action.
- If the request isn't successful, it uses `reject()` to execute the local action’s fault connector and sets `$Flow.FaultMessage`.
- If the request takes too long, it uses `cancelToken.promise.then` to abort the request.

```
import { api, LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class ShowToastExampleComponent extends LightningElement {
   @api toastTitle;
   @api toastMessage;


   @api invoke(cancelToken) {
       return new Promise((resolve, reject) => {


           // If the Promise times out, abort the request and
           // pass set $Flow.FaultMessage to "Request timed out"
           cancelToken.promise.then(error => {
// Here is where you can clean up ongoing async requests and customize the fault message in the event of a timeout
               reject(new Error("Request timed out."));
           });

           // Do your asynchronous work and call resolve() or reject("Custom error message") when finished.
           resolve();
       });
   }
```

**See Also**

- [Component Reference: `lightning:availableForFlowActions` Interface](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-available-for-flow-actions)
- [Lightning Aura Components Dev Guide: Configure the Client-Side Controller for a Flow Local Action](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_flow_actions_controller.htm)
