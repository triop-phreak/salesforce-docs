---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141d172133300430b180ae977878aaa74fdb040356c12b6ee6ac0389f2d7f7cc
title: Security, Permissions, and Data Handling for Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_permissions_and_data_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_permissions_and_data_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8522d49dd1ae9bd1acc97ecf49964dca4f0e0505fa55c7f65a7e5385f99fa5
description: Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply.
products:
  - Platform
release: "264"
---
# Security, Permissions, and Data Handling for Salesforce in Claude

Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

You decide who can connect Claude to your org and whether Claude can only look up data or also create and update records.

If you select the Claude Headless 360 App User permission set when you register Claude, only users who have it can connect. Otherwise, any user in your org can connect. To remove a user's access, unassign the permission set from them. To remove everyone's access, [deactivate the Claude agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_edit_deactivate_remove_agent.htm&type=5&language=en_US) in the Headless Toolkit App.

After your data reaches Anthropic through the MCP (Model Context Protocol) connection, its handling is governed by your organization's contract with Anthropic, not by Salesforce. Confirm data handling terms directly with Anthropic. Anthropic isn't permitted to use Salesforce intellectual property, including your Salesforce data and business logic accessed via MCP, without permission.

## Tool Restrictions and Scopes

You can limit Claude in two ways: with tool restrictions in Claude, which control which actions Claude takes, and with scopes in Salesforce, which control which records and fields Claude can work with.

- **Tool restrictions**: On the Salesforce connector, choose whether Claude can use each tool, must ask for approval first, or can't use it at all. For example, set the Dispatch tool to Needs Approval so that users confirm each change, or set it to Deny to keep Salesforce in Claude read only. See [Set Tool Restrictions for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.").
- **Scopes**: On the registered Claude agent in the Headless Toolkit App, choose which objects and fields Claude can create, read, edit, or delete. Salesforce enforces scopes no matter what Claude asks for. A scope can only narrow access. It never gives Claude more access than the signed-in user has.

To prevent Claude from deleting records, block Delete in a scope. Tasks, events, and setup objects are the exception. Scopes don't cover them, so the user's own permissions decide whether Claude can delete them. See [Create a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&type=5&language=en_US) and [Assign a Scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_assign_scope.htm&type=5&language=en_US).

#### See Also

- [How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5 "Learn how skills automatically match your requests to the right action in Salesforce in Claude.")