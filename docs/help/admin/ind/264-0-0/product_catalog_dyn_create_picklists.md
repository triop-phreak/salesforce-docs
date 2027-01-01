---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b0d858d174706050263b8d3b204509749b1f6e17547e76fe66338ca4b9db953
title: Create Attribute Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_dyn_create_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8f692c90e8f5e789f1457069d6426c444292ad631cd27c4750fe436b1be3d8b
description: Follow these instructions to create an attribute picklist. You must create your picklists first before you create attributes of type picklist.
products:
  - Revenue Cloud
release: "264"
---
# Create Attribute Picklists

Follow these instructions to create an attribute picklist. You must create your picklists first before you create attributes of type picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51510e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51510e41 ">To create picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51510e41 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Picklists**.
2. On the Attribute Picklists list view page, click **New**.
3. In the New Attribute Picklist window, enter these values:
    
    1. Enter a name and description for the picklist.
    2. Select a data type.
        
        The default data type is Boolean.
    
    1. Select a status for the picklist.
        
        You can use only active picklists for attributes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Before you deactivate a picklist, ensure that it isn’t in use by any attribute of a product or an attribute of a product classification.
4. Save your changes.
5. Click the **Related** tab for the newly created picklist.
6. In the Attribute Picklist Values section, click **New**.
7. In the New Attribute Picklist Value window, enter these values:
    1. Enter a name for the picklist value.
    2. If necessary, enter an abbreviation for the picklist value.
    3. Enter a unique code for the picklist value within the org.
    4. Select a status for the picklist value.
        
        You can use only active picklist values for attributes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Before you deactivate a picklist value, ensure that it isn’t in use by any attribute of a product or an attribute of a product classification.
    5. Select **Default** to make this picklist value the default value for the associated picklist. Only one value can be the default for a picklist.
    6. Enter a display value. This picklist value is displayed at run time. Use this field when the display value is different from the actual value. For example, for the number value ‘5’, the display value is ‘Five’. The display value must be unique within a picklist.
    7. Enter a value for the picklist item.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Ensure that you use a value that you haven’t used as a display value for this picklist.
    8. Enter the sequence to determine the order in which this picklist value appears during the purchase.
8. Save your changes.