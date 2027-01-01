---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7788770f0f07ba468b1947c99213ddebe2bb274d6b6cfd2e47b48158e6f9681d
title: Create Product Unit of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_product_unit_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_unit_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c76d04e14eb3040277016108d80803e2fdd1ef65e36bf5cebb252b6b446706d
description: Configure multiple units of measure (ProductUnitOfMeasure) to define how products are ordered, measured, and priced across different markets and Internal Organization Units.
release: "264"
---
# Create Product Unit of Measure

Configure multiple units of measure (ProductUnitOfMeasure) to define how products are ordered, measured, and priced across different markets and Internal Organization Units.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1409e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1409e76 ">To create product unit of measure records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1409e76 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Unit Of Measure**.
2. Click **New**.
3. Select a **Unit Of Measure** (for example, Case, Pallet, or Each).
    
    Ensure that the conversion factor relative to the base unit is already configured on the selected Unit of Measure record.
4. Select the **Product** (Product2) to link to the unit of measure.
5. Select the **Internal Organization Unit** (IOU) to scope this unit of measure to a specific business unit or market.
6. Specify the ordering properties.
    
    - **Is Default Order Unit**: Select this option to set the default unit of measure that's displayed when reps add the product to an order grid.
    - **Is Orderable**: Select this option to make the unit of measure available for quantity entry during order capture.
    - **Ordering Sequence**: Enter a numeric value to define the display order of units of measure in selection dropdowns.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note Product units of measure let sales reps enter quantities in bulk packaging (such as cases or pallets) while the system automatically tracks base inventory units. During Penny Perfect Pricing calculations, the system evaluates unit of measure-specific pricing condition records or applies conversion factors to calculate accurate net prices.