---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdeeb2ceae1de71eb8ffa1016e0db654338abf599b485550ccd526061fcc8158
title: Agentforce Platform | Identify Object by Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_identify_object_by_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56e7dc4778f8b835aa8a12f63ea260fad62df093272435b467e1dc6cec95cd19
description: Interprets the user’s input to determine which object the user is referring to and then returns a list of matching object names so other actions can be taken. For example, if the user enters, “List the opportunities for the Acme account” in the Agentforce panel, the action identifies that the user is requesting information related to the Account object and Opportunity object.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Platform | Identify Object by Name

Interprets the user’s input to determine which object the user is referring to and then returns a list of matching object names so other actions can be taken. For example, if the user enters, “List the opportunities for the Acme account” in the Agentforce panel, the action identifies that the user is requesting information related to the Account object and Opportunity object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d210830e78">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210830e81">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d210830e78 d210830e81 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">IdentifyObjectByName</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- This action works with any searchable standard objects supported by the User Interface API and any searchable custom objects. External objects are not supported.
- Renamed objects are supported (for example, if Account is renamed to Hospital).
- Multiple objects can be identified in a single query.
- Object synonyms are supported for common standard objects. For example, if a user’s request includes the word “deal,” the action can determine that the user is referring to an opportunity. Customization of synonyms isn’t supported.

#### See Also

- [_User Interface API Developer Guide:_ All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)