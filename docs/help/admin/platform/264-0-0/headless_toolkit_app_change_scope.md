---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 174f8ac8008dd2a4136b661e83f20dd0194b153b85906d92e165fb47a96da44b
title: Modify a Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_change_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_change_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3efd0b8dc71967ba50936362ea12ba31e6e2a4f1c0a5f4c76e34f31ad62a27b4
description: For a third-party agent that has a scope, you can change the assignment to a different scope that fits the use case.
products:
  - Salesforce Platform
release: "264"
---
# Modify a Scope

For a third-party agent that has a scope, you can change the assignment to a different scope that fits the use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6376e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e91 ">To change the Scope</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e91 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

Before you can assign a different scope to a third-party agent, make sure that the scope exists. See [Create a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.").

1. Under Secure in the navigation menu, click **Agent Identity**.
2. Select the third-party agent and click its name.
3. To see the scopes that apply to the agent, click the **Scopes** tab.
4. Click **Update Scope**.The Update Scope page opens.
5. Search for the scope by name or description, and then select it OR click **Create a New Scope** if you want to create a new one. See [Create a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.")
6. Click **Apply Scope**. A confirmation message appears. The agent works within the new scope starting with its next interaction.
    
    If the agent doesn't have an assigned scope, the Scopes tab shows Use Existing Scope instead of Change Scope. See [Assign a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_assign_scope.htm&release=264.0.0&type=5 "Assign a scope to a third-party agent so that it works only within the access that the scope defines. Each agent has a Scopes tab on its details page in Agent Identity. Use the tab to control what the agent can access")
    
    To modify the base access or exceptions that a scope defines for every agent that uses it, see [Edit a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_edit_a_scope.htm&release=264.0.0&type=5 "Edit a scope to update its template or to add or change access rules. Editing reopens the same builder stages and shows the scope's current settings.").