---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e795c8d7da6c55216e01dff939dba5cce6bf8ddf17159c923cc9ac5f439af2bb
title: Turn On Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/turn_on_salesforce_in_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99df1d66a08a25aff8249b54cedec3c7dfaacf780c381593aad79698d6e027cc
description: Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.
products:
  - Platform
release: "264"
---
# Turn On Salesforce in Claude

Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5215e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5215e79 ">To turn on Salesforce in Claude:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5215e79 ">Customize Application AND View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5215e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5215e79 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Before you begin, make sure that your org meets the [requirements for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude."), including Flex Credits.

1. From Setup, in the **Quick Find** box, enter Salesforce Go, and then select **Salesforce Go**.
2. Locate the **Salesforce in Claude** page, and click **Get Started**.
3. Turn on **Salesforce in Claude**, and accept the terms.
    
    Salesforce Go creates the Claude Headless 360 App User permission set and activates the Salesforce MCP server, so Claude can reach your Salesforce APIs.
4. On the **Manage User Access** step, click **Manage**, and then assign the Claude Headless 360 App User permission set to the users who use Claude.
    
    Each user also needs a Claude license from Anthropic. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

Next, [register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5 "Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.") to get the consumer key and secret for Claude.

#### See Also

- [Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5 "Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.")
- [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.")