---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60a1f97bc76ec72b4b932c49d7c3e04e88c7e37eeb4c2f98a4ed6079bd7b1a46
title: Automotive | Search Product And Parts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_auto_srch_prodts_and_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_srch_prodts_and_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9607fc15e0ece07e6088f0a29e23405580fb056bfef22d7ef327879b39d4a955
description: Gets products and associated parts or accessories based on inputs that define the search parameters, including the text-based query string or the base product ID, while using boolean flags to distinguish between text searches and product-related component searches. Provides a list of matching products with their respective pricing, or prompts users for more specific search queries.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Automotive | Search Product And Parts

Gets products and associated parts or accessories based on inputs that define the search parameters, including the text-based query string or the base product ID, while using boolean flags to distinguish between text searches and product-related component searches. Provides a list of matching products with their respective pricing, or prompts users for more specific search queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d101056e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101056e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d101056e70 d101056e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SrchPrdctAndParts</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>