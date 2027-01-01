---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d35d6414e19e6317ea8e15d0b6206280f2cd66b3adf9a40101cdebebba3491b0
title: September Build Summary (11.4.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_11_4_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_4_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c668c20e39bb5e7d156d15dda1597c311b2473ccbba1a53e539a2bda95970d46
description: Build summary for Modern POS version 11.4.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# September Build Summary (11.4.1)

Build summary for Modern POS version 11.4.1, including what new features and changes it contains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33737e36">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33737e39">Feature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33737e36 ">Cart</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d33737e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_4_1.htm&amp;release=264.0.0&amp;type=5">Control Which Discounts and Price Overrides are Visible at Checkout</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_4_1.htm&amp;release=264.0.0&amp;type=5">Stay Compliant with Regional Tax Rules Using Transaction-Level Overrides</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_4_1.htm&amp;release=264.0.0&amp;type=5">Reduce Audit Risk with Expanded Tax Jurisdiction Coverage</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d33737e36 ">Core Platform</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d33737e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_4_1.htm&amp;release=264.0.0&amp;type=5">Expand Country, Language, and Currency Support to New Markets</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Cart

## Control Which Discounts and Price Overrides are Visible at Checkout

What it does: Help store managers and associates stay compliant with your pricing strategy by showing only the available discounts and price adjustments. The previous discount and price correction settings are being phased out, but any discount settings that you've set up in the Login API are saved. However, we suggest turning off the old settings and updating your settings with the new setup.

How: In CMS, in your store's App Configuration, go to **Modules** | **POS**. In the **Discounts & Overrides** section, edit the **Product-Level Discounts, Overrides, and Tax Exemptions** setting. Set the allowed fulfillment types for product-level discounts and price corrections (1), and turn on product-level tax exemptions (2).

![The Product-Level Discounts, Overrides, and Tax Exemptions modal in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_control_which_discounts.png)

Learn more: [Applying Manual Discounts & Price Corrections in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_discounts_corrections.htm&release=264.0.0&type=5 "Efficiently manage pricing adjustments and errors at checkout using manual discounts and price corrections in the POS app. Discounts can be applied, for instance, to damaged items. You can also set checks and manager approval rules to limit the changes that associates can make. Configure these settings in CMS before using them in the POS app.")

## Stay Compliant with Regional Tax Rules Using Transaction-Level Overrides

What it does: Apply tax overrides at the transaction level to handle rules like Japanese Consumption Tax (JCT) exemptions. Overrides ensure exemptions are applied accurately while keeping downstream reporting consistent for audits and compliance.

How: In CMS, go to **Store Management** | **Store Settings** | **Tax**and turn on **Tax Override Rate set for current transaction only**.

![The Tax Store Settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_stay_compliant.png)

Learn more: [Manage Tax Rates and Exemptions in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tax_configure.htm&release=264.0.0&type=5 "Store managers can show and override taxes as needed, ensuring compliance with recent tax changes and special promotions. Customers can efficiently manage tax rates and exemptions with manager approval for overrides, and customize tax visibility and breakdowns in the Retail Cloud POS app.")

## Reduce Audit Risk with Expanded Tax Jurisdiction Coverage

What it does: The POS system now applies and displays all applicable taxes based on where the sale occurs. With broader jurisdiction support, you reduce audit risk, improve reporting accuracy, and give customers confidence in fair pricing. No configuration needed as this is the new default behavior.

Learn more:

- [Integrate Vertex](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&release=264.0.0&type=5 "Integrate Point of Sale with the Vertex tax engine to facilitate tax calculations during sale transactions. Confirm that the Vertex engine handles all necessary tax computations.")
- [Integrate Avalara](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_avalara.htm&release=264.0.0&type=5 "Automate tax calculations and tax filing by using Avalara in Point of Sale.")
- [Integrate OneSource (Sabrix)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_onesource.htm&release=264.0.0&type=5 "Facilitate tax calculations during sale transactions with OneSource (Sabrox) tax engine. Ensure that the OneSource engine handles all necessary tax computations. The process operates as follows: a real-time request is sent to OneSource with the cart details, and the corresponding VAT information is retrieved. For transactions occurring in offline mode, the necessary data is stored to enable offline processing.")

## Core Platform

## Expand Country, Language, and Currency Support to New Markets

What it does: You can now operate in New Zealand, Singapore, and Malaysia with full support for local currencies and languages. This update includes Malay language support in both Singapore and Malaysia, giving shoppers and retail associates a localized experience. With these enhancements, you can enter new markets with confidence and strengthen customer trust. This capability is available by default. No configuration required.

Learn more: [Multi-Language Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multi_language_support.htm&release=264.0.0&type=5 "POS supports multiple languages in the same country, which benefits merchants in different locales across the globe.")