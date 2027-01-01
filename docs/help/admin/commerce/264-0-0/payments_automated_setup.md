---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4a8c51bb8ea93d9d2781d9b528d8133c4aa8f120f108e1359b6fb00255099c9
title: Enable Salesforce Payments with the Commerce Setup Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_automated_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_automated_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e54486941693f3c15209bb223c775b15a17d73d8c51edc1346c685c452dccf
description: Use the Commerce Setup Assistant to enable Salesforce Payments in B2B and D2C Commerce stores and to guide you through store creation.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Enable Salesforce Payments with the Commerce Setup Assistant

Use the Commerce Setup Assistant to enable Salesforce Payments in B2B and D2C Commerce stores and to guide you through store creation.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_important.png)

Important These steps apply to the refreshed Commerce app introduced in Summer ’24. If you’re using the previous app, now called the Commerce Storefront Console, see [B2B and D2C Commerce Using the Commerce Storefront Console](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/commerce_storefront_console_help_summer24.pdf). To switch to the refreshed app, see [Enable the Refreshed Commerce App](https://help.salesforce.com/articleView?id=commerce.comm_refreshed_app.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1354e68">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1354e68 ">To use the Commerce Setup Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1354e68 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Commerce Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1354e68 ">To configure Payments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1354e68 ">Payments Administrator </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Setting up Payments requires a Salesforce Payments license or a Commerce and Payments license. Review license and feature information in [Salesforce Payments Licenses](https://help.salesforce.com/s/articleView?id=commerce.payments_license_options.htm&type=5&language=en_US).
- If you’re using Salesforce Payments in a trial org, you can only create a Stripe account in test mode. To process live transactions, you must purchase a license.

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, find and select **Commerce Setup Assistant**.
3. Enable Payments.
    
    - If your org has only Salesforce Payments,‌ under Prepare Your Org for Salesforce Payments, click **Get Started**.
    - If your org has Payments and Commerce, under Salesforce Commerce Setup, click **Get Started**.
    
    The assistant configures the necessary settings.
4. For orgs with Payments and Commerce, select the Additional Setup tab, enable any other features that you want to use.
5. Create a B2B, D2C, or Pay Now store. For instructions, see [Set Up a Store for B2B or D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&language=en_US) or [Pay Now Setup](https://help.salesforce.com/s/articleView?id=commerce.pay_now_setup.htm&language=en_US).
    
    After the store is created, you’re directed to the store home page. From here, you complete other setup tasks, including Payments configuration for store checkout.
6. Go to the instructions for your store and checkout type.
    - [Configure Custom Checkout for a B2B or D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_checkout.htm&language=en_US)
    - [Payment Services for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_payment.htm&language=en_US)
    - [Pay Now Setup](https://help.salesforce.com/s/articleView?id=commerce.pay_now_setup.htm&language=en_US)

#### See Also

- [Prepare Your Org for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&language=en_US)
- [Get Started with Salesforce Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_get_started.htm&language=en_US)
- [Manual Capture for Payment Processing](https://help.salesforce.com/s/articleView?id=commerce.payments_manual_capture.htm&type=5&language=en_US)