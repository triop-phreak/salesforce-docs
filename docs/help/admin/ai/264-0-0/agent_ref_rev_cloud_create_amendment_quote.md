---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f562c344b4cb8b28d863c3530ca9c999c17f33373c4df4995c3e4d9c3431902
title: Revenue | Create Amendment Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_rev_cloud_create_amendment_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_create_amendment_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d0c147bcffea08931ea5ca6d88525185ea33c5601a4892a837dfe1249bba58
description: Creates an amendment quote in Revenue Cloud and then generates a related amendment opportunity for an account with active assets. An amendment quote, also known as an add-on quote or a change quote, increases the quantity of assets a customer has purchased or modifies some aspect of those assets.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Create Amendment Quote

Creates an amendment quote in Revenue Cloud and then generates a related amendment opportunity for an account with active assets. An amendment quote, also known as an add-on quote or a change quote, increases the quantity of assets a customer has purchased or modifies some aspect of those assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d115995e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115995e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d115995e67 d115995e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateAmendmentQuote</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Amendment Quote</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue</a></td></tr></tbody></table>

## Guidelines and Considerations

- The agent can only add assets to a new amendment quote. To create an amendment quote for multiple assets, you must specify all the assets that need to be amended in the initial request. However, you can add more assets or products later to the amendment quote through Transaction Line Editor.
- The agent can’t create an amendment quote for an expired asset.