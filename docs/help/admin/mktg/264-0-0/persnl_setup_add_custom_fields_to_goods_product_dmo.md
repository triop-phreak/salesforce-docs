---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c91d206f78c93fc2eaf393cae0bcd033e8f3aabef760534a86e4d25a6e981b03
title: Add Custom Fields to the Goods Product Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_add_custom_fields_to_goods_product_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_add_custom_fields_to_goods_product_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2984e0c738b4cf3a5d70fb72bfebe12030558f99f5b90dc96509dd17d224487e
description: If you want to use the Salesforce Personalization Maximize Revenue recommender for a retail configuration, add these fields to the Goods Product data model object.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add Custom Fields to the Goods Product Data Model Object

If you want to use the Salesforce Personalization Maximize Revenue recommender for a retail configuration, add these fields to the Goods Product data model object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16016e30">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e30 ">To create or change custom fields:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16016e30 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In Data 360, on the Data Model Objects tab, open the Goods Product object.
2. Refer to [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US), and add these fields to the Goods Product object.
    
       
    | Field Label | Field API Name | Data Type | Primary Key |
    | --- | --- | --- | --- |
    | Unit Price | UnitPrice\_\_c | number | No |
    | Image URL | ImageUrl\_\_c | text | No |
3. Save your work.