---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f3365474d0ef7a2dafd5f2287c75b8c8ae48d0c3ca7124d0f6f981c90777e1
title: Create a Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_create_a_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d3d32a9b3629af9cf568df06888c41d6269f7372114d2bd381680805695a8d2
description: A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.
products:
  - Salesforce Platform
release: "264"
---
# Create a Scope

A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3042e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3042e91 ">To create a Scope</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3042e91 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

Before you begin, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").

1. On the Headless Toolklit home page, under Manage agent access, click **Manage Access**. The Agent Access page lists your existing scopes. You can also add scopes when you create an agent identity or directly from the agent identity's detail page.
2. Click **New Scope**.
3. In Scope Name, enter a descriptive name that's easy to find in lists and search results. If required, describe how the scope limits access, and click **Next**.
4. Select a base access level for the scope and click **Next**.
    - | Base Access level | description |
        | --- | --- |
        | Block most data access by default | Agents can't access data in most objects and fields. A few common objects default to different access levels. This option is selected by default. |
        | Allow most data access by default | Agents can create, read, and edit records on most objects and fields. A few objects are blocked by default. |
        | Create from scratch | Agents are blocked from accessing data by default. Add exceptions to permit access to specific objects and fields. |
5. To add objects as exceptions to the base access level, click **Add Objects**, select the objects, and then click **Done**.
6. To filter the list of objects, click the **All**, **Standard**, **Custom**, or **Managed** tab.
    
    1. For each object in the Exceptions list, set the access level. Click the **Create**, **Read**, **Edit**, or **Delete** status to switch it between Allowed and Blocked.
    
    1. To set access for individual fields, expand the field list for an object, search for the field, and click its Read status to switch it between Visible and Hidden.To restore fields to the object's access level, click **Reset to Object**, and click **Next**.
7. Review the base access and exceptions, and then click **Save**.
    
    A confirmation message appears, and the Agent Access page lists the new scope.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_example.png)

Example

Create a Read-Only Scope for Reporting Agents:

You want agents that summarize data to read records but never change them. For the scope name, enter Read-only reporting, and select the base access level as **Create from scratch**. In the Base access row, set Read to Allowed and set Create, Edit, and Delete to Blocked. Click **Save**. Any agent that uses this scope can read the records that its assigned users can read, and can't create, edit, or delete records.