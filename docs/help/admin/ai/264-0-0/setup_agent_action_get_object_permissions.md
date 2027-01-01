---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 167763e52e55b96d8a5b7fa9ef8b7f5baaf7e09232d2177d77c95a599cf89037
title: Setup | Get and Explain Object Permissions of User (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/setup_agent_action_get_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_get_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aedd8239fe2dc6efb25c7756af41223514f4690104afbdeb97ec626696883bc6
description: Get the specified user’s object permissions for a given object. This action returns a list of the user’s assigned object permissions, which can include Create, Read, Edit, Delete, View All, and Modify All. It also can get the profile, permission sets, or permission set groups that grant the user this access.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Setup | Get and Explain Object Permissions of User (Beta)

Get the specified user’s object permissions for a given object. This action returns a list of the user’s assigned object permissions, which can include Create, Read, Edit, Delete, View All, and Modify All. It also can get the profile, permission sets, or permission set groups that grant the user this access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d218433e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218433e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d218433e77 d218433e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The Get and Explain Object Permissions of User action is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/) or a written Unified Pilot Agreement if executed by Customer, and the Non-GA Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service is at the Customer's sole discretion.

## Action Details

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This action is no longer being updated. We recommend that you use Setup with Agentforce, which can help with many more administrative tasks and is automatically updated with new functionality. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAndExplainObjectPermissions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- This action uses the Identify Object By Name (Object Management) action. Review [considerations for this action](https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_identify_object_by_name.htm&release=264.0.0&type=5 "Admins can use this action under Object Management to interpret user input and determine which object the user is referring to. It returns a list of all matching objects available under Object Manager.") in Salesforce Help.
- When specifying the user whose access you’re checking, use the user’s full name or ID instead of the user’s email or username.
- For better results, include the word “object” in questions about a user’s object permissions.
- If the user is assigned object permissions via a session-based permission set, the action returns the object permissions whether the permission set is activated or not.

#### See Also

- [Permissions and Access Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_about_users_access.htm&language=en_US)