---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d3c7b965c4f0801bf717411e00a0c02c908400a0e9b1cc1c0c6fd76c02e84b
title: Lightning Web Component Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_web_component_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_web_component_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ba4e5bdc23a17f333d6723551545ecfc0753675553b3ca46d3b3e20c817dca
description: Lightning web component (LWC) actions are custom quick actions that invoke a Lightning web component. They support JavaScript and provide a secure way to build client-side functionality. LWC actions are supported only on record pages in Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning Web Component Actions

Lightning web component (LWC) actions are custom quick actions that invoke a Lightning web component. They support JavaScript and provide a secure way to build client-side functionality. LWC actions are supported only on record pages in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can add LWC actions to a record’s page layout using Dynamic Actions in the Lightning App Builder. If you have LWC actions in your org, you can find them in the Lightning Actions category in the page layout editor’s palette.

For a component to work as an LWC action, it must be configured for that purpose and implement either the `Action` or `ScreenAction` target. For more information, see [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_config_for_quick_actions) in the Lightning Web Components Developer Guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Lightning Web Component actions don't work on external objects because those objects are built on the Aura framework.

- **[Create a Lightning Web Component Action](https://help.salesforce.com/s/articleView?id=platform.lightning_web_component_actions_create.htm&release=264.0.0&type=5)**  
    Creating a Lightning web component (LWC) action is similar to creating a regular quick action, and you do it in the same place in Setup for most supported objects. All you need is an LWC in your org for the quick action to trigger.

#### See Also

- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&release=264.0.0&type=5 "In Lightning Experience, actions appear in the Global Actions menu in the header, on related lists, and on list view items. Actions also appear on a record page, in one of several places depending on the action’s type.")
- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")