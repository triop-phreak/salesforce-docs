---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 160a3b24882e98479a9d031aa7e7396605485fccc4921f1d98b790b6c6aaab87
title: Marketing | Manage Marketing Planning Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mktg_pln_manage_marketing_planning_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mktg_pln_manage_marketing_planning_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43e2f8ff0db0f4cb542f960dcc86b1dfa6127530bdb747ee4775c2a388a2dd50
description: Creates marketing programs and goals and places them in a planning hierarchy. It creates each record at the hierarchy group and level that the user names. It links new records to the parent programs or goals in the request, and confirms each record as it goes.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Manage Marketing Planning Records

Creates marketing programs and goals and places them in a planning hierarchy. It creates each record at the hierarchy group and level that the user names. It links new records to the parent programs or goals in the request, and confirms each record as it goes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud Next <strong>Advanced</strong> Edition and and the Agentforce for Marketing add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119210e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119210e67 ">To use this action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119210e67 ">Marketing Planning and Operations Agent User permission set group</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d119210e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">ManageMarketingPlanningRecords</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_agent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up the Marketing Planning and Operations Agent</a></td></tr></tbody></table>

## Guidelines and Considerations

- The action creates records only. It doesn't edit, delete, or re-parent records that exist.
- The action creates up to 20 records in a hierarchy from a single request.
- The action creates records only at the levels where the user is an allowed creator. A level, such as Objective, Initiative, Program, or Plan, is a scope of ownership within a hierarchy group. Allowed-creator access can be narrower than the user's assigned permissions.
- The action links a new record to an existing program or goal as it creates the record. It doesn't change the links on a record that exists.
- The action finds an existing program or goal with the Query Records action before it links a new record to it.
- The action requires at least one active hierarchy group. If no active hierarchy group exists, the action doesn't create or place records.