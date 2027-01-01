---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4099a47d83d67b4cffda44acd4c9bdbefea2c0112c4c184aebe3b174aa8cdaec
title: B2B Commerce | Update Product Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_b2bcomm_updateproductsettings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_b2bcomm_updateproductsettings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a2e4102ea6257a133ff530b71e8db0c609ca2f590260794e650eeb4813ce9da
description: "Updates these fields for one or more product or bundles: category, entitlement policy, pricing, and inclusive pricing (applicable for bundles only). Use this action to efficiently manage product attributes at scale by applying updates across multiple product simultaneously using comma-separated product names, enabling you to quickly adjust pricing strategies, reorganize catalog categories, or modify entitlement policies without manually editing each product individually, saving time and ensuring consisitency across your product catalog. This action requires Commerce Subscriptions."
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2B Commerce | Update Product Settings

Updates these fields for one or more product or bundles: category, entitlement policy, pricing, and inclusive pricing (applicable for bundles only). Use this action to efficiently manage product attributes at scale by applying updates across multiple product simultaneously using comma-separated product names, enabling you to quickly adjust pricing strategies, reorganize catalog categories, or modify entitlement policies without manually editing each product individually, saving time and ensuring consisitency across your product catalog. This action requires Commerce Subscriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d152839e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152839e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d152839e77 d152839e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UpdateProductSettings</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&amp;language=en_US" target="_blank">Agentforce Skills for Merchandising for Commerce</a></td></tr></tbody></table>

#### See Also

- [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US)
- [Agentforce for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_agent.htm&language=en_US)