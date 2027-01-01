---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5076722c0cc3fd290a8070c51e0186e2fdb5b67d5b0efec5018aa9b11dfc49cf
title: Assign a Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_assign_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_assign_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f20266203ca30ea953c841940a611483d73ee03746a8d329c4843876d0f1b5
description: Assign a scope to a third-party agent so that it works only within the access that the scope defines. Each agent has a Scopes tab on its details page in Agent Identity. Use the tab to control what the agent can access
products:
  - Salesforce Platform
release: "264"
---
# Assign a Scope

Assign a scope to a third-party agent so that it works only within the access that the scope defines. Each agent has a Scopes tab on its details page in Agent Identity. Use the tab to control what the agent can access

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3300e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3300e91 ">Assign a Scope</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3300e91 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

- **Agent without a scope**: If an agent has no scope, the tab shows that no scope is assigned. The agent can access everything that each assigned user can access. From the tab, you can:
    - Create a scope for the agent. The scope is assigned to that agent and also appears in the scope library.
    - Assign an existing scope. Before you save, review the summary of the scope's base access and exceptions to confirm what the agent can access.
- **Agent with a scope**: If an agent has a scope, you can:
    - Change the assignment to a different scope that meets the agent's needs.
    - Remove the scope when you no longer need it. The agent then has only the access of each assigned user until you assign another scope. The removed scope stays in the scope library, so you can assign it again later.

1. Before you assign a scope, create it. See [Create a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them."). Under Secure in the navigation menu, click **Agent Identity**.
2. Select the required third-party agent to assign a scope and click its name. To list only agents without an assigned scope, in the Scope filter, select **Not scoped**.
3. Search for the scope by name or description, and then select it. A preview shows the scope's base access and exceptions.
4. Select an existing scope and click **Apply Scope**. If you want to create a new scope, click **Create a New Scope** . See [Create a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.").

A confirmation message appears. The scope name appears in the agent's Scoped Access field, and the agent works within the scope starting with its next interaction. To update an agent's assigned scope, see [Modify a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_change_scope.htm&release=264.0.0&type=5 "For a third-party agent that has a scope, you can change the assignment to a different scope that fits the use case."). To see which agents use a particular scope, open the scope from the Agent Access page and select the **Used by** tab.