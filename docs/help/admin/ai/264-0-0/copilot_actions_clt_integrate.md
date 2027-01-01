---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb4bec45e73e5f690de03b2a36307c864468bce847b383c24c60ca1c067ae28
title: Integrate a Custom Lightning Type with an Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_clt_integrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_clt_integrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23ca53924ecd59358fe0c80f509d04c46779225b95dcaa863a067fbb11815e75
description: Connect a custom Lightning type to an agent action's input or output to apply your custom user interface.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Integrate a Custom Lightning Type with an Agent Action 

Connect a custom Lightning type to an agent action's input or output to apply your custom user interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

1. Open the agent action that you want to edit.
2. Configure the rendering for the appropriate agent action input or output.
    - For the action's input, edit the **Input Rendering** parameter and select your custom Lightning type.
    - For the action's output, edit the **Output Rendering** parameter and select your custom Lightning type.
3. Save the agent action.

#### See Also

- [Custom Lightning Type Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-examples.html)