---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b53233bea3765a1aeb6b08accc7ec70f68a1dcd8c61415417dc087d8f4a8fef
title: Net Zero Cloud | Manage Sustainability Task Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_nzc_get_manage_sustainability_task_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_get_manage_sustainability_task_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5793aa084544f9ce00c28324177844ef6d6c90e00e1d1997821044499910be81
description: Manage a sustainability task group by sending follow-up emails to stakeholders with incomplete tasks in an existing sustainability task group. Improve stakeholder engagement and completion rates for environmental, social, and governance (ESG) data collection.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Net Zero Cloud | Manage Sustainability Task Group

Manage a sustainability task group by sending follow-up emails to stakeholders with incomplete tasks in an existing sustainability task group. Improve stakeholder engagement and completion rates for environmental, social, and governance (ESG) data collection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero add-on license. Requires each user to have the Agentforce for Net Zero add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d33241e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33241e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33241e70 d33241e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">ManageSustainabilityTaskGroup</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_data_collection_agent.htm&amp;language=en_US" target="_blank">Agentforce for Data Collection Agent</a></td></tr></tbody></table>

## Guidelines and Considerations

- The product is only available in English.
- All calls are currently sent to OpenAI models.
- Data Cloud One isn't supported.
- Row-level access control isn't enforced for Data 360.