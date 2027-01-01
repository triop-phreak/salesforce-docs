---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d86a1efb4e66dde1052921a449c2f3ca053237ca41edc4aa95e26b53aa9f8791
title: Setup | Get and Explain User Permissions of User (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/setup_agent_action_get_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_get_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d657295f1da2372ada40e75b96b1386d9166a6be0eba039dd5aa5ed24707010
description: Get whether a specified user is assigned the required user permissions for a given task or feature. This action can also return the profile, permission sets, or permission set groups that grant the user this permission, if applicable.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Setup | Get and Explain User Permissions of User (Beta)

Get whether a specified user is assigned the required user permissions for a given task or feature. This action can also return the profile, permission sets, or permission set groups that grant the user this permission, if applicable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d107699e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107699e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d107699e77 d107699e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The Get and Explain User Permissions of User action is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/) or a written Unified Pilot Agreement if executed by Customer, and the Non-GA Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service is at the Customer's sole discretion.

## Action Details

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This action is no longer being updated. We recommend that you use Setup with Agentforce, which can help with many more administrative tasks and is automatically updated with new functionality. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAndExplainUserPermissions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- To use this action, you must also add the Identify User Permissions by Name action to your agent.
- When specifying the user whose access you’re checking, use the user’s full name or ID instead of the user’s email or username.
- To complete a task or access a feature, users sometimes must be assigned additional object or field permissions, which aren’t returned by this action.
- If the user is assigned user permissions via a session-based permission set, the action returns the user permissions whether the permission set is activated or not.

#### See Also

- [Permissions and Access Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_about_users_access.htm&language=en_US)