---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86b8171327662ac09b4d5ec5a33e9aaa0aceb6134c8ba0961cab77930cc7f8f2
title: Service | Create a Sales Contact Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_create_sales_contact_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_sales_contact_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c928786d3336b160d6a8ab2f668bfe4d4a8a0d79f428bd1facf570fbacf37643
description: Searches for a contact record that matches the information provided by a prospect during a web inquiry. If one doesn’t exist, a new contact record is created using the information provided.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Service | Create a Sales Contact Record

Searches for a contact record that matches the information provided by a prospect during a web inquiry. If one doesn’t exist, a new contact record is created using the information provided.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d53812e104">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53812e107">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d53812e104 d53812e107 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateSalesContactRecord</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateSalesLeadRecord</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- This action isn’t included in any subagent. To use it, add it to the Sales Record Creation subagent and remove the existing Create a Sales Lead Record action.
- A contact record is only created if the agent is able to successfully collect all of the specified fields. If a required field is missing, lead creation will fail.
- Avoid asking for more than five fields of information.
- To add or remove specific record fields when creating a contact, update the instructions in the Create a Sales Record subagent and the Create a Sales Contact Record flow to include only your desired fields.