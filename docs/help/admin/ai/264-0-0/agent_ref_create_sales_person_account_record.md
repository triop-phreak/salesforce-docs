---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ebf476933a82f9e56527f61e9cd07b835a13b1990fd952858f34adf533678c
title: Service | Create a Sales Person Account Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_create_sales_person_account_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_sales_person_account_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19346184c71cba91094842795a9fdf2920eddf96cece11d49b5c60925adfca52
description: Searches for a person account record that matches the information provided by a prospect during a web inquiry. If one doesn’t exist, a new person account record is created using the information provided.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Service | Create a Sales Person Account Record

Searches for a person account record that matches the information provided by a prospect during a web inquiry. If one doesn’t exist, a new person account record is created using the information provided.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d236271e73">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236271e76">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d236271e73 d236271e76 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateSalesPersonAccountRecord</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateSalesLeadRecord</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- This action isn’t included in any subagent. To use it, add it to the Sales Record Creation subagent and remove the existing Create a Sales Lead Record action.
- A contact record is only created if the agent is able to successfully collect all of the specified fields. If a required field is missing, lead creation will fail.
- Avoid asking for more than five fields of information.
- To add or remove specific record fields when creating a contact, update the instructions in the Create a Sales Record subagent and the Create a Sales Contact Record flow to include only your desired fields.