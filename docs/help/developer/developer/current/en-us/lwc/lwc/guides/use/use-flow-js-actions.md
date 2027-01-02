---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8074d0be14babf69320d431fda111e270ae26d7a3d8ccf34f5a656d5acca3ddd
title: Configure the Javascript Class for a Flow Local Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-js-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-js-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2025171c138f4300894e707b38faaec5e419422163c45004124779d6c20072b0
products:
  - Salesforce Platform
---
# Configure the Javascript Class for a Flow Local Action

When a component is executed as a flow local action, the flow calls the invoke method in the javascript class. To run the code asynchronously in your client-side component, such as when you're making an XML HTTP request (XHR), return a Promise. When the Promise is fulfilled, control is returned back to the flow.

## Asynchronous Code

When the Promise is resolved, the next element in the flow is executed. When the Promise is rejected or hits the timeout, the flow takes the local action's fault connector and sets the error message to `$Flow.FaultMessage`.

The default error message is `An error occurred when the elementName element tried to execute the c-myComponent component.` To customize the error message in `$Flow.FaultMessage`, return it as a new Error object in the `reject()` call.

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
}
```

**note:** If you’re making callouts to an external server, add the external server to the allowlist in your org and enable or configure CORS in the external server.

## Synchronous Code

When the method finishes, the next element in the flow is executed.

```
import { api, LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ShowToastExampleComponent extends LightningElement {
   @api toastTitle;
   @api toastMessage;


   @api invoke() {
       this.dispatchEvent(new ShowToastEvent({
           title: this.toastTitle,
           message: this.toastMessage,
       }));
   }
}
```

**See Also**

- [Lightning Aura Components Dev Guide: Cancel an Asynchronous Request in a Flow Local Action](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_flow_actions_abort.htm)
- [Lightning Aura Components Dev Guide: Using External JavaScript Libraries](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_libs_platform.htm)
