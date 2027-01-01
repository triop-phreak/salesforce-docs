---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245313213b493e015379b5bb87477628f89a6ef2afcde854bca5e204448075f8
title: Assign Permissions to Ad Operations Specialists for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_roles_ops.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles_ops.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 694fa06f2484bbac4d1ce213276e6ce3fef3dab4415762c1506681c14437a9db
description: Assign ad operations specialists permissions that they require to amend orders and manage media plans created for amended orders.
products:
  - Media
release: "264"
---
# Assign Permissions to Ad Operations Specialists for Advertising Sales Management

Assign ad operations specialists permissions that they require to amend orders and manage media plans created for amended orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15450e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e65 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Ad operations specialists who are assigned the Standard User profile or a clone of the Standard User profile by default have access to Salesforce Platform objects such as Lead, Opportunity, Accounts, and Contacts. Here's the list of permission sets that ad operations specialists need in addition:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15450e112">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15450e115">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15450e118">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">InitiateAmendment API</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e115 ">Provides users access to amend orders.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e118 ">Ad operations specialists can amend orders.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Media Cloud Runtime</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e115 ">Provides users access to run business processes for ad sales.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e118 ">Ad operations specialists can media plans for amended orders.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">PlaceOrder API</td>

            <td data-label="Use" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d15450e115 ">Provides users access to create quotes,add products to quotes, edit
              product prices in quotes, and convert quotes to orders.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d15450e118 ">Ad operations specialists get access to Revenue Cloud, and other
              component objects and services that power the business processes related to managing media
              plans for amended orders.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">ProductAndPriceConfiguration API</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Product Catalog Management Viewer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Product Discovery User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Salesforce Pricing Run Time User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Rule Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Create Orders from Quotes</td>

            <td data-label="Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d15450e115 ">Provides users access to create quotes from orders and assetize
              orders.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d15450e118 ">Ad operations specialists can convert media plans for amended orders in
              to new orders and activate them.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15450e112 ">Assetize Order</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the ad operations specialist.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - InitiateAmendment API
    - Media Cloud Runtime
    - PlaceOrder API
    - ProductAndPriceConfiguration API
    - Product Catalog Management Viewer
    - Product Discovery User
    - Salesforce Pricing Run Time User
    - Rule Engine Runtime
    - Create Orders from Quotes
    - Assetize Order
5. Save your changes.

#### See Also

- [_Salesforce Help_: Revenue Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&language=en_US)