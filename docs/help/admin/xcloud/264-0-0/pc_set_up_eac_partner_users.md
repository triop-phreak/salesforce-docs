---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77dad93692640d9beb12fd7c9aaaf08c293666d18ddf3020f75a46475baade22
title: Set Up Einstein Activity Capture for Partner Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_set_up_eac_partner_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_eac_partner_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267695034b9216e5db1103f3f7ea0ab1f957b6697b8a0517b8fa1cb1cbe8a3b9
description: Configure Einstein Activity Capture so that partner users can sync their calendars with Salesforce through your Partner Central site.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Einstein Activity Capture for Partner Users

Configure Einstein Activity Capture so that partner users can sync their calendars with Salesforce through your Partner Central site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions, and <strong>Agentforce 1 Sales</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3678e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3678e65 ">To configure Einstein Activity Capture, Experience Cloud, and Salesforce
              Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3678e65 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3678e65 ">To use the PEM </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3678e65 ">Partner Ecosystem Management SKU with <strong class="uicontrol">PartnerEACAddon</strong>,
              with the Einstein Activity Capture add-on.</td>

          </tr>
        </tbody>
      </table>

Before you begin: The partner's calendar provider must match the provider that your Einstein Activity Capture is configured for, with user authentication turned on. Cross-provider sync isn't supported.

- If Einstein Activity Capture is configured for Microsoft 365, partners can use admin-provisioned Microsoft 365 accounts, or personal Microsoft 365 or Outlook.com mailboxes.
- If Einstein Activity Capture is configured for Google Workspace, partners can use admin-provisioned Google Workspace accounts, or personal gmail.com mailboxes.

Orgs that use Global Auth can't set up Einstein Activity Capture for partner users.

1. Assign permissions to your partner users. Do one of the following.
    - Assign the **PartnerEACUser** permission set license to partner users.
    - Add partner users to the **PartnerCloudPartnerUserPsg** permission set group.
2. From **Setup**, in the **Quick Find** box, enter Einstein Activity Capture, and then select **Einstein Activity Capture**.
3. On the **Configurations** tab, click **New Configuration**.
4. Enter a name, and specify that the configuration is for partner users.
5. Under profile assignments, select the profiles or permission sets that can use calendar sync.
6. Turn on the connections that you support, Microsoft 365 or Google.
7. Set the privacy options, including whether private events sync.
8. Click **Save**.
9. In Experience Builder, open your Partner Central site.
10. Add the Connected Account component to the page where partners manage their calendar.
    
    The component is available in all Experience Cloud templates, including Partner Central and Partner Central Enhanced.
11. Click **Publish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note Visibility follows your role hierarchy and sharing rules. Set up roles and sharing so that channel managers and partner account managers can see the events of the partners they manage.