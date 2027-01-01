---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 858274fb938bb51efea89e929e3a78bfc3d4778438096e69585485987f5eb474
title: Provide Referral Marketing Access to Marketing Cloud Engagement API Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_connect_object_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_connect_object_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd8b828a82177e8364a5c68fc274cf2835c2ec8fd001454af75c49f8ddce66ba
description: The Marketing Cloud Engagement API user connects the Referral Marketing org and the Engagement instance. To ensure that the connected Engagement instance receives the Referral Marketing data, provide the Engagement API user access to Referral Marketing and its objects.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Provide Referral Marketing Access to Marketing Cloud Engagement API Users

The Marketing Cloud Engagement API user connects the Referral Marketing org and the Engagement instance. To ensure that the connected Engagement instance receives the Referral Marketing data, provide the Engagement API user access to Referral Marketing and its objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and Marketing Cloud Connect</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14681e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e72 ">To create a permission set: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

1. Provide Referral Marketing access to the Engagement API user:
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Open the user record of the Marketing Cloud Connect API user.
    3. Click **Permission Set Assignments** | **Edit Assignments**.
    4. Move the Referral Marketing permission set to the Enabled Permission Sets list.
    5. Save your changes.
2. Create a custom permission set and provide the permission set View access on these objects:
    - Campaign
    - Campaign Member
    - Contact
    - Journal Type
    - Journal SubType
    - Loyalty Program
    - Loyalty Program Member
    - Loyalty Program Member Promotion
    - Promotion
    - Promotion Market Segment—Only available in Data 360 enabled orgs
    - Referral
    - Segment—Only available in Data 360 enabled orgs
    - Transaction Journal
    - User
    - Voucher Definition
    - Voucher
3. Assign the permission set to the Marketing Cloud Connect API user.

#### See Also

- [_Salesforce Help_: Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)