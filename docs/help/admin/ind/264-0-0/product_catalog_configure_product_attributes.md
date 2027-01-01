---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd82ec5d507fe754f51d726164112c6698f5069bcda2eea80a44e0fd19e1c439
title: Configure Product Attributes in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bdd2122cf6eb63cc937290dbcb66bb424180060f2258dd327d7df2450dd0f45
description: Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle.
products:
  - Revenue Cloud
release: "264"
---
# Configure Product Attributes in Revenue Cloud

Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224101e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224101e64 ">To configure product attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224101e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click the product.
3. Navigate to the Attributes tab.
4. To configure a product attribute that is inherited from the product classification, click ![The action icon next to an inherited attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to an inherited attribute, and then click **Configure**.
5. In the New Product Attribute Definition window, edit the fields as necessary.
6. To display attributes of currency, number, and percent data types as sliders at run time, configure product attributes of these data types and specify these details:
    1. Select **Slider** under Display Type.
    2. Enter a minimum value.
    3. Enter a maximum value.
    4. Enter a step value.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can display attributes of the currency, number, and percent data types as sliders in the user interface at run time. Instead of typing in a number, or using increment buttons, drag the slider on a predefined scale to adjust the attribute values. The slider is positioned at the default value. You can slide the attribute value in increments or decrements of the step value. The step value must be greater than zero. Additionally, the difference between the maximum value and minimum value must be exactly divisible by the step value. You must always define the default value, minimum value, and maximum value for an attribute when the attribute’s display type is slider.</td></tr></tbody></table>
    5. Enter a default value.
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider an iPhone that has attributes such as model, color, and display. The iPhone has inherited all these attributes from the product classification Phones. When a user purchases this iPhone as part of the Apple phones product bundle, you want the iPhone to be available in red color by default. To create this configuration, you can override the default attribute value of color and set it to red for iPhone in the context of the Apple Phones bundle.