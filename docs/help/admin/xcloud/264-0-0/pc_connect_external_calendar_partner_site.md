---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cad86b6e8a5f2b99bb26ad13f8599d77d0bebd78c31efe465a1a6fd854d5c7
title: Connect Your External Calendar from Your Partner Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_connect_external_calendar_partner_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_connect_external_calendar_partner_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7098c798dc6629249366f55024e02a4170ebbceda0de45fc9128d25cbab087b
description: Connect your Google or Microsoft account so that customers see appointment times that reflect your current availability.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Connect Your External Calendar from Your Partner Site

Connect your Google or Microsoft account so that customers see appointment times that reflect your current availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16688e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16688e69 ">To connect an external calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16688e69 ">Partner EAC User</td>

          </tr>
        </tbody>
      </table>

Ask your Salesforce admin for access to the partner site and confirm which Google or Microsoft account to connect.

Einstein Activity Capture uses your connected calendar to help Salesforce Scheduler avoid times when you're unavailable.

1. Log in to the partner Experience Cloud site.
2. Open the page that contains **Connected Accounts**.
3. Select the option to connect your Google or Microsoft account.
4. Log in to your external account and approve the requested access.
5. Return to the partner site and verify that the account shows as connected.