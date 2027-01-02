---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eab8119082d5df58c2a30f584c66345992a505ea3503c7d487a8c47b39bc9504
title: Create Flow Local Actions using Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-local-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-local-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a9a4ff8b1d14c64573fce5ae9a2b91d7e9bff8d0916e3f65d2c04df77c0a755
products:
  - Salesforce Platform
---
# Create Flow Local Actions using Lightning Web Components

To execute client-side logic in your flow, build or modify custom Lightning web components to use as local actions in flows. For example, get data from third-party systems without going through the Salesforce server, or open a URL in another browser tab. After you configure the component’s meta XML, and JavaScript code, it’s available in Flow Builder as a Core Action element.

**note:** - Lightning web components in flows must comply with [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html) restrictions.
- Flows that include Lightning web components are supported only in [Lightning runtime](https://help.salesforce.com/s/articleView?id=flow_distribute_runtime.htm&language=en_US).
- Lightning web components require a browser context to run, so flow local action components are supported only in screen flows.

## Example

Here’s a sample `ShowToastExampleComponent` component and JavaScript class, which triggers an alert that displays a toast message on screen before navigating to the next flow screen. In Flow Builder, local actions are available from the Core Action element.

**tip:** Use the `lightning/toast` module instead to display a toast notification on LWR sites. For more information, check out [Component Reference: Toast](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast).

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
   <apiVersion>63.0</apiVersion>
   <isExposed>true</isExposed>
   <targets>
       <target>lightning__FlowAction</target>
   </targets>
   <targetConfigs>
       <targetConfig targets="lightning__FlowAction">
           <property name="toastTitle" type="String" label="Toast title to display" />
           <property name="toastMessage" type="String" label="Toast message to display" />
       </targetConfig>
   </targetConfigs>
</LightningComponentBundle>
```

```
<template>
   Local action templates should be blank.
</template>
```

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
