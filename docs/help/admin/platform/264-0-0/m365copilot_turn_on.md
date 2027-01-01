---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbe8659bf129084270a4d8270ed690bee1148fbe4400e85d86f66a3e27b70f67
title: Turn On Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287932e96045bf10c7833aba2ae5a3b6bfb4d658ccc6011211d2351b1ad5d792
description: Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.
products:
  - Platform
release: "264"
---
# Turn On Salesforce in Microsoft Copilot (Beta)

Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4589e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4589e79 ">To turn on Salesforce in Microsoft Copilot (Beta):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4589e79 ">Customize Application AND View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4589e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4589e79 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce Go pages, including the Salesforce in Microsoft Copilot (Beta) page, aren't available in sandboxes yet. To test Salesforce in Microsoft Copilot in a sandbox, see [Test Salesforce in Microsoft Copilot in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sandbox.htm&release=264.0.0&type=5 "Try Salesforce in Microsoft Copilot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Microsoft 365 Copilot to your sandbox yourself. Register Microsoft 365 Copilot as an agent in the Headless Toolkit App, and then connect Microsoft 365 Copilot to your sandbox's Salesforce MCP server.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note In some Developer Edition orgs, the Salesforce in Microsoft Copilot (Beta) page doesn't appear in Salesforce Go. If you don't see it, contact your Salesforce account executive.

1. From Setup, in the **Quick Find** box, enter Salesforce Go, and then select **Salesforce Go**.
2. Locate the **Salesforce in Microsoft Copilot (Beta)** page, and select **Get Started**.
3. Turn on **Salesforce in Microsoft Copilot (Beta)**, and accept the terms.
    
    Salesforce Go activates the Headless 360 MCP server, creates the Salesforce in Microsoft Copilot User permission set, and creates the Microsoft Copilot Integration external client app.
4. In the **Manage User Access** step, click **Manage**, and assign the Salesforce in Microsoft Copilot User permission set to the users who use Microsoft 365 Copilot.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
5. In the **Finish Connecting Your External Client App** step, click **Go to the ECA**.
6. On the **Settings** tab, under **OAuth Settings**, click **Consumer Key and Secret**. Verify your identity, and then copy the consumer key and consumer secret.
7. Give the consumer key and the consumer secret to your Microsoft 365 admin. Share the secret securely.

Next, your Microsoft 365 admin [connects Microsoft 365 Copilot to Salesforce](https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5 "In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.").

#### See Also

- [Connect Microsoft 365 Copilot to the Salesforce MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5 "In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.")
- [Roll Out Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_roll_out.htm&release=264.0.0&type=5 "Choose which users get the Salesforce plugin in Microsoft 365 Copilot. Install the plugin in the Microsoft 365 admin center, and approve the same users in your External Client App.")