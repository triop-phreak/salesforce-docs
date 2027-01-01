---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf7e3b7215026c313474b2cf0d3cf44f618c53f97f40bf2c85a1c8405c0c6cf9
title: Turn On Product Catalog Management to Create Attributes and Bundles for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_pcm_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_pcm_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58534cccd93141faddab298e9740fd0551b3094c2c35523f901b92b0902f84d3
description: With Product Catalog Management, product designers can create attributes to capture the characteristics or properties of products, and create bundled products that group items. Marketing managers can create promotions that depend of these attributes and bundled products.
products:
  - Marketing
release: "264"
---
# Turn On Product Catalog Management to Create Attributes and Bundles for Promotions

With Product Catalog Management, product designers can create attributes to capture the characteristics or properties of products, and create bundled products that group items. Marketing managers can create promotions that depend of these attributes and bundled products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22153e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22153e67 ">To enable Product Catalog Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22153e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Marketing managers can use the Build Your Own Promotion template to provide attribute-based discounts. For example, define a Color attribute on shirts, and then use the template to provide a discount only on red shirts.

Marketing managers can also define promotions on bundles instead of on individual products. For example, create a meal bundle that comprises a burger, fries, and a soda. Then provide a discount only when users buy the meal bundle.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note With Product Catalog Management enabled, marketing managers can't use SKU and code to search for products on the Define Promotion Eligibility step of the Quick Promotion guided flow.

1. From Setup, in the Quick Find box, enter Global Promotions Management Settings, and then select **Global Promotions Management Settings**.
2. Turn on Product Catalog Management.
3. Click **OK**.

After you turn on the setting, the Product Catalog Management app is available in the org. Use the app to manage simple and bundled products, and define product attributes. See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&language=en_US).

Marketing managers can include simple and bundled products in the eligible products list of a pricing promotion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note If you turn off Product Catalog Management, marketing managers can still design promotions that are targeted toward the company's products and categories.

To learn how to set up attribute-based promotions, see [Context Definition Customizations for Custom Product Attributes](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_attributes.htm&release=264.0.0&type=5 "With Build Your Own Promotion promotion template, marketing managers can create product attribute-based promotion rules such as get 10% off on buying a 512-GB phone. Companies can choose to either use Product Catalog Management or use their own configuration to create product attributes. If a company decides to go ahead with their own product attribute configuration, then the admin must create a custom object that relates products with their attributes. And map the lookup fields of the custom object to attributes in their promotion context definitions.") and [Configure Rule Libraries for Promotion Context Definitions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_rule_library.htm&release=264.0.0&type=5 "Global Promotions Management uses rule libraries to let marketing managers use context definition tags in promotion rule eligibility criteria. Rule libraries also enable the Eligible Promotions API to evaluate all active promotions available in the org and find the promotions and rules that are eligible for customer carts. If the admin and marketing managers decide to use different context definitions for the company's various promotions, the admin must create a rule library for each context definition.").

#### See Also

- [_Salesforce Help_: Set Up Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_catalog_management.htm&type=5&language=en_US)