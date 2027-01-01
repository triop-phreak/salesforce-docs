---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de5539fda385545fa0229eb306477f53c2ed3cc5c34909f6723bea38cd98f83c
title: Sync Your Calendar with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_sync_calendar_salesforce_partner.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_sync_calendar_salesforce_partner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b179ffcad537b8bb19559f809ce5d5d087cac9f973eb2cd2aa36217ac6e40f
description: Connect your Google or Microsoft calendar in the partner portal to sync events two ways with your company's Salesforce org. Private and excluded events aren't shared.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Sync Your Calendar with Salesforce

Connect your Google or Microsoft calendar in the partner portal to sync events two ways with your company's Salesforce org. Private and excluded events aren't shared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13605e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13605e69 ">To connect an external calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13605e69 ">Partner EAC User</td>

          </tr>
        </tbody>
      </table>

Before you connect your calendar, here's what gets shared.

- Events that you or your admin mark as private or exclude aren't synced. They never reach your company's org. You can't filter individual events by integration.
- Events that sync are visible to the people at your company who manage your partner account.
- If an event is edited in both places, the change made in your calendar wins.
- Synced events are matched to existing records. Events with no match go to Unresolved Items.

1. Log in to your partner portal.
2. Go to the page where the connected account component is present.
3. In the **Connected Account** section, click **Connect Your Calendar**.
    
    Your calendar can be a Google or Microsoft calendar, depending on what your company supports.
4. Sign in with your calendar account and grant access.
5. Review the data-sharing terms and conditions, and then accept them.
    
    Sync starts after you accept. Your events appear in **My Calendar**.

- Events that you create or change in your calendar sync to your company's Salesforce org.
- Events that you create or change in Salesforce sync back to your calendar.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note To disconnect your calendar, in the **Connected Account** section, click **Remove Account**.