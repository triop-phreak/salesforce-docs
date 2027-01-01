---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3390e73dec2e425c5af65909ba68b67c0ac2fc99c37a35a56fb044c983ad1ae5
title: Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/msteams_setup_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3846ac2ae724f9722256ae4a3392c122b471a337858b21c3ba0a94d46bbba7b
description: Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Configure Salesforce for Microsoft Teams in Salesforce Go (Beta)

Turn on Salesforce for Microsoft Teams (Beta), connect your Microsoft tenant, and choose the Agentforce Employee agent that your users chat with in Teams. Then give your users access, and optionally set up flows that send notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Sales Cloud, Tableau Next, or Coworker license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d249e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d249e78 ">To turn on and configure Salesforce for Microsoft Teams
              (Beta):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d249e78 ">
              <p>Customize Application AND View Setup</p>
              <p>AND</p>
              <p>Modify All Data OR Modify Metadata Through Metadata API Functions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets OR Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d249e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d249e78 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_note.png)

Note Salesforce for Microsoft Teams is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, get your Microsoft tenant ID from your Microsoft admin, or find it in the Microsoft Entra admin center. See [How to find your tenant ID](https://learn.microsoft.com/en-us/entra/fundamentals/how-to-find-tenant).

1. From Setup, in the **Quick Find** box, enter Salesforce Go, and then select **Salesforce Go**.
2. Search for and open **Salesforce for Microsoft Teams (Beta)**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-microsoft_teams-264-0-0-production-enus/9e2b772b-ab47-468b-9ef5-1362de9a0fb7/images/icon_tip.png)
    
    Tip If you don't see Salesforce for Microsoft Teams (Beta), click the refresh icon on the right side of the Salesforce Go home page. If it still doesn't appear, add `/lightning/setup/page/feature/sales-cloud-agentforce-in-microsoft-teams/home?topic=SalesforceGo` to the end of your org's My Domain URL.
3. Select **Turn on Salesforce for Microsoft Teams (Beta)**.
    
    Salesforce Go adds trusted domains, turns on partitioned cookies and Omni-Channel, and creates the permission set.
4. In the **Manage connection to Microsoft Teams** window, enter your Microsoft tenant ID, and save your changes.
    
    Salesforce Go creates the Salesforce Microsoft Teams messaging channel.
5. On the **Salesforce Microsoft Teams** messaging channel, set the routing type to Agentforce Employee Agent, select the Agentforce Employee agent that you want to make available in Teams, and then save and activate the channel.
    
    Don't change any other routing settings, and don't add a fallback queue. If you don't plan to use the Microsoft Teams app with Agentforce, set the routing type to None instead, and then save and activate the channel.
    
    Review the channel's automated responses.
    
    - Keep the Routing Unavailable response. Users get it if their message can't reach the agent.
    - If you add a Conversation Acknowledgement response, it appears as the first message in every agent session. We don't recommend adding one.
    - Don't add Start Conversation, End Conversation, Inactive Conversation, or Reroute Conversation responses. They don't appear in Teams.
6. Add the Microsoft Copilot connection to the agent that you selected for the channel.
    
    In Agentforce Builder, open the agent, and add the connection under **Connections**. If the connection isn't available, create a new version of the agent. If you selected Coworker, add the connection to each agent that Coworker delegates to instead.
7. Assign the **Microsoft Teams App User** permission set to your users.
    
    In Salesforce Go, use the **Manage User Access** step. For details, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US). If your users chat with an agent in Teams, make sure that they also have access to that agent.
8. **Optional:** To send Salesforce notifications to your users in Teams, create flows that use the **Notify Through Microsoft Teams (Record)** or **Notify Through Microsoft Teams (Button)** action.
    
    See [Notify Your Users in Microsoft Teams with Flows (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_notifications.htm&release=264.0.0&type=5 "Use a flow to send Salesforce notifications to your users' Microsoft Teams activity feeds. A notification shows a record card that users can update in Teams, or a button that opens a page in Salesforce.").

Each conversation with the agent in Teams creates a Messaging Session record in Salesforce. Review who in your org has access to Messaging Session records. Use sharing settings, object permissions, and field-level security to control who can see these records.

Next, your Microsoft admin installs the app. See [Install Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup_microsoft.htm&release=264.0.0&type=5 "Install the Salesforce app in Microsoft Teams and make it available to your users. Optionally, install the Salesforce agent so that your users can chat with it in Microsoft 365 Copilot.").