---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31e48e5dab12a38bc279602ac2404a11d632d7ef9fb156757b37e098aafbc698
title: Design Attribute Rules for Ad Products and Services with Standard Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66eefd0e392706a5a6874f54e6eefa6a77936e79b19ca8ae73f5f997729b88da
description: Add product configuration rules that automatically decide which attributes and attribute values are eligible for ad products and services. You can design attribute rules in the Standard Configurator for simple products, bundled products, and product classifications. When a media planner and sales reps configure attributes for ad placements in media plans, the attribute rules automatically display only the revelant attributes and attribute values.
products:
  - Media
release: "264"
---
# Design Attribute Rules for Ad Products and Services with Standard Configurator

Add product configuration rules that automatically decide which attributes and attribute values are eligible for ad products and services. You can design attribute rules in the Standard Configurator for simple products, bundled products, and product classifications. When a media planner and sales reps configure attributes for ad placements in media plans, the attribute rules automatically display only the revelant attributes and attribute values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109254e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e63 ">To design rules in Standard Configurator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e63 ">Product Configuration Rules Designer permission set</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_warning.png)

Warning You can create attributes rules using Standard Configurator in Product Configurator.

Here are the types of product configuration rules that you can design for ad products and services:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109254e103">Rule Scope</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109254e106">Condition Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109254e109">Supported Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Scope" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d109254e103 ">Product</td>

            <td data-label="Condition Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e106 ">Product</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e109 ">
              <ul>
                <li>Set Attribute</li>

                <li>Set Default Attribute Value</li>

                <li>Hide Attribute Value</li>

                <li>Disable Attribute Value</li>

                <li>Hide Attribute</li>

                <li>Validate</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Condition Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e106 ">Product Classification</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e109 ">Validate</td>

          </tr>
          <tr class="">
            <td data-label="Rule Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e103 ">Bundle</td>

            <td data-label="Condition Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e106 ">N/A</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109254e109 ">
              <ul>
                <li>Set Attribute</li>

                <li>Set Default Attribute Value</li>

                <li>Hide Attribute Value</li>

                <li>Disable Attribute Value</li>

                <li>Hide Attribute</li>

                <li>Validate</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A publisher's ad product pricing models are designed as picklist values of an attribute definition named Rate Type. The Rate Type attribute definition and its picklist values can't be used to create product configuration rules.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If your aren't able to create product configuration rules, ask your admin to provide your the permissions required to work with Product Configurator and to set up Product Configurator.

1. [Create a rule in Standard Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_configuration_rule.htm&language=en_US).
2. [Validate a rule in Standard Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_validate_a_configuration_rule.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

The ad sales admin at Gotham Media has designed a rule for the Digital Banner product where if a particular banner size is selected, the banner can't be collapsed and a call to action can't be added.

![Product configurator rule for a simple product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_configurator_rule_product.png)

The ad sales admin at Gotham Media has designed a rule for a bundle where the default attribute value is set of a specific simple product of the bundle.

![Product configurator rule for a bundled product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_configurator_rule_bundle.png)

The ad sales admin at Gotham Media has designed a rule where senior graphics designers can't be assigned to campaigns where the production changes are $50 or less.

![Product configurator rule for a service product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_configurator_rule_service.png)

#### See Also

- [_Salesforce Help_: Set Up Product Configurator for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_configurator.htm&release=264.0.0&type=5 "The ad sales admin can design attibute-based rules for products and services. For example, a simple rule can hide invalid attributes when media planners and sales reps configure the an ad placement in a media plan. Admins must set up Product Configurator to enable ad sales admins to create product attribute rules.")