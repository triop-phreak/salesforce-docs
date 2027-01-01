---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e546035bfd53d900a521f11296e5f008f843a5b5612055007009225c31a83f7d
title: Assign Permission Set to Activate Referral Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_org_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_org_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37c3784b70cee5400d35240d8ec4cfd10d5ff2d508dcb52905a713e1788d9efa
description: A permission set named Marketing Cloud Authorization is created when you connect Referral Marketing with a Marketing Cloud Engagement business unit. With this permission set, users can activate promotions and launch the automated process to create journeys in the connected Engagement business unit for the activated promotion. Assign this permission set to marketing managers or to other users who activate referral promotions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Permission Set to Activate Referral Promotions

A permission set named Marketing Cloud Authorization is created when you connect Referral Marketing with a Marketing Cloud Engagement business unit. With this permission set, users can activate promotions and launch the automated process to create journeys in the connected Engagement business unit for the activated promotion. Assign this permission set to marketing managers or to other users who activate referral promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22662e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22662e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22662e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Marketing Cloud Authorization**.
3. Click **Manage Assignments** | **Add Assignment**.
4. Select the users who require the permission to activate promotions.
5. Save your changes.

#### See Also

- [_Salesforce Help_: Assign a Permission Set to Multiple Users](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)