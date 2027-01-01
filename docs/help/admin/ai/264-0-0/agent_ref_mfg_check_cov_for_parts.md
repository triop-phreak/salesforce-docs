---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 113eae6d91f4f220fe42f62276ba011d51940c99a315427d043292b63dd31eb7
title: Manufacturing | ​Check Coverage for Parts​​
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mfg_check_cov_for_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_cov_for_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7101bf85ea8b6463f8b81560575f7f3296ef271b5e2454d8a234047eb12f5826
description: Validates and retrieves serializable parts within an asset's hierarchy. If none are found, retrieves the non-serializable parts with matching names covered by the main or the root asset's warranty terms and checks the coverage of the same.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manufacturing | ​Check Coverage for Parts​​

Validates and retrieves serializable parts within an asset's hierarchy. If none are found, retrieves the non-serializable parts with matching names covered by the main or the root asset's warranty terms and checks the coverage of the same.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132112e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d132112e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CheckCoverageForParts</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>