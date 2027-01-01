---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cc16e2888d4c3234c928631e76f01d207356ffea4ea0e53b53dd33e7c85f46a
title: Set Tool Restrictions for Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/set_tool_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 206e83d782becb502ef8f06cdc2b65114ba10ccf4c06f9be1894366abf12f456
description: Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.
products:
  - Platform
release: "264"
---
# Set Tool Restrictions for Salesforce in Claude

Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Tools are unrestricted by default, so review each setting carefully. For skills to work, most tools must be set to either Needs Approval or Always Allowed. You can set the Dispatch tool to Deny to keep Salesforce in Claude read only. Start there when you decide how much your team can do from Claude.

The Salesforce connector's tools include Discover, Describe, Dispatch, Dispatch (Read-Only), and Display Widget.

1. After you add the Salesforce plugin, in Claude, go to **Organization Settings** > **Connectors**, and open the tool restrictions for the Salesforce connector.
2. Set **Dispatch** to one of these options.
    
    - **Needs Approval**: Users can create and update records in Claude, but Claude asks for their approval before proceeding. This is the recommended setting.
    - **Always Allowed**: Users can create and update records in Claude without confirmation.
    - **Deny**: Users can't create or update records in Claude. Use this setting to keep Salesforce in Claude read only.
    
    To prevent Claude from deleting records, block Delete in a scope. Scopes don't cover tasks, events, or setup objects, so Claude can still delete those records if the user has permission. See Tool Restrictions and Scopes in [Security, Permissions, and Data Handling for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.security_permissions_and_data_handling.htm&release=264.0.0&type=5 "Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply.").
3. Set **Dispatch (Read-Only)** to **Needs Approval** or **Always Allowed**.
4. Set **Discover** to **Needs Approval** or **Always Allowed**.
5. Set **Describe** to **Needs Approval** or **Always Allowed**.
6. Set **Display Widget** to **Needs Approval** or **Always Allowed**.
    
    If you set Display Widget to Deny, users can't send skill results to Agentforce Grid.

Users can now [sign in to Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.sign_in_to_salesforce_in_claude.htm&release=264.0.0&type=5 "Connect your Salesforce credentials to Claude so you can start using Salesforce in Claude.").

#### See Also

- [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.")
- [How Skills Work in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.how_skills_work.htm&release=264.0.0&type=5 "Learn how skills automatically match your requests to the right action in Salesforce in Claude.")