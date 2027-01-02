---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61e2153311a9ac487fada0aa9d827f1eb984d2bcbb3c7798881f25d0ebb6cce2
title: Configure the Component Markup and Design Resource for a Flow Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-markup-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-markup-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a4a964a3d69b6d141d42c1065b57b765b2e49a104d13342806546c9748ce905
products:
  - Salesforce Platform
---
# Configure the Component Markup and Design Resource for a Flow Action

Make your custom Lightning web components available as flow local actions by targeting `lightning__FlowAction`.

Here’s sample code for a simple “Show Toast” component that sets a couple of attributes and displays a toast message on the screen.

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

When admins reference this component in a flow, they can pass data between the flow and the LWC component. To set an attribute using values from the flow, use the **Set Input Values** tab. To store an attribute’s value in a flow variable, use the **Store Output Values** tab.

**See Also**

- [Component Reference: `lightning:availableForFlowActions` Interface](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-available-for-flow-actions)
- [Lightning Aura Components Dev Guide: Configure the Client-Side Controller for a Flow Local Action](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_flow_actions_controller.htm)
