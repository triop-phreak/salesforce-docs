---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3498b1c80b682ec5200dad1eb4a7b258a6081a48f5a1197660cfcb92ce0f772c
title: Maintain Product Fields in Calculation Grids
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_product_fields_to_the_calculation_grids.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_product_fields_to_the_calculation_grids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429c68e405c6e2989153dabc86bf8e76c0e0d4ec6d3a02dfaff977bf3fe00434
description: Add or remove Product information fields from the calculation grids.
products:
  - Consumer Goods
release: "264"
---
# Maintain Product Fields in Calculation Grids

Add or remove Product information fields from the calculation grids.

### Required Editions

You can configure these Lightning web components:

- Promotion Card - P&L grid
- Promotion Card - Volume Planning grid
- Tactic Card - Spend Planning components

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Trade Promotion Management**.
2. Click **Advanced Promotion**, and then select a promotion.
3. Go to Setup and click **Edit Page**.
4. In Lightning Page Builder, click a component, and in the Product Fields to display in card field, add an array to show fields in the component.
    
    Here’s an example of an array.
    
    ```
    [ // An Array
      "Consumer_Goods_Product_Code__c", // A Product2 SObject Field to display
                // Column label is extracted from SObject metadata
                // This field will be displayed before the expandable field
      [ // array for the expandable field
        "Description_1__c", // Field name of the field that will be rendered as expandable
                            // with the arrow on left side to expand/collapse 
        "expandable"  // The "expandable" string indicates the component which field to use
                      // for expansion  
      ],
      "GTIN__c" // Additional field to display after the expandable field
    ]
    ```
    
    Keep these considerations in mind:
    
    - Ensure that the fields are Product2 fields.
    - You can’t add any lookup traversals. For example, MyLookup\_\_r.MyField\_\_c.
    - Ensure that the fields in the cgcloud namespace don't have a namespace. For example, cgcloud\_\_GTIN\_\_c is specified as GTIN\_\_c.
    
    We recommend that you show the expandable field as the first field on the Promotion Card - PL Grid. To enable this feature conditionally, use the Lightning Page Builder Component Visibility Filter feature with multiple component instances shown conditionally based on the User or Record fields.