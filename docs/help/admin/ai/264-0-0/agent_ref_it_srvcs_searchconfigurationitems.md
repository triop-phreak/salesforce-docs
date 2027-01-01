---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfdac0471cdcb600cefd55ddad27fb9c88460a8cb779e882729c5edd9768665c
title: IT Service | Search Configuration Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_searchconfigurationitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_searchconfigurationitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7337580a11900db1f01005dfd37eaf09d17ad4d0d1b3683d41ff0a434582365
description: Searches for configuration items (CIs) in the CMDB based on the user's filter criteria. The action extracts filter values into separate parameters to return the most relevant list of matching CIs and generates a summary of the results.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Search Configuration Items

Searches for configuration items (CIs) in the CMDB based on the user's filter criteria. The action extracts filter values into separate parameters to return the most relevant list of matching CIs and generates a summary of the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the AI Agents for Employees add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d172292e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172292e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d172292e64 d172292e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SearchConfigurationItems</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Search Configuration Items</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>