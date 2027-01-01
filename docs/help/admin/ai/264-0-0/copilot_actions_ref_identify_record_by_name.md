---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f49671b45a9f3a819b9b8b6ea9b9f1b6a4e50e484e787733040fe4044a9df8b4
title: Agentforce Platform | Identify Record by Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_identify_record_by_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 994bf6c152b2b55df746e486624a34ed2e1660bd3a0e7c2ade21e59e2b56f2b1
description: Searches for Salesforce records by name and returns a list of matching record IDs. For example, if a user enters, “Show me the Acme records” in a Salesforce org with multiple records related to “Acme,” the action can return the Acme account, the Acme - 20k opportunity, and the Acme - 50k opportunity.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Platform | Identify Record by Name

Searches for Salesforce records by name and returns a list of matching record IDs. For example, if a user enters, “Show me the Acme records” in a Salesforce org with multiple records related to “Acme,” the action can return the Acme account, the Acme - 20k opportunity, and the Acme - 50k opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d26677e78">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26677e81">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d26677e78 d26677e81 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">IdentifyRecordByName</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- This action works with any searchable standard objects supported by the User Interface API and any searchable custom objects. External objects are not supported.
- The maximum number of results returned is five. Three records are returned from the most relevant queried object. If other relevant objects exist, one record is returned for each of the next two relevant objects.

#### See Also

- [_User Interface API Developer Guide:_ All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)