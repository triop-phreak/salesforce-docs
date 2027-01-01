---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ae237305ec4c57265ccb41fb7672b2a41657a6f60d1b4169772bac9bdec3a2
title: Create Store Assortments for Account Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_store_assortments.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_store_assortments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2222fecda6f98aaa21999c5ed2da3540810076d59db4213b315453265b0e41e9
description: Attach assortments to customer accounts using store assortments (StoreAssortment) to control product availability across account hierarchies.
release: "264"
---
# Create Store Assortments for Account Availability

Attach assortments to customer accounts using store assortments (StoreAssortment) to control product availability across account hierarchies.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3219e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3219e76 ">To assign store assortments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3219e76 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Store Assortments**.
2. Click **New**.
3. Select the account to authorize for the product list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)
    
    Note You can assign the store assortment to a top-level parent account record.
4. Select the assortment containing the authorized products.
5. Set the eligibility period using **Valid From** and **Valid To**.
6. Select **Active**.
7. Save your changes.

**Account Hierarchy Inheritance**

When a store assortment is assigned to a top-level parent account (such as Kroger Corporate HQ), child accounts (such as Kroger - Store 201) automatically inherit product authorization through the AccountFlattenedHierarchy object.

During order capture:

- The Order Rule Framework evaluates store assortments assigned directly to the ordering account as well as those inherited from parent accounts across the hierarchy.
- If multiple assortments apply, how they're combined depends on the Authorization List Finding setting on the order specification. Either only the first matching assortment is used (first hit), or authorized products from all applicable assortments are merged (union) into the proposal list on the order screen.