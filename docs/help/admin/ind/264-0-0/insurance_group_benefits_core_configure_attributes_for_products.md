---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45af42d3b09a3026e6736bc12ce786466da0ca30d762d3870fe623dff29af5ad
title: Configure Attributes for Insurance Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_configure_attributes_for_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_attributes_for_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b0fc0e73e40a524328821dae658750b6b9669538868e8b80f90f1aa16d5334
description: Products inherit attributes from their classification, but you can override them at the product level.
products:
  - Insurance
release: "264"
---
# Configure Attributes for Insurance Products

Products inherit attributes from their classification, but you can override them at the product level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d329413e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d329413e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d329413e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. Select the product for which you want to view and override the inherited attributes configuration.
2. Navigate to the Attributes tab.
3. Click the down arrow icon next to an inherited attribute and click **Configure**.
4. In the New Product Attribute Definition window, edit the fields as necessary. For more details about the fields, see [Working with Product Attribute Fields](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&language=en_US&type=5).
5. To display attributes of currency, number, and percent data types as sliders at run time, configure product attributes of these data types and specify these details:
    
    - Select **Slider** under Display Type.
    - Enter a minimum value.
    - Enter a maximum value.
    - Enter a step value.
    - Enter a default value.
    
    You can override inherited attributes on individual products based on your business requirements. If no changes are needed, use the default behavior from the product classification.