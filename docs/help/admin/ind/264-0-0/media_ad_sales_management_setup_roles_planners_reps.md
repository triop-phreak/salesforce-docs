---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fa1e2b33341e5c6e20604a29cdb49867ae209cebae57a74cdacc65ec88c003
title: Assign Permission Sets to Media Planners and Sales Reps for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_roles_planners_reps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles_planners_reps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 023972859a8472ef9d59c113bef95b403b0f6e08d47f882403a69f045079a880
description: Assign media planners and sales reps permissions to design media proposals and media plans, generate proposal pitch decks, convert media plans to orders.
products:
  - Media
release: "264"
---
# Assign Permission Sets to Media Planners and Sales Reps for Advertising Sales Management

Assign media planners and sales reps permissions to design media proposals and media plans, generate proposal pitch decks, convert media plans to orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53590e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e65 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Media planners and sales reps who are assigned the Standard User profile or a clone of the Standard User profile by default have access to Salesforce Platform objects such as Lead, Opportunity, Accounts, and Contacts. Here's the list of permission sets that media planners and sales reps need in addition:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53590e113">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53590e116">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53590e119">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Media Cloud Runtime</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e116 ">Provides users access to run business processes for ad sales.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e119 ">Media planners and sales reps can create and manage media proposals and media
              plans.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">PlaceOrder API</td>

            <td data-label="Use" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d53590e116 ">Provides users access to create quotes,add products to quotes, edit
              product prices in quotes, and convert quotes to orders.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d53590e119 ">Media planners and sales reps get access to Revenue Cloud, and other
              component objects and services that power the business processes related to creating quotes
              for media proposals and media plans.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">ProductAndPriceConfiguration API</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Product Catalog Management Viewer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Product Discovery User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Salesforce Pricing Run Time User</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Product Configurator</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Rule Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">CreateContract API</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e116 ">Provides users access to create a contract for a quote.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e119 ">Media planners and sales reps can create a contract for a quote.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Create Orders from Quotes</td>

            <td data-label="Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d53590e116 ">Provides users access to create quotes from orders and assetize
              orders.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d53590e119 ">Media planners and sales reps can convert media plans in to advertisement
              orders and activate orders.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">Assetize Order</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e113 ">
              <p>DocGen Designer</p>
              <p>AND</p>
              <p>CLM Runtime User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e116 ">Provides users access to create documents.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d53590e119 ">Media planners and sales reps can generate proposal pitch decks and contracts.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the media planner or sales rep.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - Media Cloud Runtime
    - PlaceOrder API
    - ProductAndPriceConfiguration API
    - Product Catalog Management Viewer
    - Product Discovery User
    - Salesforce Pricing Run Time User
    - Product Configurator
    - Rule Engine Runtime
    - CreateContract API
    - Create Orders from Quotes
    - Assetize Order
    - DocGen Designer
    - CLM Runtime User
    - Omnistudio User
    - Rule Engine Runtime
5. Save your changes.

#### See Also

- [_Salesforce Help_: Revenue Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&language=en_US)