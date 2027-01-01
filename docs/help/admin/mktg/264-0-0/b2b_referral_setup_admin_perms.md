---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d819fa602b7965929800bbf3ca635f7163d73c7401a8b2ffb971c1f72c8edef7
title: Assign Permission Sets to Administer B2B Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_setup_admin_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_setup_admin_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c59ba6e97ce1d9eccca44684a5a26235a5db4bd8b0b2d391215e44dab3491901
description: Assign admins the permission set that they require to administer B2B Referral Management in the org and to complete the setup tasks.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Permission Sets to Administer B2B Referral Management

Assign admins the permission set that they require to administer B2B Referral Management in the org and to complete the setup tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12678e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12678e90 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12678e90 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Here is the permission set that admins needs:

  
| NAME | USE | BUSINESS REQUIREMENT |
| --- | --- | --- |
| Manage B2B Referrals | Provides users access to the B2B Referral Management app. | Admins can go to the B2B Referral Management app and view records in the app. |

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the B2B Referral Management administrator.
3. Click **Permission Set Assignments** |**Edit Assignments**.
4. Move the Manage B2B Referrals permission set to the Enabled Permission Sets list.
5. Save your changes.