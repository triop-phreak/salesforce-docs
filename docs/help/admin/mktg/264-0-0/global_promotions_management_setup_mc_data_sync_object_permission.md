---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5785a02245c64e59056e4273fd2387b2728fcca10c485e0a2cc57d51383a339
title: Provide Marketing Cloud Connect API User Access to Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_data_sync_object_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_object_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da66a7f5ef4c42725521da7c0176548c120c500e1748fa97574268ce4b00af91
description: The Marketing Cloud Connect API user connects the Global Promotions Management org and the Marketing Cloud Engagement instance. To ensure that Global Promotions Management data is sent to the connected Engagement instance, provide the Marketing Cloud Engagement Connect API user access to Global Promotions Management and its objects.
products:
  - Marketing
release: "264"
---
# Provide Marketing Cloud Connect API User Access to Global Promotions Management

The Marketing Cloud Connect API user connects the Global Promotions Management org and the Marketing Cloud Engagement instance. To ensure that Global Promotions Management data is sent to the connected Engagement instance, provide the Marketing Cloud Engagement Connect API user access to Global Promotions Management and its objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Marketing Cloud Connect</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4777e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4777e67 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4777e67 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4777e67 ">To create a permission set: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4777e67 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Provide the Marketing Cloud Engagement Connect API user access to Global Promotions Management:
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Open the user record of the Marketing Cloud Engagement Connect API user.
    3. Click **Permission Set Assignments** | **Edit Assignments**.
    4. Move the Global Promotions Management permission set to the Enabled Permission Sets list.
    5. Save your changes.
2. Create a custom permission set and provide the permission View access on these objects:
    - Account
    - Campaign
    - Campaign Member
    - Catalog
    - Category
    - Contact
    - Email Template
    - Engagement Channel Type
    - Game Definition
    - Internal Organization Unit
    - Product
    - Promotion
    - Promotion Channel
    - Promotion Limit
    - Promotion Market Segment—Only available in Data Cloud enabled orgs
    - Promotion Product
    - Promotion Product Category
    - Promotion Stage
    - Promotion Stage Email Template
    - Retail Store
    - Retail Store Group
    - Segment—Only available in Data Cloud enabled orgs
    - Voucher Definition
3. Assign the permission set to the Marketing Cloud Engagement Connect API user.

#### See Also

- [_Salesforce Help_: Assign Permission Sets to a Single User](https://help.salesforce.com/s/articleView?id=platform.perm_sets_assigning.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)