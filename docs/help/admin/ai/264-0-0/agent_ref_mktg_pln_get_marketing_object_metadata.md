---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c1f6badbf5ee6e744194cd9fbabc6a2b20ba59aca906a48f86871d45f9f6b04
title: Marketing | Get Marketing Object Metadata and Planning Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mktg_pln_get_marketing_object_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mktg_pln_get_marketing_object_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb2c1c9a5fe0b2c4ad3fdcdc9425a4a54e562a1349a533efd27b87480d7e4124
description: Looks up the field-level setup of marketing planning objects and the available planning hierarchies before the agent creates records. It returns the fields that a user can set on a program or goal. It also returns the hierarchy groups, levels, and per-level create access for that user. This action is read-only.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get Marketing Object Metadata and Planning Hierarchy

Looks up the field-level setup of marketing planning objects and the available planning hierarchies before the agent creates records. It returns the fields that a user can set on a program or goal. It also returns the hierarchy groups, levels, and per-level create access for that user. This action is read-only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud Next <strong>Advanced</strong> Edition and and the Agentforce for Marketing add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29817e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29817e67 ">To use this action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29817e67 ">Marketing Planning and Operations Agent User permission set group</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d29817e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetMktObjMetadataPlnHierarchy</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_agent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up the Marketing Planning and Operations Agent</a></td></tr></tbody></table>

## Guidelines and Considerations

- The action is read-only. It doesn't create, update, or delete records.
- The action describes the Marketing Program and Marketing Goal objects by default. It describes up to 20 object names in a single request.
- The action reports each field's view, create, and update access from the signed-in user's field-level security. It returns every field and marks the access that the user has for each one.
- The action returns the levels, the allowed parent levels, and the per-level create access for each hierarchy group. A level, such as Objective, Initiative, Program, or Plan, is a scope of ownership within a hierarchy group.
- The action reports create access at each level separately from record-level permissions. A user can have permission to create marketing programs but create them only at the levels where they're an allowed creator.
- The action returns only active hierarchy groups. If no active hierarchy group exists, the agent doesn't create or place records.