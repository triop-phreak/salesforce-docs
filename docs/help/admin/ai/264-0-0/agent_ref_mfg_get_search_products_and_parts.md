---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b4756ab1852f78a1e56eb0d7b319ba456cabdea6ebbde587248bc5713cfacaa
title: Manufacturing | Search Product And Parts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mfg_get_search_products_and_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_search_products_and_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77caa75baf78318b92bde6306e7c20babaece348833687284760befb0ee5d4a7
description: Gets products and associated parts or accessories based on inputs that define the search parameters, including the text-based query string or the base product ID, while using boolean flags to distinguish between text searches and product-related component searches. Provides a list of matching products with their respective pricing, or prompts users for more specific search queries.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manufacturing | Search Product And Parts

Gets products and associated parts or accessories based on inputs that define the search parameters, including the text-based query string or the base product ID, while using boolean flags to distinguish between text searches and product-related component searches. Provides a list of matching products with their respective pricing, or prompts users for more specific search queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29557e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29557e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SrchPrdctAndParts</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>