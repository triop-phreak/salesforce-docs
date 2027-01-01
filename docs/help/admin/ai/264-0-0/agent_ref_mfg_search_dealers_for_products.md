---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f7196811710db9172a76d9b95032e1f889ff0a3f8b49580531329ef57b09ab8
title: Manufacturing | Search Dealers for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mfg_search_dealers_for_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_search_dealers_for_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c596a94eb78ce7a108e195279c9e52150601785b0f00c77585a4bb0630a6948e
description: Gets the dealer product searchable field records based on location and user specified search criteria and filters the records to find dealers that offer user requested products in a service territory. Requires City and Postal Code inputs from the user utterance to filter the Dealer Product Searchable Field records.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manufacturing | Search Dealers for Products

Gets the dealer product searchable field records based on location and user specified search criteria and filters the records to find dealers that offer user requested products in a service territory. Requires City and Postal Code inputs from the user utterance to filter the Dealer Product Searchable Field records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173544e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d173544e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SrchDealForProdts</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>