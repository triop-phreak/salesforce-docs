---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cdf4f9792cb475fe78a1f0f95309b3bd3e99651a775557197cd084398cf15d7
title: Release notes for Modern POS Version 11.1.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_1_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_1_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24cdd84fe5e08c3ba7f1ac0c1a078d45cb0a1e7edce62d726b8abd61d4a5ea8f
description: Release notes for Modern POS Version 11.1.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 11.1.1

Release notes for Modern POS Version 11.1.1, including new features, bug fixes, and known issues.

## Overview

This release supersedes all of the previous releases. The exact release version is **11.1.1 r27312**. The prior production release is[Release notes for Modern POS Version 11.0.2](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_0_2.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 11.0.2, including new features, bug fixes, and known issues.").

## Features

- Enhanced Adyen Cross-Store Return Processing ([Adyen Payment Gateway Information](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&release=264.0.0&type=5 "You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale."))
- Tariff Surcharge Handling in POS ([Managing Tariff Surcharges in Retail Cloud](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges.htm&release=264.0.0&type=5 "Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax."))
- Customer Profile Prompt for Return ([Require Customer Information for Returns in Retail Cloud POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_require_info_cust_returns.htm&release=264.0.0&type=5 "Collect customer information for all return types in the POS app and increase clienteling opportunities. Store associates can search for existing customer profiles and automatically prefill the return form with the customer’s information. If no profile is found, the store associate can create one for the customer. Additionally, if the original sales order included customer details, those fields also prefill the return form."))
- Compliance with Spain Fiscal Requirements ([Fiscalization Requirements for Spain](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_fiscalization_requirements_for_spain.htm&release=264.0.0&type=5 "Set up Point of Sale CMS to follow Spain's tax rules, including Verifactu and TicketBAI. These tools check how much VAT is being reported and if it's being paid."))
- Serial Number Tracking in Returns Flow
- Fulfillment Type in Vertex Tax Quotations ([Integrate Vertex](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&release=264.0.0&type=5 "Integrate Point of Sale with the Vertex tax engine to facilitate tax calculations during sale transactions. Confirm that the Vertex engine handles all necessary tax computations."))
- Enhanced CCPA/GDPR Customer Data Deletion ([Remove Customer Data From Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_remove_customer_data.htm&release=264.0.0&type=5 "To comply with privacy regulations, you can mask a customer's Personally Identifiable Informaton (PII) in order history, cart quotes, and all PII associated with collecting interactions. In order history, PII is deleted from orders and returns and pay information. In cart quotes, PII is deleted from sales, returns, and suspended carts."))
- Support Province and Territory Tax Types for Vertex integration
- Display Deposit Amount in Email Templates ([Receipt Print and Email Component Tags by Receipt Section](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_by_component.htm&release=264.0.0&type=5 "Understand the print and email tags for the content components of Point of Sale receipts and see the templates they are included in."))
- Improved Free Shipping Promo Visibility ([No-Cost Shipping Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_no_cost_shipping.htm&release=264.0.0&type=5 "Create promotions in Point of Sale CMS that automatically apply no-cost shipping to eligible orders at checkout on the Point of Sale (POS) app."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart </strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed add-on products not displaying when the main title was long</li>

                <li>Resolved gift card tendering remaining balance UI with deposit</li>

                <li>Cancel card acquisition if order submit fails for finance tender</li>

                <li>Corrected label overlap on gift registry screen</li>

                <li>Fix issues with Pay by Link when OneLogin is enabled</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Payment Terminals</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Improved Verifone terminal connect behavior during checkout</li>

                <li>Fixed last name input validation on Verifone terminal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Receipts</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Added Japanese character support for Epson receipts</li>

                <li>Prevented incorrect cash change amount on Epson receipts</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Serial Number</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed missing serial number prompt for Reserve Online, Pickup In Store
                  (ROPIS)</li>

                <li>Resolved UI bug for product with serial number and special instructions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Adjusted spacing for French translation for cart note count</li>

                <li>Prevent multiple repeated taps to safe management adjusments</li>

                <li>Added accessibility IDs for form buttons and nav bars</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Open Issues

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Cart cells with additional charges display incorrectly on iPhones
                  (#18744446)</li>

                <li>Failed orders caused by app closure may have trouble syncing if they include
                  both credit and gift card transactions using Verifone (#18800981)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>