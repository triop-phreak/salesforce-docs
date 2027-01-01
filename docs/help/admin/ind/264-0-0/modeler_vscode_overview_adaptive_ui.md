---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 654003ae026babc113c7004df972c626a8d68eaebdb81c7ee1aeda34a8b9d361
title: Adaptive UI in the Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_overview_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_overview_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e3789500ac9e80882f0bf3e8cfae9ecca5b748fdecb50ff14c8948fb4472cf3
description: Configure and customize Adaptive UI components and mobile processes for the Consumer Goods Cloud mobile app on iOS and Android tablets using VS Code Based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Adaptive UI in the Consumer Goods Cloud Mobile App

Configure and customize Adaptive UI components and mobile processes for the Consumer Goods Cloud mobile app on iOS and Android tablets using VS Code Based Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Adaptive UI provides a modern mobile experience for the Salesforce Consumer Goods Cloud mobile app on iOS and Android. It features the Your Day page, flexible card layouts with collapsible sections, an Agentforce AI sidebar, Customer 360 views, and a guided flow for navigating visit activities.

To make sure that everything works smoothly, the framework uses a dedicated Adaptive UI Activation Manager (`UxManager`). This manager decides at run time whether to show the classic UI or the Adaptive UI for each page, maintaining backward compatibility.

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_adaptive_ui_prereq.htm&release=264.0.0&type=5)**  
    Review the system requirements to enable the Adaptive UI.
- **[Enable the Adaptive UI Experience](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_enable_adaptive_ui.htm&release=264.0.0&type=5)**  
    To enable Adaptive UI, configure user permissions, turn on framework features, and update custom process contracts to support the new UI descriptions.
- **[Considerations and Validations](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_considerations_adaptive_ui.htm&release=264.0.0&type=5)**  
    Understand how the Adaptive UI framework handles permission gaps and fallback behaviors to maintain seamless mobile app execution.