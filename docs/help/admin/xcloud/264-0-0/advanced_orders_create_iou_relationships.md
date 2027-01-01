---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e5e3cf443c9a87af2ec0da5c5d806c6fb71673916cb8db9f4867512b324f7d
title: Create Internal Organization Units (IOU) and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_iou_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_iou_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94f9dd23eb3e21f1f4f0b47befa54e9ddb5cd0e347a1c851f6a124616d51a9b5
description: Internal Organization Units (IOUs) control data visibility by grouping orders, products, accounts, and users by business unit. Create an IOU for each unit that processes orders, and then link your records so that users see only relevant data.
release: "264"
---
# Create Internal Organization Units (IOU) and Relationships

Internal Organization Units (IOUs) control data visibility by grouping orders, products, accounts, and users by business unit. Create an IOU for each unit that processes orders, and then link your records so that users see only relevant data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d738e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d738e76 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d738e76 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Internal Organization Units**.
2. Click **New**.
3. Enter an organization code.
4. Select a parent organization to nest this unit under another organization unit.
5. Enter an organization name and description.
6. Select a type.
    
    - **Internal Organization**: For a unit within your company.
    - **External Business Unit**: For an external organization.
7. Add address and contact details.
8. Save your changes.

After you create the unit, associate your reference data and users to establish data scoping.

- **[Link Users to the Internal Organization Unit](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_users_to_iou.htm&release=264.0.0&type=5)**  
    Assign sales reps and admins to an IOU by creating Internal Organization Unit User records. This step controls user-level access, sets working hours and work days, and defines a user's default unit during order creation.
- **[Link Accounts to the Internal Organization Unit](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_accounts_to_iou.htm&release=264.0.0&type=5)**  
    Associate customer accounts with an internal organization unit by creating Account Internal Org Unit records to enforce market-level account scoping.
- **[Link Products to the Internal Organization Unit](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_products_to_iou.htm&release=264.0.0&type=5)**  
    Associate products with an internal organization unit to define market-specific sales strategies and availability.
- **[Link a Product Catalog to an Internal Organization Unit](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_product_catalog_to_iou.htm&release=264.0.0&type=5)**  
    Link a product catalog to an IOU by creating a Product Catalog Qualification record.