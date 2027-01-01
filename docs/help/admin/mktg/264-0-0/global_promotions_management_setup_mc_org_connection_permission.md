---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c4cec10ef9382fc57aefe0c36ed90c8e8ca6de9e9134a53466a12e842ee1600
title: Assign Permission Set to Activate Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_org_connection_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc57d2d21c87384f4d1ad0235887db349d12c1520db06c0579afa1a146f2dcb6
description: A permission set named Marketing Cloud Authorization is created when you connect Global Promotions Management with a Marketing Cloud Engagement business unit. Users with this permission set can activate pricing promotions and launch the automated process to create journeys in the connected Engagement business unit for the activated promotion. Assign the authorization permission set to marketing managers or other users who activate promotions.
products:
  - Marketing
release: "264"
---
# Assign Permission Set to Activate Promotions

A permission set named Marketing Cloud Authorization is created when you connect Global Promotions Management with a Marketing Cloud Engagement business unit. Users with this permission set can activate pricing promotions and launch the automated process to create journeys in the connected Engagement business unit for the activated promotion. Assign the authorization permission set to marketing managers or other users who activate promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16025e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16025e67 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16025e67 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Marketing Cloud Authorization**.
3. Click **Manage Assignments** | **Add Assignment**.
4. Select the users who require the permission to activate promotions.
5. Save your changes.

#### See Also

- [_Salesforce Help_: Assign a Permission Set to Multiple Users](https://help.salesforce.com/s/articleView?id=platform.perm_sets_mass_assign.htm&type=5&language=en_US)