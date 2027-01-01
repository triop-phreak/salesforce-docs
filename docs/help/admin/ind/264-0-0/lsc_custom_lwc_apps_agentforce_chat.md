---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41b886b68faf96aff73cd46887503bf87e14881fca9a708f8fc0e45e49a35a6f
title: Custom Lightning Web Components in the Agentforce Chat Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_agentforce_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_agentforce_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74abf64ab80872a694c9af097718a1ea6e2c1789577b427f9c9564161e3e6de4
description: Show custom Lightning Web Components as agent action responses in the Agentforce chat window on the Life Sciences Cloud mobile app. On the mobile app, components receive parameters differently than on the desktop site, so your LWC code must handle both patterns.
products:
  - Life Sciences
release: "264"
---
# Custom Lightning Web Components in the Agentforce Chat Window

Show custom Lightning Web Components as agent action responses in the Agentforce chat window on the Life Sciences Cloud mobile app. On the mobile app, components receive parameters differently than on the desktop site, so your LWC code must handle both patterns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Before you configure a custom LWC renderer, make sure that your Agentforce agent action output is set to an Apex class instance. The custom Lightning type wraps the Apex class schema and can't override a non-Apex output type.

The Life Sciences Cloud mobile app supports rendering custom LWCs in the Agentforce chat window. To configure the custom Lightning type bundle for mobile, including the `lightningMobileGenAi` channel directory and required form factors, see [Custom Lightning Types in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_clt_mobile.htm&type=5&language=en_US). For a full example of creating a custom Lightning type bundle, see [Example: Create Custom UI with an Editor and Renderer Override](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-example-full-editor-renderer.html).

## LWC Metadata Requirements for Mobile

To support the Agentforce chat window on the mobile app, make sure your LWC `js-meta.xml` file includes both of the following targets:

- `lightning__AgentforceOutput`
- `lightning__UrlAddressable` — required for Lightning Mobile Runtime navigation

In the `targetConfig` for `lightning__AgentforceOutput`, include supported form factors for both desktop and mobile:

```
<supportedFormFactors>
    <supportedFormFactor type="Large"/>
    <supportedFormFactor type="Small"/>
</supportedFormFactors>
```

## How Parameters Are Passed on the Mobile App

On the desktop site, Agentforce passes Apex class attributes to the LWC through an `@api value` getter and setter. Parameter names match the Apex class attributes directly.

On the Life Sciences Cloud mobile app, the component loads through Lightning Mobile Runtime by using page reference navigation. Parameters arrive through the `CurrentPageReference` wire adapter in the page reference state object. The mobile app prefixes each parameter name with `c__`. For example, an Apex attribute named `metrics` arrives as `c__metrics`. See [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html).

The mobile app also passes a `c__channel` parameter with a value of `Mobile`. Use this value to determine which parameter-passing pattern to apply when you build a component that works on both the desktop site and the mobile app.

## Example: Handle Both Desktop and Mobile Parameters

This example shows how a single component handles parameters from the desktop site and the mobile app.

```
import { LightningElement, api, wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

export default class MyAgentComponent extends LightningElement {
    _value;

    // Desktop
    @api
    get value() {
        return this._value;
    }
    set value(newValue) {
        if (!newValue) { return; }
        this._value = newValue;
        this.processData();
    }

    // Mobile
    @wire(CurrentPageReference)
    handlePageReference(pageRef) {
        if (!pageRef?.state) { return; }
        if (pageRef.state.c__channel === 'Mobile') {
            this._value = pageRef.state.c__metrics;
            this.processData();
        }
    }

    processData() {
        // Parse and render the data
    }
}
```

- **[Activate the Custom Lightning Type for Agentforce Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_agentforce_chat_activate.htm&release=264.0.0&type=5)**  
    After you deploy your custom Lightning type bundle and Lightning Web Components (LWC), update the agent action to use the custom type. This update makes sure that the component renders in the Agentforce chat window on the mobile app.

#### See Also

- [Example: Create Custom UI with an Editor and Renderer Override](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-example-full-editor-renderer.html)
- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html)